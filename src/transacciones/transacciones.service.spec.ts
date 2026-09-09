import { Test, TestingModule } from '@nestjs/testing';
import { PrismaService } from '../prisma/prisma.service';
import { TransaccionesService } from './transacciones.service';

describe('TransaccionesService', () => {
  let service: TransaccionesService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        TransaccionesService,
        {
          provide: PrismaService,
          useValue: {},
        },
      ],
    }).compile();

    service = module.get<TransaccionesService>(TransaccionesService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
