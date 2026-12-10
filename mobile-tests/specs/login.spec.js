// DISEÑADO, NO EJECUTADO. Cubre TC-01, TC-02 y TC-03.
const users = require('../test-data/users.json');
const menu = require('../page-objects/menu.page');
const login = require('../page-objects/login.page');
const catalog = require('../page-objects/catalog.page');

describe('Login', () => {
  beforeEach(async () => {
    await menu.openLogin();
  });

  it('TC-01: login con credenciales válidas muestra el catálogo', async () => {
    await login.login(users.validUser.username, users.validUser.password);
    await catalog.waitUntilLoaded();
  });

  it('TC-02: login con credenciales inválidas muestra un error', async () => {
    await login.login(users.invalidUser.username, users.invalidUser.password);
    expect(await login.getErrorText()).toBe(users.messages.invalidCredentials);
  });

  it('TC-03: login con campos vacíos muestra un error', async () => {
    await login.login('', '');
    expect(await login.getErrorText()).toBe(users.messages.emptyFields);
  });
});