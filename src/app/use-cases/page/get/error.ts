export class GetPagesUseCaseError extends Error {
  constructor(message?: string) {
    super("Error on get pages: " + message);
    this.name = "GetPagesUseCaseError";
  }
}
