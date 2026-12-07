import { apiUrl } from './api';

test('builds API URLs from the configured backend origin', () => {
 expect(apiUrl('/me', 'https://packing-helper-production.up.railway.app')).toBe(
  'https://packing-helper-production.up.railway.app/api/me'
);
});
