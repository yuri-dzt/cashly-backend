export class UpdateOrganizationUseCaseError extends Error {
  constructor(message?: string) {
    super("Error on update organization: " + message);
    this.name = "UpdateOrganizationUseCaseError";
  }
}
