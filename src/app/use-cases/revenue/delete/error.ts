export class DeleteRevenueUseCaseError extends Error {
  constructor(message?: string) {
    super("Error on delete revenue: " + message);
    this.name = "DeleteRevenueUseCaseError";
  }
}
