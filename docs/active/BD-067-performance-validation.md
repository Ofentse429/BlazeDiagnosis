# BD-067 — Performance and load validation

Issue: [BlazeWW/BlazeDiagnosis #159](https://github.com/BlazeWW/BlazeDiagnosis/issues/159)

## Purpose and scope

This contribution adds a small, bounded k6 synthetic-load harness and a reproducible evidence protocol. It does **not** claim a baseline was measured, a bottleneck was confirmed, or a performance improvement was made. Those observations require an approved disposable/staging environment, lead-agreed workload, and actual execution.

## Approval and safety gate

- Confirm with the technical lead the target staging/disposable service, request mix, dataset size, concurrency, duration and budgets.
- Do not use production customer data, production credentials, production services or uncontrolled public load.
- The script defaults to two virtual users for 20 seconds and limits this starter harness to 10 VUs. Increase only after explicit approval.
- `TARGET_APPROVED=true` is a deliberate runtime gate; it is not proof of authorization.
- The script rejects target strings that appear to identify production/live environments. This heuristic is not a substitute for environment verification.
- Keep URLs, logs and screenshots free of secrets and personal/customer data.

## Setup and run

Install k6 according to its official instructions. From the repository root:

```bash
TARGET_APPROVED=true STAGING_BASE_URL=https://approved-staging.example TEST_PATH=/health k6 run scripts/performance/bd-067-k6.js
```

Optional bounded settings:

```bash
TARGET_APPROVED=true STAGING_BASE_URL=https://approved-staging.example TEST_PATH=/health K6_VUS=3 K6_DURATION=30s k6 run scripts/performance/bd-067-k6.js
```

Use a lead-approved endpoint and workload; this sample GET endpoint may need to be changed to a representative route. Record k6's output and environment details.

## Measurement plan

1. **Agree workload**: representative route mix, synthetic dataset, concurrency, duration/ramp, repeat count, and measurable response/DB budgets.
2. **Capture baseline**: run the agreed workload several times in the approved environment. Record throughput, p50/p95/p99 latency, errors, CPU, memory, and DB time.
3. **Investigate**: use approved application/database telemetry and query plans to identify slow queries or N+1 patterns. Redact sensitive content.
4. **Make a justified change**: only if evidence identifies a bottleneck and the lead approves scope.
5. **Rerun**: repeat the same workload and environment to compare like-for-like results.
6. **Review**: attach sanitized logs/screenshots, tests, docs, and the PR; request independent review.

## Results record (fill only with observed values)

| Run | Environment/build | Workload (mix, VUs, duration) | Requests / throughput | p50 | p95 | p99 | Error rate | CPU | Memory | DB timing |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Baseline | — | — | — | — | — | — | — | — | — | — |
| After change | — | — | — | — | — | — | — | — | — | — |

### Findings
- Slow-query / query-plan evidence:
- N+1 evidence:
- Bottleneck hypothesis and supporting evidence:
- Change and trade-offs:
- Limitations/confounders:

### Reproducibility / verification
- Lead-approved target/workload:
- Date/time/timezone:
- Build/commit:
- Commands run and outcomes (`pnpm lint`, `pnpm typecheck`, `pnpm test`, `pnpm build`, or justified exceptions):
- Sanitized evidence attachments:
- Reviewer:

