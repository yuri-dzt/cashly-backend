export class DeleteOrganizationUseCaseError extends Error {
  constructor(message?: string) {
    super("Error on delete organization: " + message);
    this.name = "DeleteOrganizationUseCaseError";
  }
}
