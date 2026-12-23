import { printHelloWorld, printReport, sumTwoValues, Expense, ExpenseType, ReportOutput } from './ExpenseReport'

describe(`ExpenseReport`, () => {
    it(`writes the report through the supplied output`, () => {
        let interceptedOutput = ""
        const fakeOutput: ReportOutput = {
            write: (output: string): boolean => {
                interceptedOutput += output
                return true
            }
        }
        printReport([
          new Expense("dinner", 5001)
        ], fakeOutput)
        const expectedDate = new Date().toISOString().slice(0, 10)
        const expectedOutput = `Expenses: ${expectedDate}\nDinner\t5001\tX\nMeal Expenses: 5001\nTotal Expenses: 5001\n`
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