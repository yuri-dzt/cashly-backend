export class RevokeUserPermissionUseCaseError extends Error {
  constructor(message?: string) {
    super("Error on revoke user permission: " + message);
    this.name = "RevokeUserPermissionUseCaseError";
  }
}
