export class CreateRecurringExpenseUseCaseError extends Error {
  constructor(message?: string) {
    super("Error on create recurring expense: " + message);
    this.name = "CreateRecurringExpenseUseCaseError";
  }
}
