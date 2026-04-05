export class UpdateSaleUseCaseError extends Error {
  constructor(message?: string) {
    super("Error on update sale: " + message);
    this.name = "UpdateSaleUseCaseError";
  }
}
