#!/usr/bin/env node
// test/env.test.mjs — the ZCode child must not inherit unrelated secrets.
import { buildEnv } from '../lib/index.js'

let pass = 0
let fail = 0
function check(name, cond) {
  if (cond) {
    pass++
    console.log(`  ✓ ${name}`)
  } else {
    fail++
    console.log(`  ✗ ${name}`)
  }
}

const cfg = {
  providerOverride: '/tmp/zcode-provider-override.json',
  builtinProviderConfig: '/tmp/zcode-builtin.json',
}
const env = {
  PATH: '/usr/bin',
  HOME: '/home/test',
  HTTP_PROXY: 'http://127.0.0.1:7897',
  ZCODE_HOME: '/opt/ZCode',
  DSH_HOME: '/home/test/.dsh',
  OPENCODE_CONFIG: '/tmp/opencode.json',
  BIGMODEL_CODING_PLAN_API_KEY: 'secret-plan-key',
  AWS_SECRET_ACCESS_KEY: 'secret-aws-key',
  GH_TOKEN: 'secret-gh-token',
  DATABASE_PASSWORD: 'secret-db-password',
  CUSTOM_CREDENTIAL: 'secret-custom',
  RANDOM_VALUE: 'not-needed',
}
const out = buildEnv(cfg, env)

check('keeps PATH', out.PATH === env.PATH)
check('keeps proxy settings', out.HTTP_PROXY === env.HTTP_PROXY)
check('keeps ZCode/DSH/OpenCode non-secret config', out.ZCODE_HOME === env.ZCODE_HOME && out.DSH_HOME === env.DSH_HOME && out.OPENCODE_CONFIG === env.OPENCODE_CONFIG)
check('sets Electron Node mode', out.ELECTRON_RUN_AS_NODE === '1')
check('sets provider override', out.ZCODE_PERSONAL_PROVIDER_CONFIG_FILE === cfg.providerOverride)
check('sets builtin provider config', out.ZCODE_BUILTIN_PROVIDER_CONFIG_FILE === cfg.builtinProviderConfig)
check('drops Coding Plan key', !('BIGMODEL_CODING_PLAN_API_KEY' in out))
check('drops AWS secret', !('AWS_SECRET_ACCESS_KEY' in out))
check('drops GitHub token', !('GH_TOKEN' in out))
check('drops database password', !('DATABASE_PASSWORD' in out))
check('drops unknown variables', !('RANDOM_VALUE' in out))

const optedIn = buildEnv(cfg, { ...env, ZCODE_INHERIT_ENV: 'CUSTOM_CREDENTIAL' })
check('supports explicit env opt-in', optedIn.CUSTOM_CREDENTIAL === 'secret-custom')
check('explicit opt-in does not expose other secrets', !('GH_TOKEN' in optedIn))

console.log(`\n${fail ? '✗' : '✓'} ${pass} passed, ${fail} failed`)
process.exitCode = fail ? 1 : 0
