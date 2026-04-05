export class CreateClientUseCaseError extends Error {
  constructor(message?: string) {
    super("Error on create client: " + message);
    this.name = "CreateClientUseCaseError";
  }
}
