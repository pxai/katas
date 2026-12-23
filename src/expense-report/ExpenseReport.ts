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

const expenseNames: Record<ExpenseType, string> = {
  dinner: "Dinner",
  breakfast: "Breakfast",
  "car-rental": "Car Rental"
}

class Expense {
  type: ExpenseType
  amount: number
  constructor(type: ExpenseType, amount: number) {
    this.type = type
    this.amount = amount
  }
}

const isMealExpenseOverLimit = (expense: Expense): boolean => {
  switch (expense.type) {
    case "dinner":
      return expense.amount > DINNER_EXPENSE_LIMIT
    case "breakfast":
      return expense.amount > BREAKFAST_EXPENSE_LIMIT
    case "car-rental":
      return false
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

    const expenseName = expenseNames[expense.type]

    let mealOverExpensesMarker = isMealExpenseOverLimit(expense) ? "X" : " "

    output.write(expenseName + "\t" + expense.amount + "\t" + mealOverExpensesMarker + "\n")

    totalExpenses += expense.amount
  }

  output.write("Meal Expenses: " + mealExpenses + "\n")
  output.write("Total Expenses: " + totalExpenses + "\n")
}

export {sumTwoValues, printHelloWorld, printReport, Expense, ExpenseType}