export class GetClientsUseCaseError extends Error {
  constructor(message?: string) {
    super("Error on get clients: " + message);
    this.name = "GetClientsUseCaseError";
  }
}
