import jwt from "jsonwebtoken";
import { IJwtService, JwtPayloadProps } from "../../contracts/services/jwt";

const JWT_SECRET = process.env.JWT_SECRET;

if (!JWT_SECRET) {
	throw new Error("JWT_SECRET environment variable is required");
}

export class JwtService implements IJwtService {
	sign(payload: JwtPayloadProps): string {
		return jwt.sign(payload, JWT_SECRET);
	}

	verify(token: string): JwtPayloadProps | Error {
		try {
			return jwt.verify(token, JWT_SECRET) as JwtPayloadProps;
		} catch {
			return new Error("Invalid token");
		}
	}
}
