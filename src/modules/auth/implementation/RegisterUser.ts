import type IUserRepository from "../../user/UserRepo.js";
import type { TRegisterUserParams } from "../UserDtos.js";
import type { IRegisterUserRepository } from "../RegisterRepo.js";
import { hash } from 'bcryptjs';

export class RegisterUser implements IRegisterUserRepository {
    constructor (private userRepository:IUserRepository) {}

    async register(p:TRegisterUserParams): Promise<{userId:number}> {
        const password_hash = await hash(p.password, 6) // 6 is rounds
        
        const userAlreadyExists = await this.userRepository.getUser({where:{ email: p.email }})

        if (userAlreadyExists) {
            throw new Error("O usuário já existe!.")
        }

        const {id} = await this.userRepository.createUser({
            cpf: p.cpf,
            email: p.email,
            name: p.name,
            password: password_hash,
            surname: p.surname
        })

        const response = {userId: id}

        return response
    }
}