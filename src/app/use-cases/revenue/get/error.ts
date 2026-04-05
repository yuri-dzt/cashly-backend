export class GetRevenuesUseCaseError extends Error {
  constructor(message?: string) {
    super("Error on get revenues: " + message);
    this.name = "GetRevenuesUseCaseError";
  }
}
