export class CreateSaleUseCaseError extends Error {
  constructor(message?: string) {
    super("Error on create sale: " + message);
    this.name = "CreateSaleUseCaseError";
  }
}
