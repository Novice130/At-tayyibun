#!/usr/bin/env bash
# Build the Play AAB for a flavor, with crash reporting when SENTRY_DSN is set.
#   SENTRY_DSN=https://...@....ingest.us.sentry.io/... ./scripts/build_android_release.sh --flavor prod
# Output: build/app/outputs/bundle/<flavor>Release/app-<flavor>-release.aab
set -euo pipefail

FLAVOR=prod
while [ $# -gt 0 ]; do
  case "$1" in
    --flavor) FLAVOR="${2:-}"; shift 2 ;;
    *) echo "unknown argument: $1" >&2; exit 1 ;;
  esac
done
case "$FLAVOR" in
  prod) SENTRY_ENV=production ;;
  dev)  SENTRY_ENV=staging ;;
  *)    echo "--flavor must be prod or dev (got '$FLAVOR')" >&2; exit 1 ;;
esac

cd "$(dirname "${BASH_SOURCE[0]}")/.."

DEFINES=()
if [ -n "${SENTRY_DSN:-}" ]; then
  DEFINES=(--dart-define=SENTRY_DSN="$SENTRY_DSN" --dart-define=SENTRY_ENVIRONMENT="$SENTRY_ENV")
  echo "Sentry crash reporting ON ($SENTRY_ENV)"
else
  echo "WARNING: SENTRY_DSN not set: building WITHOUT crash reporting"
fi

flutter build appbundle --release --flavor "$FLAVOR" ${DEFINES[@]+"${DEFINES[@]}"}
ls -la "build/app/outputs/bundle/${FLAVOR}Release/"
