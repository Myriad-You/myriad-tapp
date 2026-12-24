import { readFile } from 'node:fs/promises'
import { resolve } from 'node:path'
import ts from 'typescript'

/**
 * The module rules the sandbox runs by, as plain JavaScript for the CLI: which
 * `require` calls count and what path each one names. The runtime's TypeScript
 * stays the only source; the published CLI carries this output.
 */
export async function generateModuleRuntime(tappRoot) {
  const source = await readFile(resolve(tappRoot, 'runtime/src/moduleRuntime.ts'), 'utf8')
  const { outputText } = ts.transpileModule(source, {
    compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.ES2022 },
  })
  return `// Generated from runtime/src/moduleRuntime.ts by \`npm run sync-contract\`; do not edit.\n${outputText}`
}
