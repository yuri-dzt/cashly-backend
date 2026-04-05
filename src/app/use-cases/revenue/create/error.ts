export class CreateRevenueUseCaseError extends Error {
  constructor(message?: string) {
    super("Error on create revenue: " + message);
    this.name = "CreateRevenueUseCaseError";
  }
}
