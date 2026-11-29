import { mockRequest } from '@/lib/api/mock-request';
import { db } from '@/mocks/db';

import type { Serviceability } from '../types';

export const serviceAreaService = {
  getServiceability: () => mockRequest<Serviceability>(() => db.serviceability, { latency: 250 }),
};
