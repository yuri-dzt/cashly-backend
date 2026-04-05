export class GetRecurringExpensesUseCaseError extends Error {
  constructor(message?: string) {
    super("Error on get recurring expenses: " + message);
    this.name = "GetRecurringExpensesUseCaseError";
  }
}
