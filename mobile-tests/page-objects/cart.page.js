// DISEÑADO, NO EJECUTADO. Selectores por confirmar con Appium Inspector.
const BasePage = require('./base.page');

class CartPage extends BasePage {
  get cartBadge() { return '~PENDIENTE_contador_carrito'; }
  get cartIcon() { return '~PENDIENTE_icono_carrito'; }
  get cartItems() { return '~PENDIENTE_items_carrito'; }

  async getBadgeCount() {
    return this.textOf(this.cartBadge);
  }

  async open() {
    await this.tap(this.cartIcon);
  }

  async waitForItems() {
    await this.waitFor(this.cartItems);
  }
}

module.exports = new CartPage();