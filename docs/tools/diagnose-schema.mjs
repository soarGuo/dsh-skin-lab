// 诊断：验证 skin-lab settings 的 schema 校验链路（dict key 带 -- 前缀）
import z from 'schemastery'

const overrideModeSchema = z.object({ light: z.string(), dark: z.string() })
const frozenThemeSchema = z.object({ id: z.string(), colorScheme: z.string(), tokens: z.dict(z.string()) })
const schema = z.object({
  overrides: z.dict(overrideModeSchema).default({}),
  themes: z.array(frozenThemeSchema).default([]),
  background: z.string().default(''),
})

const value = {
  overrides: {
    '--dsw-alias-bg-base': { light: 'rgba(253, 247, 230, 0.62)', dark: 'rgba(26, 18, 6, 0.78)' },
    '--dsw-alias-bg-layer-1': { light: 'rgba(255, 255, 255, 0.92)', dark: 'rgba(36, 26, 9, 0.88)' },
  },
  themes: [],
}

try {
  const result = schema(value)
  console.log('校验通过:', JSON.stringify(result))
} catch (error) {
  console.log('校验失败:', error instanceof Error ? error.message : error)
}

// 序列化 → 重水化 → validateDraft 全链路（从 DSH checkout 解析官方 schema-form 包）
try {
  const { createRequire } = await import('node:module')
  const require = createRequire(import.meta.url)
  const { rehydrateSchema, validateDraft } = require(
    'D:/tools/deepseek-harness/packages/client/schema-form/lib/index.js',
  )
  const envelope = schema.toJSON()
  console.log('schema 信封 keys:', Object.keys(envelope))
  const draft = rehydrateSchema(envelope)
  const failure = validateDraft(draft, value)
  console.log('rehydrate 后校验:', failure === undefined ? '通过' : `失败: ${failure}`)
} catch (error) {
  console.log('rehydrate 链路异常:', error instanceof Error ? error.message : error)
}
