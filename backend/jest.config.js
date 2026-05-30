module.exports = {
  testEnvironment: "node",
  transform: {
    "^.+\\.js$": "babel-jest",
  },
  testMatch: ["**/__tests__/**/*.test.js"],
  testTimeout: 30000,
  collectCoverage: true,
  coverageDirectory: "./coverage",
  coverageReporters: ["text", "lcov", "html"],
  collectCoverageFrom: [
    "src/**/*.js",
    "!src/app.js",
    "!src/__tests__/**",
    "!**/node_modules/**",
  ],
};
