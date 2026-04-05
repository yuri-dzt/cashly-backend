export class GetUserPermissionsUseCaseError extends Error {
  constructor(message?: string) {
    super("Error on get user permissions: " + message);
    this.name = "GetUserPermissionsUseCaseError";
  }
}
