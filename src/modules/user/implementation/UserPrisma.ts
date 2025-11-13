import { prisma } from "../../../app/db/prisma.js";
import type { TCreateUserParams, TDeleteUserParams, TGetPagiUserParams, TGetPagiUserResponse, TGetUserParams, TUpdateUserParams,TUserIdResponse } from "../UserDtos.js"
import type { UserModel } from "../UserModel.js";
import type IUserRepository from "../UserRepo.js"

export default class UserPrisma implements IUserRepository {
    async createUser(p: TCreateUserParams): Promise<TUserIdResponse> {
        const createUser = await prisma.user.create({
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
        await prisma.user.delete({
            where: {
                id: p.userId
            }
        })
    }
    async getAllUser(): Promise<UserModel[]> {
        const user = await prisma.user.findMany()
        return user
    }
    async getUser(p: TGetUserParams): Promise<UserModel|null> {
        const user = await prisma.user.findUnique({
            where: p.where
        })
        return user
    }
    async getPagiUser(p:TGetPagiUserParams): Promise<TGetPagiUserResponse> {
        const [totalCount, users] = await prisma.$transaction([
            prisma.user.count({
                where: p.where
            }),
            prisma.user.findMany({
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
        const user = await prisma.user.update({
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
