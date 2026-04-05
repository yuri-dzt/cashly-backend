export class DeleteRecurringExpenseUseCaseError extends Error {
  constructor(message?: string) {
    super("Error on delete recurring expense: " + message);
    this.name = "DeleteRecurringExpenseUseCaseError";
  }
}
