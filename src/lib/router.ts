export type TaskType = 'code' | 'reasoning' | 'fast' | 'general'
export type RouteMode = 'balanced' | 'quality' | 'economy'

export interface ModelOption {
  id: string
  name: string
  provider: string
  tasks: TaskType[]
  inputCost: number
  outputCost: number
  latencyMs: number
  quality: number
  available: boolean
}

export interface RouteRequest {
  prompt: string
  mode?: RouteMode
  task?: TaskType
  maxCostPerMillion?: number
  excludedModels?: string[]
}

export interface RouteDecision {
  model: ModelOption
  reason: string
  estimatedCostPerMillion: number
  candidates: number
}

export const defaultModels: ModelOption[] = [
  { id: 'atlas-pro', name: 'Atlas Pro', provider: 'Northstar', tasks: ['reasoning', 'code', 'general'], inputCost: 3, outputCost: 15, latencyMs: 920, quality: 96, available: true },
  { id: 'swift-small', name: 'Swift Small', provider: 'Northstar', tasks: ['fast', 'general'], inputCost: 0.18, outputCost: 0.72, latencyMs: 240, quality: 78, available: true },
  { id: 'sage-code', name: 'Sage Code', provider: 'Cedar', tasks: ['code', 'reasoning'], inputCost: 1.2, outputCost: 4.8, latencyMs: 610, quality: 91, available: true },
  { id: 'open-general', name: 'Open General', provider: 'Community', tasks: ['general', 'fast'], inputCost: 0.35, outputCost: 1.1, latencyMs: 430, quality: 82, available: true },
]

/** Select a model using local metadata only. Connect real provider adapters on your server. */
export function routeRequest(request: RouteRequest, models: ModelOption[] = defaultModels): RouteDecision {
  const mode = request.mode ?? 'balanced'
  const task = request.task ?? inferTask(request.prompt)
  const cap = request.maxCostPerMillion ?? Number.POSITIVE_INFINITY
  const excluded = new Set(request.excludedModels ?? [])
  const candidates = models.filter((model) =>
    model.available && model.tasks.includes(task) && !excluded.has(model.id) && model.inputCost <= cap,
  )

  if (candidates.length === 0) {
    throw new Error(`No available model can handle ${task} within the current constraints.`)
  }

  const score = (model: ModelOption) => {
    const cost = model.inputCost + model.outputCost
    if (mode === 'quality') return model.quality * 2 - model.latencyMs / 1500 - cost / 30
    if (mode === 'economy') return 100 / (cost + 0.1) + model.quality / 10 - model.latencyMs / 10000
    return model.quality - model.latencyMs / 100 - cost / 2
  }
  const selected = [...candidates].sort((a, b) => score(b) - score(a))[0]
  const reason = mode === 'quality'
    ? `Highest quality fit for ${task} in quality-first mode.`
    : mode === 'economy'
      ? `Lowest-cost fit that still meets the ${task} requirement.`
      : `Best balance of quality, speed, and cost for ${task}.`

  return {
    model: selected,
    reason,
    estimatedCostPerMillion: Number((selected.inputCost + selected.outputCost).toFixed(2)),
    candidates: candidates.length,
  }
}

export function inferTask(prompt: string): TaskType {
  const text = prompt.toLowerCase()
  if (/\b(code|debug|typescript|python|function|compile|refactor)\b/.test(text)) return 'code'
  if (/\b(think|reason|prove|analy[sz]e|compare|step by step|tradeoff)\b/.test(text)) return 'reasoning'
  if (/\b(quick|short|simple|fast|brief)\b/.test(text)) return 'fast'
  return 'general'
}
