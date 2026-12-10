// DISEÑADO, NO EJECUTADO. Selectores por confirmar con Appium Inspector.
const BasePage = require('./base.page');

class LoginPage extends BasePage {
  get usernameInput() { return '~PENDIENTE_campo_usuario'; }
  get passwordInput() { return '~PENDIENTE_campo_clave'; }
  get loginButton() { return '~PENDIENTE_boton_login'; }
  get errorMessage() { return '~PENDIENTE_mensaje_error'; }

  async login(username, password) {
    if (username) await this.type(this.usernameInput, username);
    if (password) await this.type(this.passwordInput, password);
    await this.tap(this.loginButton);
  }

  async getErrorText() {
    return this.textOf(this.errorMessage);
  }
}

module.exports = new LoginPage();