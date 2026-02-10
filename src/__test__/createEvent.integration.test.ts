import express from 'express';
import request from 'supertest';
import { createEvent } from '@/v1/controllers/event/create.js';
import { prisma } from '@/lib/prisma.js';

jest.mock('@/lib/prisma.js', () => ({
  prisma: {
    event: {
      findFirst: jest.fn(),
      create: jest.fn(),
    },
  },
}));

describe('POST /api/v1/event', () => {
  type PrismaEventMock = {
    event: {
      findFirst: jest.Mock;
      create: jest.Mock;
    };
  };

  const app = express();

  beforeAll(() => {
    app.use(express.json());
    app.post('/api/v1/event', createEvent);
  });

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('creates a new event and returns its id', async () => {
    const mockedPrisma = prisma as unknown as PrismaEventMock;

    mockedPrisma.event.findFirst.mockResolvedValue(null as any);
    mockedPrisma.event.create.mockResolvedValue({ id: 'evt_123' } as any);

    const payload = {
      name: 'Team Offsite',
      description: 'Pick a date',
      dates: ['2026-03-01', '2026-03-02'],
    };

    const response = await request(app).post('/api/v1/event').send(payload);

    expect(response.status).toBe(200);
    expect(response.body).toEqual({ id: 'evt_123' });

    expect(mockedPrisma.event.findFirst).toHaveBeenCalledWith({
      where: {
        name: 'Team Offsite',
        dates: {
          some: {
            date: {
              in: ['2026-03-01', '2026-03-02'],
            },
          },
        },
        status: 'ACTIVE',
      },
    });

    expect(mockedPrisma.event.create).toHaveBeenCalledWith({
      data: {
        name: 'Team Offsite',
        description: 'Pick a date',
        dates: {
          create: [{ date: '2026-03-01' }, { date: '2026-03-02' }],
        },
      },
    });
  });
});
