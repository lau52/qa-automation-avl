// DISEÑADO, NO EJECUTADO. Cubre TC-05.
const catalog = require('../page-objects/catalog.page');
const detail = require('../page-objects/product-detail.page');
const cart = require('../page-objects/cart.page');

describe('Carrito', () => {
  it('TC-05: agregar un producto actualiza el contador del carrito', async () => {
    await catalog.waitUntilLoaded();
    await catalog.openFirstProduct();
    await detail.waitUntilLoaded();
    await detail.addToCart();
    expect(await cart.getBadgeCount()).toBe('1');
  });
});