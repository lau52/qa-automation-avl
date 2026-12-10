// DISEÑADO, NO EJECUTADO. Selectores por confirmar con Appium Inspector.
const BasePage = require('./base.page');

class ProductDetailPage extends BasePage {
  get name() { return '~PENDIENTE_nombre_producto'; }
  get price() { return '~PENDIENTE_precio_producto'; }
  get addToCartButton() { return '~PENDIENTE_boton_agregar_carrito'; }

  async waitUntilLoaded() {
    await this.waitFor(this.name);
  }

  async getName() { return this.textOf(this.name); }
  async getPrice() { return this.textOf(this.price); }

  async addToCart() {
    await this.tap(this.addToCartButton);
  }
}

module.exports = new ProductDetailPage();