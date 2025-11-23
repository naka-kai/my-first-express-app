const { createDefaultPreset, pathsToModuleNameMapper } = require('ts-jest');

const tsJestTransformCfg = createDefaultPreset().transform;

/** @type {import("jest").Config} **/
module.exports = {
  // EMS + TypeScript用のプリセット
  preset: 'ts-jest/presets/default-esm',
  testEnvironment: 'node',

  // .tsをESMとして扱う
  extensionsToTreatAsEsm: ['.ts'],

  // ts-jestにESMで行うことを伝える
  transform: {
    ...tsJestTransformCfg,
  },

  // 相対パス解決用のハック（importの拡張子問題を避ける）
  moduleNameMapper: {
    pathsToModuleNameMapper,
  },
};
