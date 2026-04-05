export class CreateOrganizationUseCaseError extends Error {
  constructor(message?: string) {
    super("Error on create organization: " + message);
    this.name = "CreateOrganizationUseCaseError";
  }
}
