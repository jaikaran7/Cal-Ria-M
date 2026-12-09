import {fileURLToPath} from 'node:url'

const config = {
  outputFileTracingRoot:fileURLToPath(new URL('.',import.meta.url)),
  distDir:process.env.CRM_BUILD_DIR||'.next',
  devIndicators:false
}

export default config
