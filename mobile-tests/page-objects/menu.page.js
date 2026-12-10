// DISEÑADO, NO EJECUTADO. Selectores por confirmar con Appium Inspector.
const BasePage = require('./base.page');

class MenuPage extends BasePage {
  get menuButton() { return '~PENDIENTE_boton_menu'; }
  get loginOption() { return '~PENDIENTE_opcion_login'; }

  async openLogin() {
    await this.tap(this.menuButton);
    await this.tap(this.loginOption);
  }
}

module.exports = new MenuPage();