// DISEÑADO, NO EJECUTADO. Requere instalar:
// webdriverio, @wdio/cli, @wdio/local-runner, @wdio/mocha-framework,

require('dotenv').config();

const APP_ID = 'com.saucelabs.mydemoapp.android';

exports.config = {
  runner: 'local',
  specs: ['./specs/**/*.spec.js'],
  maxInstances: 1,
  port: 4723,
  capabilities: [
    {
      platformName: 'Android',
      'appium:automationName': 'UiAutomator2',
      'appium:deviceName': process.env.ANDROID_DEVICE_NAME || 'emulator-5554',
      'appium:app': process.env.APK_PATH, // ruta al mda-2.3.0-27.apk (no versionado)
      'appium:appPackage': APP_ID,
    },
  ],
  services: ['appium'],
  framework: 'mocha',
  reporters: ['spec'],
  mochaOpts: { timeout: 60000 },
  waitforTimeout: 10000,

  // Cada prueba arranca la app desde cero para ser independiente.

  beforeTest: async () => {
    await driver.terminateApp(APP_ID);
    await driver.activateApp(APP_ID);
  },
};