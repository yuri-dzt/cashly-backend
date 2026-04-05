export class DeletePlanUseCaseError extends Error {
  constructor(message?: string) {
    super("Error on delete plan: " + message);
    this.name = "DeletePlanUseCaseError";
  }
}
