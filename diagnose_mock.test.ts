
import { PrismaConnector } from './backend/infra/db/PrismaConnector';
import { MakeListUserRouter } from './backend/user/factory/MakeListUserRouter';

jest.mock('./backend/infra/db/PrismaConnector', () => ({
    PrismaConnector: jest.fn()
}));

const mockPrisma = { mock: 'prisma' };
(PrismaConnector as jest.Mock).mockReturnValue(mockPrisma);

console.log('PrismaConnector() call 1:', PrismaConnector());
console.log('Calling factory...');
const router = MakeListUserRouter();
console.log('Factory execution finished.');
