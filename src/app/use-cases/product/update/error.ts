export class UpdateProductUseCaseError extends Error {
  constructor(message?: string) {
    super("Error on update product: " + message);
    this.name = "UpdateProductUseCaseError";
  }
}
