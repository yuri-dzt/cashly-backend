export class GetOrganizationsUseCaseError extends Error {
  constructor(message?: string) {
    super("Error on get organizations: " + message);
    this.name = "GetOrganizationsUseCaseError";
  }
}
