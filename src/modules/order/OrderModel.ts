export interface OrderModel {
    id: number
    userId: number
    totalPrice: number
    status: string
    createdAt: Date
    updatedAt: Date
    canceledAt: Date | null
    finishedAt: Date | null
}