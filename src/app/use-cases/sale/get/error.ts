export class GetSalesUseCaseError extends Error {
  constructor(message?: string) {
    super("Error on get sales: " + message);
    this.name = "GetSalesUseCaseError";
  }
}
