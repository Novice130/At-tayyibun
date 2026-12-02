import { Module, MiddlewareConsumer, NestModule } from "@nestjs/common";
import { ConfigModule, ConfigService } from "@nestjs/config";
import { ThrottlerModule } from "@nestjs/throttler";
import { APP_GUARD, APP_INTERCEPTOR } from "@nestjs/core";
import { BullModule } from '@nestjs/bullmq';
import { SentryModule } from "@sentry/nestjs/setup";
// Core modules
import { DrizzleModule } from "./db/drizzle.module";
import { SharedServicesModule } from "./services/shared-services.module";
import { AuthModule } from "./modules/auth/auth.module";
import { UsersModule } from "./modules/users/users.module";
import { ProfilesModule } from "./modules/profiles/profiles.module";
import { RequestsModule } from "./modules/requests/requests.module";
import { ModerationModule } from "./modules/moderation/moderation.module";
import { AdminModule } from "./modules/admin/admin.module";
import { NotificationsModule } from "./modules/notifications/notifications.module";
// Guards & Interceptors
import { BetterAuthGuard } from "./common/guards/better-auth.guard";
import { AuditLogInterceptor } from "./common/interceptors/audit-log.interceptor";
import { UtcTimestampsInterceptor } from "./common/interceptors/utc-timestamps.interceptor";
import { OriginCheckMiddleware } from "./common/middleware/origin-check.middleware";
import { AppThrottlerGuard } from "./common/guards/app-throttler.guard";
import { createLoadtestSkipIf } from "./common/loadtest/loadtest-bypass";

@Module({
  imports: [
    // Error/performance reporting; inert when SENTRY_DSN is unset
    SentryModule.forRoot(),

    // Configuration
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: process.env.NODE_ENV === "test" ? ".env.test" : ".env",
    }),

    BullModule.forRootAsync({
      imports: [ConfigModule],
      useFactory: async (configService: ConfigService) => {
        const raw = configService.get<string>('REDIS_URL') || 'redis://localhost:6379';
        const { hostname, port, password, pathname } = new URL(raw);
        return {
          connection: {
            host: hostname,
            port: parseInt(port, 10) || 6379,
            ...(password && { password: decodeURIComponent(password) }),
            db: parseInt(pathname?.slice(1) || '0', 10) || 0,
            lazyConnect: true,
            maxRetriesPerRequest: null,
            enableOfflineQueue: false,
          },
        };
      },
      inject: [ConfigService],
    }),

    // Rate limiting (global defaults).
    //
    // Counted per signed-in user, otherwise per client IP (AppThrottlerGuard).
    // The previous "short" bucket of 3/second was below what
    // a single legitimate page load needs — /browse alone issues /profiles/me,
    // /profiles and /requests/active in parallel, plus the navbar's request
    // count — so normal navigation could 429 itself. It is also shared across
    // everyone behind one NAT. Abuse control for the sensitive operations lives
    // on the endpoints themselves (e.g. POST /requests is @Throttle 10/hour).
    //
    // skipIf is undefined unless the load-test bypass is allowed here, which it
    // never is in production. See common/loadtest/loadtest-bypass.ts.
    ThrottlerModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: () => ({
        skipIf: createLoadtestSkipIf(process.env),
        throttlers: [
          {
            name: "short",
            ttl: 1000,
            limit: 20,
          },
          {
            name: "medium",
            ttl: 10000,
            limit: 100,
          },
          {
            name: "long",
            ttl: 60000,
            limit: 300,
          },
        ],
      }),
    }),

    // Database
    DrizzleModule,

    // Global shared services (Encryption, Email, Avatar, Audit)
    SharedServicesModule,

    // Feature modules
    AuthModule,
    UsersModule,
    ProfilesModule,
    RequestsModule,
    ModerationModule,
    AdminModule,
    NotificationsModule,
  ],
  providers: [
    // Global guards (deny-by-default)
    // Order matters: AppThrottlerGuard reads the req.user that BetterAuthGuard sets.
    {
      provide: APP_GUARD,
      useClass: BetterAuthGuard,
    },
    {
      provide: APP_GUARD,
      useClass: AppThrottlerGuard,
    },

    // Global interceptors
    {
      provide: APP_INTERCEPTOR,
      useClass: AuditLogInterceptor,
    },
    {
      provide: APP_INTERCEPTOR,
      useClass: UtcTimestampsInterceptor,
    },
  ],
})
export class AppModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    // CSRF defense: rejects cookie-authenticated state-changing requests whose
    // Origin does not match WEB_URL or that lack a non-browser marker header.
    consumer.apply(OriginCheckMiddleware).forRoutes('*');
  }
}
