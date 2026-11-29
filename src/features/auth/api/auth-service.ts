import { ApiError } from '@/lib/api/api-error';
import { mockRequest } from '@/lib/api/mock-request';
import { db } from '@/mocks/db';

import type { AuthSession, LoginCredentials } from '../types';

export const authService = {
  login: (credentials: LoginCredentials) =>
    mockRequest<AuthSession>(
      () => {
        const username = credentials.username.trim();
        if (!username || !credentials.password) {
          throw new ApiError('Invalid username or password.', 401);
        }
        return {
          accessToken: `mock.${db.user.id}.${Date.now().toString(36)}`,
          userId: db.user.id,
        };
      },
      { latency: 700 },
    ),
};
