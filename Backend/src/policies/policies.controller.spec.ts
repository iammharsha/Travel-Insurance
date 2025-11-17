import { PoliciesController } from './policies.controller';
import { PoliciesService } from './policies.service';
import { CreatePolicyDto } from './dto/createPolicy.dto';

describe('PoliciesController', () => {
  let controller: PoliciesController;
  const policiesServiceMock = { create: jest.fn() };

  beforeEach(() => {
    controller = new PoliciesController(
      policiesServiceMock as unknown as PoliciesService,
    );
    policiesServiceMock.create.mockReset();
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
