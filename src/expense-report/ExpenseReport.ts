const message = 'Hello, World!\n';
const DINNER_EXPENSE_LIMIT = 5000
const BREAKFAST_EXPENSE_LIMIT = 1000

export interface ReportOutput {
  write(output: string): boolean;
}

export interface ReportClock {
  today(): string;
}

const systemClock: ReportClock = {
  today: () => new Date().toISOString().slice(0, 10)
}

const sumTwoValues = (a: number, b: number): number => a + b

const printHelloWorld = (output: ReportOutput = process.stdout): void => {
  output.write(message);
}

type ExpenseType = "dinner" | "breakfast" | "car-rental"

class Expense {
  type: ExpenseType
  amount: number
  constructor(type: ExpenseType, amount: number) {
    this.type = type
    this.amount = amount
  }
}

function printReport(
  expenses: Expense[],
  output: ReportOutput = process.stdout,
  clock: ReportClock = systemClock
) {
  let totalExpenses: number = 0
  let mealExpenses: number = 0

  output.write("Expenses: " + clock.today() + "\n")


  for (const expense of expenses) {
    if (expense.type == "dinner" || expense.type == "breakfast") {
      mealExpenses += expense.amount
    }

    let expenseName = ""
    switch (expense.type) {
      case "dinner":
        expenseName = "Dinner"
        break
      case "breakfast":
        expenseName = "Breakfast"
        break
      case "car-rental":
        expenseName = "Car Rental"
        break
    }

    let mealOverExpensesMarker = expense.type == "dinner" && expense.amount > DINNER_EXPENSE_LIMIT || expense.type == "breakfast" && expense.amount > BREAKFAST_EXPENSE_LIMIT ? "X" : " "

    output.write(expenseName + "\t" + expense.amount + "\t" + mealOverExpensesMarker + "\n")

    totalExpenses += expense.amount
  }

  output.write("Meal Expenses: " + mealExpenses + "\n")
  output.write("Total Expenses: " + totalExpenses + "\n")
}

export {sumTwoValues, printHelloWorld, printReport, Expense, ExpenseType}