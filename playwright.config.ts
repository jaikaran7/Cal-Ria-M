import {defineConfig} from '@playwright/test'
export default defineConfig({
 testDir:'./tests',
 use:{
  baseURL:process.env.CRM_TEST_URL??'http://127.0.0.1:3000',
  viewport:{width:1440,height:1000},
  launchOptions:{executablePath:process.env.CRM_CHROME_PATH}
 },
 reporter:'list',
 workers:1
})
