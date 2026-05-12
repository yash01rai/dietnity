import { archetypes, type Archetype } from './archetypes'

export type TraitKey = 'intensity' | 'ritual' | 'chaos' | 'purism' | 'social'

export type TraitScores = Record<TraitKey, number>

export interface Answer {
  questionId: string
  optionId: string
  traitWeights: TraitScores
}

const TRAIT_KEYS: TraitKey[] = ['intensity', 'ritual', 'chaos', 'purism', 'social']

/**
 * Sum all trait weights across all answers to produce a composite TraitScores object.
 * Returns all-zero scores when given an empty array.
 */
export function scoreAnswers(answers: Answer[]): TraitScores {
  const totals: TraitScores = { intensity: 0, ritual: 0, chaos: 0, purism: 0, social: 0 }
  for (const answer of answers) {
    for (const key of TRAIT_KEYS) {
      totals[key] += answer.traitWeights[key]
    }
  }
  return totals
}

/**
 * Compute the Euclidean distance between two trait score vectors.
 */
function euclideanDistance(a: TraitScores, b: TraitScores): number {
  let sum = 0
  for (const key of TRAIT_KEYS) {
    const diff = a[key] - b[key]
    sum += diff * diff
  }
  return Math.sqrt(sum)
}

/**
 * Find the archetype whose traitProfile is nearest to the given scores in trait-space.
 * Uses Euclidean distance across all five trait dimensions.
 * When two archetypes are equidistant, the first one in the archetypes array is returned.
 */
export function matchArchetype(scores: TraitScores): Archetype {
  let best = archetypes[0]
  let bestDist = euclideanDistance(scores, best.traitProfile)

  for (let i = 1; i < archetypes.length; i++) {
    const dist = euclideanDistance(scores, archetypes[i].traitProfile)
    if (dist < bestDist) {
      best = archetypes[i]
      bestDist = dist
    }
  }

  return best
}
