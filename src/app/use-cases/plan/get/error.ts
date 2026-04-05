export class GetPlansUseCaseError extends Error {
  constructor(message?: string) {
    super("Error on get plans: " + message);
    this.name = "GetPlansUseCaseError";
  }
}
