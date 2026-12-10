const { test, expect } = require('@playwright/test');
const Ajv = require('ajv');
const productSchema = require('../schemas/product.schema.json');
const { maxResponseMs } = require('../config/env');

const ajv = new Ajv({ allErrors: true });
const validateProduct = ajv.compile(productSchema);

test.describe('API Contrato y rendimiento', () => {
  test('TC-10: GET /products/1 cumple el JSON Schema y responde en menos de 1.5 s', async ({ request }) => {
    const start = Date.now();
    const response = await request.get('/products/1');
    const elapsed = Date.now() - start;

    expect(response.status()).toBe(200);

    const body = await response.json();
    const valid = validateProduct(body);
    expect(valid, JSON.stringify(validateProduct.errors, null, 2)).toBe(true);

    expect(elapsed, `La respuesta tardó ${elapsed} ms`).toBeLessThan(maxResponseMs);
  });
});