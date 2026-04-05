export class DeleteProductUseCaseError extends Error {
  constructor(message?: string) {
    super("Error on delete product: " + message);
    this.name = "DeleteProductUseCaseError";
  }
}
