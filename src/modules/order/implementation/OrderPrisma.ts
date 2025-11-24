import type { PrismaClient } from "@prisma/client";
import type { TCreateOrderParams, TGetOrderParams, TGetPagiOrderParams, TGetPagiOrderResponse, TOrderIdResponse, TUpdateOrderParams } from "../OrderDtos.js";
import type { OrderModel } from "../OrderModel.js";
import type IOrderRepository from "../OrderRepo.js"

export default class OrderPrisma implements IOrderRepository {
    constructor(private readonly prismaInstance: PrismaClient) { }

    async createOrder(p: TCreateOrderParams): Promise<TOrderIdResponse> {
        return await this.prismaInstance.order.create({
            data: {
                status: p.status,
                totalPrice: p.totalPrice,
                userId: p.userId
            },
            select: { id: true }
        });
    }

    async deleteOrder(p: TGetOrderParams): Promise<void> {
        await this.prismaInstance.order.delete({
            where: { id: p.orderId }
        });
    }

    async getAllOrder(): Promise<OrderModel[]> {
        return await this.prismaInstance.order.findMany();
    }

    async getOrder(p: TGetOrderParams): Promise<OrderModel | null> {
        return await this.prismaInstance.order.findUnique({
            where: { id: p.orderId }
        });
    }

    async getPagiOrder(p: TGetPagiOrderParams): Promise<TGetPagiOrderResponse> {
        const [totalCount, order] = await this.prismaInstance.$transaction([
            this.prismaInstance.order.count({ where: p.where }),
            this.prismaInstance.order.findMany({
                where: p.where,
                orderBy: p.orderBy,
                take: p.perPage,
                skip: p.page * p.perPage
            })
        ]);

        return { order, totalCount };
    }

    async updateOrder(p: TUpdateOrderParams): Promise<TOrderIdResponse> {
        return await this.prismaInstance.order.update({
            where: { id: p.orderId },
            data: {
                canceledAt: p.canceledAt,
                finishedAt: p.finishedAt,
                totalPrice: p.totalPrice,
                status: p.status,
                updatedAt: p.updatedAt
            },
            select: { id: true }
        });
    }
}
