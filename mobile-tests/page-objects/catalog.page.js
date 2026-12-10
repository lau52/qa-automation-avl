// DISEÑADO, NO EJECUTADO. Selectores por confirmar con Appium Inspector.
const BasePage = require('./base.page');

class CatalogPage extends BasePage {
  get title() { return '~PENDIENTE_titulo_catalogo'; }
  get firstProduct() { return '~PENDIENTE_primer_producto'; }

  async waitUntilLoaded() {
    await this.waitFor(this.title);
  }

  async openFirstProduct() {
    await this.tap(this.firstProduct);
  }
}

module.exports = new CatalogPage();