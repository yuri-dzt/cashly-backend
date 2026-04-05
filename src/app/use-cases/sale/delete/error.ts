export class DeleteSaleUseCaseError extends Error {
  constructor(message?: string) {
    super("Error on delete sale: " + message);
    this.name = "DeleteSaleUseCaseError";
  }
}
