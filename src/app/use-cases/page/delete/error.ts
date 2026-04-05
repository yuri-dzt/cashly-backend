export class DeletePageUseCaseError extends Error {
  constructor(message?: string) {
    super("Error on delete page: " + message);
    this.name = "DeletePageUseCaseError";
  }
}
