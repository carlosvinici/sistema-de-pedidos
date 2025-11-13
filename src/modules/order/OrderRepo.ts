import type { TCreateOrderParams, TGetOrderParams, TGetPagiOrderParams, TGetPagiOrderResponse, TOrderIdResponse, TUpdateOrderParams } from "./OrderDtos.js"
import type { OrderModel } from "./OrderModel.js"

export default interface IOrderRepository {
    getAllOrder(): Promise<OrderModel[]>
    getPagiOrder(p:TGetPagiOrderParams): Promise<TGetPagiOrderResponse>
    getOrder(p:TGetOrderParams): Promise<OrderModel|null>
    deleteOrder(p:TGetOrderParams): Promise<void>
    updateOrder(p:TUpdateOrderParams): Promise<TOrderIdResponse>
    createOrder(p:TCreateOrderParams): Promise<TOrderIdResponse>
}