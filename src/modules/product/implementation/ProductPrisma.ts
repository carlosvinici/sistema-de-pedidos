import { prisma } from "../../../app/db/prisma.js";
import type { TCreateProductParms, TGetPaginatedProductsParams, TUpdateProductParams, TDeleteProductParams, TGetProductParams, TProductIdReponse, TGetPagiProductResponse } from "../ProductDtos.js";
import type { ProductModel } from "../ProductModel.js";
import type IProductRepository from "../ProductRepo.js";

export default class ProductPrisma implements IProductRepository {
    async createProduct(p: TCreateProductParms): Promise<TProductIdReponse> {
        const createProduct = await prisma.product.create({
            data: {
                name: p.name,
                price: p.price,
                stock: p.stock
            },
            select: {
                id: true
            }
        });
        return createProduct;
    }

    async deleteProduct(p: TDeleteProductParams): Promise<void> {
        await prisma.product.delete({
            where: {
                id: p.id
            }
        });
    }

    async getAllProducts(): Promise<ProductModel[]> {
        const products = await prisma.product.findMany();
        return products;
    }

    async getProduct(p: TGetProductParams): Promise<ProductModel | null> {
        const product = await prisma.product.findUnique({
            where: {
                id: p.id
            }
        });

        return product;
    }

    async getPagiProducts(p: TGetPaginatedProductsParams): Promise<TGetPagiProductResponse> {
        const [totalCount, products] = await prisma.$transaction([
            prisma.product.count({
                where: p.where
            }),
            prisma.product.findMany({
                where: p.where,
                orderBy: p.orderBy,
                take: p.perPage,
                skip: p.page * p.perPage
            })
        ]);
        return {
            totalCount,
            products
        };
    }

    async updateProduct(p: TUpdateProductParams): Promise<TProductIdReponse> {
        const product = await prisma.product.update({
            where: {
                id: p.id
            },
            data: {
                name: p.name || '',
                price: p.price || 0,
                stock: p.stock || 0
            },
            select: {
                id: true
            }
        });
        return product;
    }
}