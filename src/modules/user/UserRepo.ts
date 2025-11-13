import type { TCreateUserParams, TDeleteUserParams, TGetPagiUserParams, TGetPagiUserResponse, TGetUserParams, TUpdateUserParams,TUserIdResponse } from "./UserDtos.js"
import type { UserModel } from "./UserModel.js"

export default interface IUserRepository {
    getAllUser(): Promise<UserModel[]>
    getPagiUser(p:TGetPagiUserParams): Promise<TGetPagiUserResponse>
    getUser(p:TGetUserParams): Promise<UserModel|null>
    deleteUser(p:TDeleteUserParams): Promise<void>
    updateUser(p:TUpdateUserParams): Promise<TUserIdResponse>
    createUser(p:TCreateUserParams): Promise<TUserIdResponse>
}