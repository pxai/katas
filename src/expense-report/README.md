# Expense report kata

Example kata using seams

## steps
- Step01: set up code.
- Step02: identify `process.stdout.write` in `printReport` as the direct dependency.
- Step03: introduce a `ReportOutput` interface and inject it into `printReport`.
- Step04: verify `printReport` using a fake `ReportOutput` implementation.
- Step05: reuse the `ReportOutput` seam in `printHelloWorld` and test it with a fake.
- Step06: inject a fakeable `ReportClock` so the report date can be faked.
- Step07: add a report test for expense rules
- Step08: replace the hard-coded meal thresholds with named constants
- Step09: extract the meal-limit decision into a named helper
- Step10: replace the expense-name switch with a typed lookup object.
