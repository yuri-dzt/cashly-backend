export class AssignUserPermissionUseCaseError extends Error {
  constructor(message?: string) {
    super("Error on assign user permission: " + message);
    this.name = "AssignUserPermissionUseCaseError";
  }
}
