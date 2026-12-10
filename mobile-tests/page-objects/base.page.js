// DISEÑADO, NO EJECUTADO
// Clase base: toda interacción espera explícitamente al elemento (sin sleep).
class BasePage {
  async waitFor(selector, timeout = 10000) {
    const element = await $(selector);
    await element.waitForDisplayed({
      timeout,
      timeoutMsg: `El elemento no apareció en ${timeout} ms: ${selector}`,
    });
    return element;
  }

  async tap(selector) {
    const element = await this.waitFor(selector);
    await element.click();
  }

  async type(selector, text) {
    const element = await this.waitFor(selector);
    await element.setValue(text);
  }

  async textOf(selector) {
    const element = await this.waitFor(selector);
    return element.getText();
  }
}

module.exports = BasePage;