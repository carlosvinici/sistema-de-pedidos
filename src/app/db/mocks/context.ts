import { mockDeep, type DeepMockProxy } from 'jest-mock-extended'
import type { PrismaClient } from '../../../../generated/prisma/client.js'

export type Context = {
  prisma: PrismaClient
}

export type MockContext = {
  prisma: DeepMockProxy<PrismaClient>
}

export const createMockContext = (): MockContext => {
  return {
    prisma: mockDeep<PrismaClient>(),
  }
}