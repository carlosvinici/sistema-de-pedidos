import { describe, expect, jest, test, beforeEach } from '@jest/globals';
import ProductPrisma from './ProductPrisma.js';
import { createMockContext, type MockContext } from '../../../app/db/mocks/context.js';

describe('ProductPrisma', () => {
    let productPrisma: ProductPrisma;
    let mockCtx: MockContext
    
    beforeEach(() => {
      mockCtx = createMockContext()
      productPrisma = new ProductPrisma(mockCtx.prisma);
      jest.clearAllMocks();
    })
    

    test('createProduct - should create product successfully', async () => {
        const mockResponse = { id: '1' };
        mockCtx.prisma.product.create.mockResolvedValue(mockResponse as any);

        const result = await productPrisma.createProduct({
            name: 'Product 1',
            price: 99.99,
            stock: 10
        });

        expect(result).toEqual(mockResponse);
        expect(mockCtx.prisma.product.create).toHaveBeenCalled();
    });

    test('deleteProduct - should delete product successfully', async () => {
        mockCtx.prisma.product.delete.mockReturnThis();

        await productPrisma.deleteProduct({ id: 1 });

        expect(mockCtx.prisma.product.delete).toHaveBeenCalled();
    });

    test('getAllProduct - should return all products', async () => {
        const mockProducts = [{ id: 1, name: 'Product 1', price: 99.99, stock: 10 }];
        mockCtx.prisma.product.findMany.mockResolvedValue(mockProducts as any);

        const result = await productPrisma.getAllProducts();

        expect(result).toEqual(mockProducts);
    });

    test('getProduct - should return product by id', async () => {
        const mockProduct = { id: 1, name: 'Product 1' };
        mockCtx.prisma.product.findUnique.mockResolvedValue(mockProduct as any);

        const result = await productPrisma.getProduct({ id: 1 });

        expect(result).toEqual(mockProduct);
    });

    test('updateProduct - should update product successfully', async () => {
        const mockResponse = { id: '1' };
        mockCtx.prisma.product.update.mockResolvedValue(mockResponse as any);

        const result = await productPrisma.updateProduct({
            id: 1,
            name: 'Updated Product',
            price: 79.99,
            stock: 20
        });

        expect(result).toEqual(mockResponse);
    });
});