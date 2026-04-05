export class UpdateClientUseCaseError extends Error {
  constructor(message?: string) {
    super("Error on update client: " + message);
    this.name = "UpdateClientUseCaseError";
  }
}
