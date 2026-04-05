export class DeleteClientUseCaseError extends Error {
  constructor(message?: string) {
    super("Error on delete client: " + message);
    this.name = "DeleteClientUseCaseError";
  }
}
