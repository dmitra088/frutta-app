import '@shopify/flash-list/jestSetup';
import 'react-native-gesture-handler/jestSetup';
import { setUpTests } from 'react-native-reanimated';

setUpTests();

jest.mock('expo-splash-screen', () => ({
  preventAutoHideAsync: jest.fn(() => Promise.resolve(true)),
  hideAsync: jest.fn(() => Promise.resolve(true)),
  setOptions: jest.fn(),
}));

jest.mock(
  'react-native-safe-area-context',
  () => jest.requireActual('react-native-safe-area-context/jest/mock').default,
);

jest.mock('@/lib/api/mock-request', () => ({
  mockRequest: async <T>(handler: () => T): Promise<T> => {
    const value = handler();
    return value === undefined ? value : (JSON.parse(JSON.stringify(value)) as T);
  },
}));
