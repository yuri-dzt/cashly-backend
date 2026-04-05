export class UpdatePlanUseCaseError extends Error {
  constructor(message?: string) {
    super("Error on update plan: " + message);
    this.name = "UpdatePlanUseCaseError";
  }
}
