export default {
  testEnvironment: 'jsdom',
  transform: {
    '^.+\\.(js|jsx|ts|tsx)$': ['ts-jest', { 
      tsconfig: {
        jsx: 'react-jsx',
        esModuleInterop: true,
        verbatimModuleSyntax: false,
        allowJs: true,
        types: ['node', 'jest', '@testing-library/jest-dom']
      } 
    }],
  },
  moduleNameMapper: {
  '\\.(css|less|scss|sass)$': 'identity-obj-proxy',
  '^@my-app/ui-library$': '<rootDir>/../ui-library/src/index.ts',
  '^react$': '<rootDir>/node_modules/react',
  '^react/(.*)$': '<rootDir>/node_modules/react/$1',
  '^react-dom$': '<rootDir>/node_modules/react-dom',
  '^react-dom/(.*)$': '<rootDir>/node_modules/react-dom/$1',
  },
  moduleFileExtensions: ['ts', 'tsx', 'js', 'jsx', 'json', 'node'],
  setupFilesAfterEnv: ['<rootDir>/src/setupTests.ts'],
}