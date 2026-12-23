# Ugly Trivia with exploratory tests
This is a repo to apply exploratory tests

## Steps

- Step01: Set up code.
- Step02: capture that the first player's roll produces NaN.
- Step03: capture that roll 0 is accepted, leaving the next player at position 0.
- Step04: capture that an oversized roll of 25 wraps only once, reaching position 13.
- Step05: capture that a negative roll of -1 moves the player to position -1.
- Step06: capture that a fractional roll of 1.5 places the player between spaces.
- Step07: capture that the first player's correct answer awards NaN coins instead of 1.
- Step08: share test setup and restore the console spy after each case.
- Step09: capture that the 51st Rock question is undefined after the queue is exhausted.
- Step10: capture that rolling without players continues with undefined player data.
- Step11: add golden masters for three scripted runs.