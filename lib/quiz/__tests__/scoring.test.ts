import { describe, it, expect } from 'vitest'
import { scoreAnswers, matchArchetype, type Answer, type TraitScores } from '../scoring'
import { archetypes } from '../archetypes'

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

function makeAnswer(traitWeights: TraitScores): Answer {
  return { questionId: 'q1', optionId: 'q1-a', traitWeights }
}

// ---------------------------------------------------------------------------
// scoreAnswers
// ---------------------------------------------------------------------------

describe('scoreAnswers', () => {
  it('returns all-zero scores for an empty array', () => {
    const result = scoreAnswers([])
    expect(result).toEqual({ intensity: 0, ritual: 0, chaos: 0, purism: 0, social: 0 })
  })

  it('sums a single answer correctly', () => {
    const answer = makeAnswer({ intensity: 3, ritual: 1, chaos: 2, purism: 0, social: 0 })
    const result = scoreAnswers([answer])
    expect(result).toEqual({ intensity: 3, ritual: 1, chaos: 2, purism: 0, social: 0 })
  })

  it('sums multiple answers across all traits', () => {
    const answers: Answer[] = [
      makeAnswer({ intensity: 2, ritual: 1, chaos: 0, purism: 3, social: 0 }),
      makeAnswer({ intensity: 1, ritual: 2, chaos: 1, purism: 0, social: 2 }),
      makeAnswer({ intensity: 0, ritual: 0, chaos: 3, purism: 1, social: 1 }),
    ]
    const result = scoreAnswers(answers)
    expect(result).toEqual({ intensity: 3, ritual: 3, chaos: 4, purism: 4, social: 3 })
  })
})

// ---------------------------------------------------------------------------
// matchArchetype
// ---------------------------------------------------------------------------

describe('matchArchetype', () => {
  it('returns the exact archetype when scores match its traitProfile exactly', () => {
    for (const archetype of archetypes) {
      const result = matchArchetype(archetype.traitProfile)
      expect(result.id).toBe(archetype.id)
    }
  })

  it('returns six-am-crackhead for a max-intensity answer set', () => {
    // Build answers that maximally weight intensity and chaos, minimise ritual/purism/social
    // six-am-crackhead: intensity=10, ritual=4, chaos=6, purism=3, social=1
    // Score a profile very close to that archetype's traitProfile
    const scores: TraitScores = { intensity: 10, ritual: 4, chaos: 6, purism: 3, social: 1 }
    const result = matchArchetype(scores)
    expect(result.id).toBe('six-am-crackhead')
  })

  it('returns warm-bottle-menace for a max-chaos, zero-purism profile', () => {
    // warm-bottle-menace: intensity=8, ritual=1, chaos=10, purism=0, social=2
    const scores: TraitScores = { intensity: 8, ritual: 1, chaos: 10, purism: 0, social: 2 }
    const result = matchArchetype(scores)
    expect(result.id).toBe('warm-bottle-menace')
  })

  it('returns designated-driver-energy for a max-social, low-everything-else profile', () => {
    // designated-driver-energy: intensity=3, ritual=3, chaos=3, purism=2, social=10
    const scores: TraitScores = { intensity: 3, ritual: 3, chaos: 3, purism: 2, social: 10 }
    const result = matchArchetype(scores)
    expect(result.id).toBe('designated-driver-energy')
  })

  it('does not crash and returns a valid archetype when two archetypes are equidistant', () => {
    // Construct scores exactly halfway between two archetypes (gas-station-connoisseur
    // intensity=5/ritual=10/chaos=1/purism=8/social=1 and temperature-princess
    // intensity=6/ritual=10/chaos=0/purism=10/social=2): midpoint = 5.5/10/0.5/9/1.5
    const scores: TraitScores = { intensity: 5.5, ritual: 10, chaos: 0.5, purism: 9, social: 1.5 }
    const result = matchArchetype(scores)
    // Must return a valid archetype — not throw, not return undefined
    expect(result).toBeDefined()
    expect(typeof result.id).toBe('string')
    expect(archetypes.some(a => a.id === result.id)).toBe(true)
  })

  it('is deterministic — same input always returns the same archetype', () => {
    const scores: TraitScores = { intensity: 5, ritual: 7, chaos: 3, purism: 4, social: 2 }
    const first = matchArchetype(scores)
    const second = matchArchetype(scores)
    expect(first.id).toBe(second.id)
  })
})

// ---------------------------------------------------------------------------
// Integration: full answer set → expected archetype
// ---------------------------------------------------------------------------

describe('scoreAnswers + matchArchetype integration', () => {
  it('pure high-intensity, high-chaos answers resolve to six-am-crackhead or warm-bottle-menace', () => {
    // Pick the options from questions that most heavily weight intensity and chaos
    const answers: Answer[] = [
      // q1-a: intensity=3, chaos=2
      makeAnswer({ intensity: 3, ritual: 1, chaos: 2, purism: 0, social: 0 }),
      // q6-b: intensity=3, chaos=2
      makeAnswer({ intensity: 3, ritual: 0, chaos: 2, purism: 0, social: 0 }),
      // q10-b: intensity=3, chaos=3
      makeAnswer({ intensity: 3, ritual: 0, chaos: 3, purism: 0, social: 0 }),
      // q11-b: intensity=3, chaos=3
      makeAnswer({ intensity: 3, ritual: 0, chaos: 3, purism: 0, social: 0 }),
      // q14-d: intensity=3, chaos=3
      makeAnswer({ intensity: 3, ritual: 0, chaos: 3, purism: 0, social: 0 }),
    ]
    const scores = scoreAnswers(answers)
    const result = matchArchetype(scores)
    // Both six-am-crackhead and warm-bottle-menace are valid high-intensity/chaos archetypes
    expect(['six-am-crackhead', 'warm-bottle-menace']).toContain(result.id)
  })

  it('pure social answers resolve to designated-driver-energy', () => {
    const answers: Answer[] = [
      makeAnswer({ intensity: 0, ritual: 0, chaos: 0, purism: 0, social: 3 }),
      makeAnswer({ intensity: 0, ritual: 0, chaos: 0, purism: 0, social: 3 }),
      makeAnswer({ intensity: 0, ritual: 0, chaos: 0, purism: 0, social: 3 }),
      makeAnswer({ intensity: 0, ritual: 0, chaos: 0, purism: 0, social: 3 }),
      makeAnswer({ intensity: 0, ritual: 0, chaos: 0, purism: 0, social: 3 }),
    ]
    const scores = scoreAnswers(answers)
    const result = matchArchetype(scores)
    expect(result.id).toBe('designated-driver-energy')
  })
})
