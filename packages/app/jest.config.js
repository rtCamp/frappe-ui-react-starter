import baseConfig from '@frappe-ui-react-starter/shared-config/jest/react';

/** @type {import('jest').Config} */
const config = {
	...baseConfig,
	testEnvironment: 'jsdom',
	displayName: 'app',
	rootDir: '.',
	testMatch: ['<rootDir>/src/**/*.test.{ts,tsx}'],
	moduleNameMapper: {
		...baseConfig.moduleNameMapper,
		// UMD theme files require() the ESM build of echarts, which fails under Jest ESM mode.
		'^echarts/theme/.*$': '<rootDir>/src/__mocks__/fileMock.js',
	},
};

export default config;
