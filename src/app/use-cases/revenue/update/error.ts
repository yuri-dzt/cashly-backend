export class UpdateRevenueUseCaseError extends Error {
  constructor(message?: string) {
    super("Error on update revenue: " + message);
    this.name = "UpdateRevenueUseCaseError";
  }
}
