# Gilded Rose

Gilded Rose kata with mutation testing.

## Steps
 - Step01 - Generate a few characterization tests
 - Step02 - Add a GoldenMaster.txt file and compare it
 - Step03 - Set up StrykerJS mutation testing
  npm i and then
   `npm run test:mutation:gilded-rose `

```console

> typescript-jest-boilerplate@1.0.0 test:mutation:gilded-rose
> stryker run stryker.gildedrose_mutation.conf.json

sh: stryker: command not found
    ~/code/katas    main ⇡2 !2 ?2  npm run test:mutation:gilded-rose                                                                    127 ✘  3.1.3   11:05:42 

> typescript-jest-boilerplate@1.0.0 test:mutation:gilded-rose
> stryker run stryker.gildedrose_mutation.conf.json

11:06:12 (56717) INFO ProjectReader Found 1 of 138 file(s) to be mutated.
11:06:12 (56717) INFO Instrumenter Instrumented 1 source file(s) with 104 mutant(s)
11:06:12 (56717) INFO ConcurrencyTokenProvider Creating 5 checker process(es) and 4 test runner process(es).
11:06:15 (56717) INFO DryRunExecutor Starting initial test run (jest test runner with "perTest" coverage analysis). This may take a while.
11:06:17 (56717) INFO DryRunExecutor Initial test run succeeded. Ran 6 tests in 1 second (net 14 ms, overhead 1448 ms).
Mutation testing  [===========================================] 100% (elapsed: <1m, remaining: n/a) 104/104 Mutants tested (0 survived, 1 timed out)

All tests
  gilded-rose.test.ts
    ✓ Gilded Rose characterization degrades ordinary items and their sell-by value [line 10] (killed 18)
    ~ Gilded Rose characterization degrades ordinary items twice after the sell-by date, without going below zero [line 17] (covered 54)
    ✓ Gilded Rose characterization increases Aged Brie twice after the sell-by date, up to fifty [line 24] (killed 7)
    ✓ Gilded Rose characterization increases backstage passes as the concert approaches and drops them after it [line 32] (killed 2)
    ✓ Gilded Rose characterization does not change Sulfuras [line 42] (killed 2)
  golden-master.test.ts
    ✓ Gilded Rose mutation golden master matches the recorded behavior over 30 days [line 10] (killed 70)

Ran 3.25 tests per mutant on average.
----------------|---------|----------|-----------|------------|----------|----------|
File            | % score | # killed | # timeout | # survived | # no cov | # errors |
----------------|---------|----------|-----------|------------|----------|----------|
All files       |  100.00 |       99 |         1 |          0 |        0 |        4 |
 gilded-rose.ts |  100.00 |       99 |         1 |          0 |        0 |        4 |
----------------|---------|----------|-----------|------------|----------|----------|
11:06:38 (56717) INFO HtmlReporter Your report can be found at: file:///Users/pello/code/katas/reports/mutation/mutation.html
11:06:38 (56717) INFO MutationTestExecutor Done in 26 seconds.
```

## Weak-test demonstration

Run `npm run mutation:demo:gilded-rose:weak` to see surviving mutants