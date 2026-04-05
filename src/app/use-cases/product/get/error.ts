export class GetProductsUseCaseError extends Error {
  constructor(message?: string) {
    super("Error on get products: " + message);
    this.name = "GetProductsUseCaseError";
  }
}
