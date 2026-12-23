import { printHelloWorld, printReport, sumTwoValues, Expense, ExpenseType, ReportClock, ReportOutput } from './ExpenseReport'

describe(`ExpenseReport`, () => {
    it(`formats expense thresholds and totals through the supplied dependencies`, () => {
        let interceptedOutput = ""
        const fakeOutput: ReportOutput = {
            write: (output: string): boolean => {
                interceptedOutput += output
                return true
            }
        }
        const fakeClock: ReportClock = {
            today: () => "2024-02-03"
        }
        printReport([
          new Expense("dinner", 5000),
          new Expense("dinner", 5001),
          new Expense("breakfast", 1000),
          new Expense("breakfast", 1001),
          new Expense("car-rental", 100)
        ], fakeOutput, fakeClock)
        const expectedOutput = `Expenses: 2024-02-03\nDinner\t5000\t \nDinner\t5001\tX\nBreakfast\t1000\t \nBreakfast\t1001\tX\nCar Rental\t100\t \nMeal Expenses: 12002\nTotal Expenses: 12102\n`
        expect(interceptedOutput).toEqual(expectedOutput)
    })
})

describe(`given I have this test suite`, () => {
    it(`should always output Hello, World!`, () => {
        //given
        let actualOutputData = ""
        const fakeOutput: ReportOutput = {
            write: (data: string): boolean => {
                actualOutputData += data
                return true
            }
        }
        const expectedOutputData = "Hello, World!\n"

        // when
        printHelloWorld(fakeOutput)

        // then
        expect(actualOutputData).toEqual(expectedOutputData)
    })

    it(`should always do the correct sum`, () => {
        // given
        const a = 2, b = 3
        const expectedValue = 5

        // when
        const actualValue = sumTwoValues(a, b)

        // then
        expect(actualValue).toEqual(expectedValue)
    })
})