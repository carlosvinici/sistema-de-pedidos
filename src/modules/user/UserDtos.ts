import type { UserModel } from "./UserModel.js"

export type TGetPagiUserResponse = {
    users: UserModel[]
    totalCount: number
}
export type TCreateUserParams = {
    email: string,
    name: string,
    surname: string,
    password: string,
    cpf: string
}
export type TGetPagiUserParams = {
    page: number, 
    perPage: number,
    where: object,
    orderBy: object
} 
export type TUpdateUserParams = {
    userId: number,
    name: string,
    surname: string
} 
type RequireAtLeastOne<T, Keys extends keyof T = keyof T> =
  Pick<T, Exclude<keyof T, Keys>> &
  {
    [K in Keys]-?: Required<Pick<T, K>> &
      Partial<Pick<T, Exclude<Keys, K>>>
  }[Keys]
export type TGetUserParams = {
  where: RequireAtLeastOne<{
    id?: number
    email?: string
    cpf?: string
  }>
}
export type TDeleteUserParams = {
    userId: number
} 
export type TUserIdResponse = {
    id: number
} 