# Expense report kata

Example kata using beams

## steps
- Step01: set up code.
- Step02: identify `process.stdout.write` in `printReport` as the direct dependency that makes report output difficult to isolate in tests.
- Step03: introduce a `ReportOutput` interface and inject it into `printReport`.
-