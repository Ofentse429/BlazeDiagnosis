import http from 'k6/http';
import { check, sleep } from 'k6';

// BD-067: bounded synthetic load test for an explicitly approved staging target.
// Requires TARGET_APPROVED=true and STAGING_BASE_URL. Never point at production.
const approved = __ENV.TARGET_APPROVED === 'true';
const base = __ENV.STAGING_BASE_URL;
const path = __ENV.TEST_PATH || '/';
const vus = Number(__ENV.K6_VUS || 2);
const duration = __ENV.K6_DURATION || '20s';

if (!approved) throw new Error('Set TARGET_APPROVED=true only after lead approval.');
if (!base || !/^https?:\/\//i.test(base)) throw new Error('STAGING_BASE_URL must be an HTTP(S) URL.');
if (/prod(uction)?|live/i.test(base)) throw new Error('Refusing target whose URL suggests production.');
if (!path.startsWith('/') || path.startsWith('//')) throw new Error('TEST_PATH must be a relative path beginning with one slash.');
if (!Number.isInteger(vus) || vus < 1 || vus > 10) throw new Error('K6_VUS must be 1–10 in this bounded starter test.');

export const options = {
  vus,
  duration,
  thresholds: {
    http_req_failed: ['rate<0.05'],
    http_req_duration: ['p(95)<1500'],
  },
};

export default function () {
  const response = http.get(`${base.replace(/\/$/, '')}${path}`, {
    tags: { scenario: 'bd-067-approved-staging', path },
  });
  check(response, {
    'response is 2xx or 3xx': (r) => r.status >= 200 && r.status < 400,
  });
  sleep(1);
}
