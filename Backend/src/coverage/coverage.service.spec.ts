import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { CoverageService } from './coverage.service';
import { Coverage } from './entities/coverage.entity';

describe('CoverageService', () => {
  let service: CoverageService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        CoverageService,
        {
          provide: getRepositoryToken(Coverage),
          useValue: {
            find: jest.fn(),
          },
        },
      ],
    }).compile();

    service = module.get<CoverageService>(CoverageService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
