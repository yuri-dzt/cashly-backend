export class GetPermissionsUseCaseError extends Error {
  constructor(message?: string) {
    super("Error on get permissions: " + message);
    this.name = "GetPermissionsUseCaseError";
  }
}
