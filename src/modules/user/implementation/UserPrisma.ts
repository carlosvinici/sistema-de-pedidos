import type { PrismaClient } from "@prisma/client";
import type { TCreateUserParams, TDeleteUserParams, TGetPagiUserParams, TGetPagiUserResponse, TGetUserParams, TUpdateUserParams,TUserIdResponse } from "../UserDtos.js"
import type { UserModel } from "../UserModel.js";
import type IUserRepository from "../UserRepo.js"

export default class UserPrisma implements IUserRepository {
    constructor(private readonly prismaInstance: PrismaClient) { }

    async createUser(p: TCreateUserParams): Promise<TUserIdResponse> {
        const createUser = await this.prismaInstance.user.create({
            data: {
                cpf: p.cpf,
                email: p.email,
                name: p.name,
                password: p.password,
                surname: p.surname
            },
            select: {
                id: true
            }
        })
        return createUser
    }
    async deleteUser(p: TDeleteUserParams): Promise<void> {
        await this.prismaInstance.user.delete({
            where: {
                id: p.userId
            }
        })
    }
    async getAllUser(): Promise<UserModel[]> {
        const user = await this.prismaInstance.user.findMany()
        return user
    }
    async getUser(p: TGetUserParams): Promise<UserModel|null> {
        const user = await this.prismaInstance.user.findUnique({
            where: p.where
        })
        return user
    }
    async getPagiUser(p:TGetPagiUserParams): Promise<TGetPagiUserResponse> {
        const [totalCount, users] = await this.prismaInstance.$transaction([
            this.prismaInstance.user.count({
                where: p.where
            }),
            this.prismaInstance.user.findMany({
                where: p.where,
                orderBy: p.orderBy,
                take: p.perPage,
                skip: p.page * p.perPage
            })
        ])
        return {
            users,
            totalCount
        }
    }
    async updateUser(p: TUpdateUserParams): Promise<TUserIdResponse> {
        const user = await this.prismaInstance.user.update({
            where: {
                id: p.userId
            },
            data: {
                name: p.name,
                surname: p.surname
            },
            select: {
                id: true
            }
        })
       return user
    }
}
