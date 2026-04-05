export class CreatePageUseCaseError extends Error {
  constructor(message?: string) {
    super("Error on create page: " + message);
    this.name = "CreatePageUseCaseError";
  }
}
