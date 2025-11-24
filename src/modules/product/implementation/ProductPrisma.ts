import type { PrismaClient } from "@prisma/client";
import type { TCreateProductParms, TGetPaginatedProductsParams, TUpdateProductParams, TDeleteProductParams, TGetProductParams, TProductIdReponse, TGetPagiProductResponse } from "../ProductDtos.js";
import type { ProductModel } from "../ProductModel.js";
import type IProductRepository from "../ProductRepo.js";

export default class ProductPrisma implements IProductRepository {
    constructor(private readonly prismaInstance: PrismaClient) { }
    async createProduct(p: TCreateProductParms): Promise<TProductIdReponse> {
        const createProduct = await this.prismaInstance.product.create({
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
        await this.prismaInstance.product.delete({
            where: {
                id: p.id
            }
        });
    }

    async getAllProducts(): Promise<ProductModel[]> {
        const products = await this.prismaInstance.product.findMany();
        return products;
    }

    async getProduct(p: TGetProductParams): Promise<ProductModel | null> {
        const product = await this.prismaInstance.product.findUnique({
            where: {
                id: p.id
            }
        });

        return product;
    }

    async getPagiProducts(p: TGetPaginatedProductsParams): Promise<TGetPagiProductResponse> {
        const [totalCount, products] = await this.prismaInstance.$transaction([
            this.prismaInstance.product.count({
                where: p.where
            }),
            this.prismaInstance.product.findMany({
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
        const product = await this.prismaInstance.product.update({
            where: {
                id: p.id
            },
            data: {
                name: p.name,
                price: p.price,
                stock: p.stock
            },
            select: {
                id: true
            }
        });
        return product;
    }
}