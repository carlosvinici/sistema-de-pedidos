import { prisma } from "../../../app/db/prisma.js";
import type { TCreateOrderParams, TGetOrderParams, TGetPagiOrderParams, TGetPagiOrderResponse, TOrderIdResponse, TUpdateOrderParams } from "../OrderDtos.js";
import type { OrderModel } from "../OrderModel.js";
import type IOrderRepository from "../OrderRepo.js"

export default class OrderPrisma implements IOrderRepository {
    async createOrder(p: TCreateOrderParams): Promise<TOrderIdResponse> {
        const createOrder = await prisma.order.create({
            data: {
                status: p.status,
                totalPrice: p.totalPrice,
                userId: p.userId
            },
            select: {
                id: true
            }
        })
        return createOrder
    }
    async deleteOrder(p: TGetOrderParams): Promise<void> {
        await prisma.order.delete({
            where: {
                id: p.orderId
            }
        })
    }
    async getAllOrder(): Promise<OrderModel[]> {
        const order = await prisma.order.findMany()
        return order
    }
    async getOrder(p: TGetOrderParams): Promise<OrderModel|null> {
        const order = await prisma.order.findUnique({
            where:{
                id: p.orderId
            }
        })
        return order
    }
    async getPagiOrder(p:TGetPagiOrderParams): Promise<TGetPagiOrderResponse> {
        const [totalCount, order] = await prisma.$transaction([
            prisma.order.count({
                where: p.where
            }),
            prisma.order.findMany({
                where: p.where,
                orderBy: p.orderBy,
                take: p.perPage,
                skip: p.page * p.perPage
            })
        ])
        return {
            order,
            totalCount
        }
    }
    async updateOrder(p: TUpdateOrderParams): Promise<TOrderIdResponse> {
        const order = await prisma.order.update({
            where: {
                id: p.orderId
            },
            data: {
                canceledAt: p.canceledAt,
                finishedAt: p.finishedAt,
                totalPrice: p.totalPrice,
                status: p.status,
                updatedAt: p.updatedAt
            },
            select: {
                id: true
            }
        })
       return order
    }
}
