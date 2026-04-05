export class DeletePermissionUseCaseError extends Error {
  constructor(message?: string) {
    super("Error on delete permission: " + message);
    this.name = "DeletePermissionUseCaseError";
  }
}
