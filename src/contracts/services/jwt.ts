export type JwtPayloadProps = {
  account_id: string;
  account_type: string;
  organization_id?: string;
};

export interface IJwtService {
  sign(payload: JwtPayloadProps): string;
  verify(token: string): JwtPayloadProps;
}
