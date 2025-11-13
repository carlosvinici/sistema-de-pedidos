import type { TRegisterUserParams } from "./UserDtos.js";

export interface IRegisterUserRepository {
    register(p:TRegisterUserParams): Promise<{userId:number}>
}