import { compare } from "bcryptjs";
import type IUserRepository from "../../user/UserRepo.js";
import type { ILoginRepo } from "../LoginRepo.js";

export class Login implements ILoginRepo {
    constructor ( private userRepository:IUserRepository ) {}

    async withPassword(p:{email:string, password:string}): Promise<"sucess" | Error> {
        const user = await this.userRepository.getUser({where: {email:p.email}})
        const invalidCredentials = () => {
            throw new Error("As crendenciais são incompatíveis!.")
        }
        if(!user?.id){
            return invalidCredentials()
        }
        const matchPassword = await compare(p.password, user.password)
        if(!matchPassword){
            return invalidCredentials()
        }
        return 'sucess'
    }
}