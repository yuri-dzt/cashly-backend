export class CreatePlanUseCaseError extends Error {
  constructor(message?: string) {
    super("Error on create plan: " + message);
    this.name = "CreatePlanUseCaseError";
  }
}
