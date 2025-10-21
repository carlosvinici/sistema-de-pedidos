import { createDefaultPreset } from 'ts-jest';

const tsJestPreset = createDefaultPreset();

export default {
  ...tsJestPreset,
  testEnvironment: 'node',
  extensionsToTreatAsEsm: ['.ts', '.tsx'],
  transform: {
    '^.+\\.ts?$': [
      'ts-jest',
      {
        useESM: true,
      },
    ],
  },
  moduleNameMapper: {
    '^(\\.{1,2}/.*)\\.js$': '$1', // permite importar TS sem precisar .js no final
  },
};
