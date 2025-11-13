import type { TUser } from "../UserDtos.js";
import type { ISessionRepository } from "../SessionRepo.js";
import jsonwebtoken from "jsonwebtoken"

export class SessionJWT implements ISessionRepository {
    constructor (
        private user:TUser,
        private privateKey:string
    ) {}
    async create(): Promise<string> {
        const token = jsonwebtoken.sign(
            {
                user: this.user,
            },
            this.privateKey
        )

        return token
    }
    async refresh(): Promise<string> {
        const token = jsonwebtoken.sign(
            {
                user: this.user,
            },
            this.privateKey,
            {
                expiresIn: "1d"
            }
        )

        return token
    }
    async valited(p:{token:string}): Promise<"valid" | Error> {
        const payload = jsonwebtoken.verify(p.token, this.privateKey);
        const userIdFromToken = typeof payload !== 'string' && payload.user;

        if(!userIdFromToken){
            throw new Error("Invalid token", { cause: {
                status: 401
            }})
        }

        return "valid"
    }
}