import { defineConfig, devices } from '@playwright/test';
import path from 'path';

// Ruta donde guardaremos la sesión tras iniciar sesión una vez
export const STORAGE_STATE = path.join(__dirname, '.auth/user.json');

export default defineConfig({
  // Carpeta donde Playwright buscará los archivos de prueba
  testDir: './tests',

  // Ejecuta todos los tests en paralelo
  fullyParallel: true,

  // Evita dejar un "test.only" por accidente si corre en CI
  forbidOnly: !!process.env.CI,

  // Reintenta 1 vez solo en CI; en tu Mac local hace 0 reintentos
  retries: process.env.CI ? 1 : 0,

  // Cantidad de hilos paralelos
  workers: process.env.CI ? 2 : undefined,

  // Genera reporte visual HTML
  reporter: 'html',

  // Carpeta donde se guardan pantallazos y evidencias de fallos
  outputDir: 'test-results/',

  // Tiempo máximo por prueba completa (30 segundos)
  timeout: 30_000,

  // Tiempo máximo que espera una validación expect() (5 segundos)
  expect: {
    timeout: 5_000,
  },

  use: {
    // URL base configurada
    baseURL: 'https://www.saucedemo.com',

    // Toma screenshot automáticamente solo si el test falla
    screenshot: 'only-on-failure',

    // Graba una traza si un test falla y se reintenta
    trace: 'on-first-retry',

    // SauceDemo usa "data-test" en sus elementos HTML; esto permite usar page.getByTestId()
    testIdAttribute: 'data-test',
  },

  projects: [
    // Proyecto 1: Se ejecuta PRIMERO para iniciar sesión y guardar .auth/user.json
    {
      name: 'setup',
      testMatch: /.*\.setup\.ts/,
    },

    // Proyecto 2: Corre las pruebas en Chrome usando la sesión guardada
    {
      name: 'chromium',
      use: {
        ...devices['Desktop Chrome'],
        storageState: STORAGE_STATE,
      },
      dependencies: ['setup'],
    },

    // Proyecto 3: Corre las pruebas en Firefox usando la sesión guardada
    {
      name: 'firefox',
      use: {
        ...devices['Desktop Firefox'],
        storageState: STORAGE_STATE,
      },
      dependencies: ['setup'],
    },
  ],
});