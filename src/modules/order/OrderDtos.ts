import type { OrderModel } from "./OrderModel.js"

export type TGetPagiOrderResponse = {
    order: OrderModel[]
    totalCount: number
}

export type TCreateOrderParams = {
    userId: number
    totalPrice: number
    status: string
}

export type TGetPagiOrderParams = {
    page: number, 
    perPage: number,
    where: object,
    orderBy: object
} 

export type TUpdateOrderParams = {
    orderId: number,
    totalPrice: number
    status: string
    updatedAt: Date
    canceledAt: Date | null
    finishedAt: Date | null
} 

export type TGetOrderParams = {
    orderId: number
} 
export type TOrderIdResponse = {
    id: number
} 