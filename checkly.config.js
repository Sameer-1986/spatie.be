import { defineConfig } from 'checkly'

export default defineConfig({
  projectName: 'spatie.be',
  logicalId: 'spatie-be',
  checks: {
    locations: ['us-east-1', 'eu-central-1'],
    checkMatch: '**/*.check.ts',
    browserChecks: { testMatch: '**/*.spec.ts' },
  },
})
