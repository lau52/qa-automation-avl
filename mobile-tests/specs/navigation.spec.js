// DISEÑADO, NO EJECUTADO. Cubre TC-04.
const products = require('../test-data/products.json');
const catalog = require('../page-objects/catalog.page');
const detail = require('../page-objects/product-detail.page');

describe('Navegación', () => {
  it('TC-04: del catálogo al detalle del producto', async () => {
    await catalog.waitUntilLoaded();
    await catalog.openFirstProduct();
    await detail.waitUntilLoaded();
    expect(await detail.getName()).toBe(products.firstProduct.name);
  });
});