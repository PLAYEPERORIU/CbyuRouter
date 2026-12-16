import { describe, expect, it } from 'vitest'
import { defaultModels, inferTask, routeRequest, type ModelOption } from '../src/lib/router'

describe('inferTask', () => {
  it('recognizes common coding requests', () => {
    expect(inferTask('Debug this TypeScript function')).toBe('code')
  })

  it('recognizes reasoning requests', () => {
    expect(inferTask('Compare the tradeoffs step by step')).toBe('reasoning')
  })

  it('recognizes short response requests', () => {
    expect(inferTask('Give me a quick summary')).toBe('fast')
  })

  it('uses general as the safe default', () => {
    expect(inferTask('Tell me about alpine plants')).toBe('general')
  })
})

describe('routeRequest', () => {
  it('returns a capable model and an explanation', () => {
    const decision = routeRequest({ prompt: 'Write a Python function to sort a list.' })
    expect(decision.model.tasks).toContain('code')
    expect(decision.reason).toContain('code')
    expect(decision.candidates).toBeGreaterThan(0)
  })

  it('respects the excluded model list', () => {
    const decision = routeRequest({ prompt: 'Write code', excludedModels: ['sage-code'] })
    expect(decision.model.id).not.toBe('sage-code')
  })

  it('respects a maximum input cost', () => {
    const decision = routeRequest({ prompt: 'A general question', maxCostPerMillion: 1 })
    expect(decision.model.inputCost).toBeLessThanOrEqual(1)
  })

  it('scores economy mode toward lower estimated cost', () => {
    const decision = routeRequest({ prompt: 'A general question', mode: 'economy' })
    const eligible = defaultModels.filter((model) => model.tasks.includes('general'))
    const minCost = Math.min(...eligible.map((model) => model.inputCost + model.outputCost))
    expect(decision.model.inputCost + decision.model.outputCost).toBe(minCost)
  })

  it('throws a useful error when no model is eligible', () => {
    expect(() => routeRequest({ prompt: 'Write code', excludedModels: ['sage-code', 'atlas-pro'] }))
      .toThrow('No available model can handle code')
  })

  it('ignores unavailable models', () => {
    const unavailable: ModelOption[] = defaultModels.map((model) => ({ ...model, available: false }))
    expect(() => routeRequest({ prompt: 'A general question' }, unavailable)).toThrow('No available model')
  })
})
