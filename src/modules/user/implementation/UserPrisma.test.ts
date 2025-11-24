import { describe, expect, jest, test, beforeEach } from '@jest/globals';
import UserPrisma from './UserPrisma.js';
import { createMockContext, type MockContext } from '../../../app/db/mocks/context.js';


describe('UserPrisma', () => {
    let userPrisma: UserPrisma;
    let mockCtx: MockContext
        
    beforeEach(() => {
        mockCtx = createMockContext()
        userPrisma = new UserPrisma(mockCtx.prisma);
        jest.clearAllMocks();
    });

    test('createUser - should create user successfully', async () => {
        const mockResponse = { id: 1 };
        mockCtx.prisma.user.create.mockResolvedValue(mockResponse as any);

        const result = await userPrisma.createUser({
            cpf: '123.456.789-00',
            email: 'test@example.com',
            name: 'John',
            password: 'hashedpassword',
            surname: 'Doe'
        });

        expect(result).toEqual(mockResponse);
        expect(mockCtx.prisma.user.create).toHaveBeenCalled();
    });

    test('deleteUser - should delete user successfully', async () => {
        mockCtx.prisma.user.delete.mockResolvedValue({} as any);

        await userPrisma.deleteUser({ userId: 1 });

        expect(mockCtx.prisma.user.delete).toHaveBeenCalledWith({ where: { id: 1 } });
    });

    test('getAllUser - should return all users', async () => {
        const mockUsers = [{ id: '1', name: 'John' }];
        mockCtx.prisma.user.findMany.mockResolvedValue(mockUsers as any);

        const result = await userPrisma.getAllUser();

        expect(result).toEqual(mockUsers);
    });

    test('getUser - should return user by id', async () => {
        const mockUser = { id: '1', name: 'John' };
        mockCtx.prisma.user.findUnique.mockResolvedValue(mockUser as any);

        const result = await userPrisma.getUser({ where: { id: 1 } });

        expect(result).toEqual(mockUser);
    });

    test('getPagiUser - should return paginated users', async () => {
        const mockResponse = { users: [], totalCount: 0 };
        mockCtx.prisma.$transaction.mockResolvedValue([0, []]);

        const result = await userPrisma.getPagiUser({
            where: {},
            orderBy: {},
            page: 0,
            perPage: 10
        });

        expect(result).toHaveProperty('users');
        expect(result).toHaveProperty('totalCount');
    });

    test('updateUser - should update user successfully', async () => {
        const mockResponse = { id: '1' };
        mockCtx.prisma.user.update.mockResolvedValue(mockResponse as any);

        const result = await userPrisma.updateUser({
            userId: 1,
            name: 'Jane',
            surname: 'Smith'
        });

        expect(result).toEqual(mockResponse);
        expect(mockCtx.prisma.user.update).toHaveBeenCalled();
    });
});