export class UpdateRecurringExpenseUseCaseError extends Error {
  constructor(message?: string) {
    super("Error on update recurring expense: " + message);
    this.name = "UpdateRecurringExpenseUseCaseError";
  }
}
