export class CreatePermissionUseCaseError extends Error {
  constructor(message?: string) {
    super("Error on create permission: " + message);
    this.name = "CreatePermissionUseCaseError";
  }
}
