export class RegisterUseCaseError extends Error {
  constructor(message?: string) {
    super("Error on register: " + message);
    this.name = "RegisterUseCaseError";
  }
}
