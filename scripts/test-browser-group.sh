#!/usr/bin/env bash
set -euo pipefail

group=${1:?browser group is required}
shift
layout_tests='(figure-overlap-052|lab-overlap-054)\.spec\.ts'
academy_tests='(^|[ /])academy\.spec\.ts( |$)'
report_dir=${PLAYWRIGHT_HTML_OUTPUT_DIR:-playwright-report}

case "$group" in
  layout-[1-3])
    npm run test:e2e -- "$layout_tests" --workers=2 --shard="${group#layout-}/3" "$@"
    ;;
  functional-[1-8])
    index=${group#functional-}
    functional_shards=${YKSMANIA_FUNCTIONAL_SHARDS:-4}
    case "$functional_shards" in
      4|8) ;;
      *) printf 'Unsupported functional shard count: %s\n' "$functional_shards" >&2; exit 2 ;;
    esac
    if (( index > functional_shards )); then
      printf 'Browser group %s exceeds %s functional shards.\n' "$group" "$functional_shards" >&2
      exit 2
    fi
    shard="$index/$functional_shards"
    status=0
    PLAYWRIGHT_HTML_OUTPUT_DIR="$report_dir/functional" npm run test:e2e -- \
      --grep-invert "$layout_tests|$academy_tests" --workers=2 --shard="$shard" \
      --output=test-results/functional "$@" || status=$?
    PLAYWRIGHT_HTML_OUTPUT_DIR="$report_dir/academy" npm run test:e2e -- \
      '/academy\.spec\.ts$' --workers=2 --shard="$shard" \
      --output=test-results/academy "$@" || status=$?
    exit "$status"
    ;;
  *)
    printf 'Unknown browser group: %s\n' "$group" >&2
    exit 2
    ;;
esac
