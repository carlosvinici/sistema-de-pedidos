import { describe, expect, jest, test, beforeEach } from '@jest/globals';
import OrderPrisma from './OrderPrisma.js';
import { createMockContext, type MockContext } from '../../../app/db/mocks/context.js';


describe('OrderPrisma', () => {
    let mockCtx: MockContext
    let orderPrisma: OrderPrisma;
    
    beforeEach(() => {
      mockCtx = createMockContext()
      orderPrisma = new OrderPrisma(mockCtx.prisma);
      jest.clearAllMocks();
    })
    
    test('createOrder - should create order successfully', async () => {
        const mockResponse:any = { id: '1' };

        mockCtx.prisma.order.create.mockResolvedValue(mockResponse);

        const result  = await orderPrisma.createOrder({
            userId: 1,
            totalPrice: 100,
            status: 'pending'
        });

        expect(result).toEqual(mockResponse);
        expect(mockCtx.prisma.order.create).toHaveBeenCalled();
    });

    test('deleteOrder - should delete order successfully', async () => {
        mockCtx.prisma.order.delete.mockResolvedValue({}as any);

        await orderPrisma.deleteOrder({ orderId: 1 });

        expect(mockCtx.prisma.order.delete).toHaveBeenCalled();
    });

    test('getAllOrder - should return all orders', async () => {
        const mockOrders = [{ id: 1, total: 100 }];
        mockCtx.prisma.order.findMany.mockResolvedValue(mockOrders as any);

        const result = await orderPrisma.getAllOrder();

        expect(result).toEqual(mockOrders);
    });

    test('getOrder - should return order by id', async () => {
        const mockOrder = { id: 1, total: 100 };
        mockCtx.prisma.order.findUnique.mockResolvedValue(mockOrder as any);

        const result = await orderPrisma.getOrder({ orderId: 1 });

        expect(result).toEqual(mockOrder);
    });

    test('updateOrder - should update order successfully', async () => {
        const mockResponse = { id: 1 };
        mockCtx.prisma.order.update.mockResolvedValue(mockResponse as any);

        const result = await orderPrisma.updateOrder({
            orderId: 1,
            status: 'completed',
            canceledAt: null,
            finishedAt: null,
            totalPrice: 150,
            updatedAt: new Date()
        });

        expect(result).toEqual(mockResponse);
    });
});