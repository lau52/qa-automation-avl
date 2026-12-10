const { test, expect } = require('@playwright/test');
const { username } = require('../config/env');

test.describe('API Auth', () => {
  test('TC-09: POST /auth/login con clave incorrecta devuelve 400', async ({ request }) => {
    const response = await request.post('/auth/login', {
      data: { username, password: 'clave-incorrecta' },
    });

    expect(response.status()).toBe(400);

    const body = await response.json();
    expect(body.message).toBe('Invalid credentials');
    expect(body.accessToken).toBeUndefined();
  });
});