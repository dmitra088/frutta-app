import { mockRequest } from '@/lib/api/mock-request';
import { db } from '@/mocks/db';

import type { UserProfile } from '../types';

export const profileService = {
  getProfile: () => mockRequest<UserProfile>(() => db.user),
};
