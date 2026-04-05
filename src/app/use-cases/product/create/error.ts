export class CreateProductUseCaseError extends Error {
  constructor(message?: string) {
    super("Error on create product: " + message);
    this.name = "CreateProductUseCaseError";
  }
}
