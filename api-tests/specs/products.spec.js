const { test, expect } = require('@playwright/test');

test.describe('API Products', () => {
  test('TC-06: GET /products/1 devuelve 200, JSON y los campos clave', async ({ request }) => {
    const response = await request.get('/products/1');

    expect(response.status()).toBe(200);
    expect(response.headers()['content-type']).toContain('application/json');

    const body = await response.json();
    expect(body.id).toBe(1);
    expect(typeof body.title).toBe('string');
    expect(typeof body.price).toBe('number');
  });

  test('TC-07: POST /products/add crea un producto con título dinámico', async ({ request }) => {
    const uniqueTitle = `Producto QA ${Date.now()}`;

    const response = await request.post('/products/add', {
      data: { title: uniqueTitle },
    });

    expect(response.status()).toBe(201);

    const body = await response.json();
    expect(body.title).toBe(uniqueTitle);
    expect(typeof body.id).toBe('number');
  });

  test('TC-08: GET /products/999999 devuelve 404 con mensaje de error', async ({ request }) => {
    const response = await request.get('/products/999999');

    expect(response.status()).toBe(404);
    expect(response.headers()['content-type']).toContain('application/json');

    const body = await response.json();
    expect(body.message).toBe("Product with id '999999' not found");
  });
});