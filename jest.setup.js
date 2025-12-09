// Polyfills needed for React Native testing with Jest
global.setImmediate =
  global.setImmediate ||
  ((fn, ...args) => global.setTimeout(fn, 0, ...args));

global.__ExpoImportMetaRegistry = {
  register: () => {},
  get: () => null,
};

global.structuredClone =
  global.structuredClone ||
  ((obj) => JSON.parse(JSON.stringify(obj)));

// Extend Jest matchers for React Native Testing Library
require('@testing-library/jest-native/extend-expect');

// Provide React Native Reanimated mock
jest.mock('react-native-reanimated', () => require('react-native-reanimated/mock'));

// Mock expo-haptics to prevent worker crashes
jest.mock('expo-haptics', () => ({
  impactAsync: jest.fn(),
  ImpactFeedbackStyle: {
    Light: 'light',
    Medium: 'medium',
    Heavy: 'heavy',
  },
}));

// Suppress act() warnings from animated components (they're expected in tests)
const originalError = console.error;
beforeAll(() => {
  console.error = (...args) => {
    if (
      typeof args[0] === 'string' &&
      args[0].includes('An update to') &&
      args[0].includes('was not wrapped in act(...)')
    ) {
      return;
    }
    originalError.call(console, ...args);
  };
});

afterAll(() => {
  console.error = originalError;
});