import { ApiCheck, AssertionBuilder, Frequency, RetryStrategyBuilder } from 'checkly/constructs'

new ApiCheck('acme-api-health-status-CXSHR9KH', {
  name: 'Acme API - Health Status',
  activated: true,
  frequency: Frequency.EVERY_1M,
  locations: ['us-east-1', 'eu-central-1'],
  degradedResponseTime: 5000,
  maxResponseTime: 20000,
  request: {
    method: 'GET',
    url: 'https://api.acme.com/v1/status',
    followRedirects: true,
    skipSSL: false,
    assertions: [
      AssertionBuilder.statusCode().equals(200),
      AssertionBuilder.responseTime().lessThan(500),
    ],
  },
  retryStrategy: RetryStrategyBuilder.fixedStrategy({
    maxRetries: 1,
    baseBackoffSeconds: 0,
    maxDurationSeconds: 600,
    sameRegion: false,
  }),
})
