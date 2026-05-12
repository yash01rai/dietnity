import type { TraitScores } from './scoring'

export interface QuizOption {
  id: string
  label: string
  traitWeights: TraitScores
}

export interface Question {
  id: string
  prompt: string
  options: QuizOption[]
}

/** The complete set of 15 quiz questions with their trait-weighted options. */
export const questions: Question[] = [
  {
    id: 'q1',
    prompt: 'When does your first one happen?',
    options: [
      { id: 'q1-a', label: "Before I've spoken to a single human", traitWeights: { intensity: 3, ritual: 1, chaos: 2, purism: 0, social: 0 } },
      { id: 'q1-b', label: 'With breakfast, as god intended', traitWeights: { intensity: 1, ritual: 3, chaos: 0, purism: 2, social: 1 } },
      { id: 'q1-c', label: "3pm sharp. That's the rule.", traitWeights: { intensity: 2, ritual: 3, chaos: 0, purism: 2, social: 0 } },
      { id: 'q1-d', label: 'Whenever I remember it exists, which is always', traitWeights: { intensity: 2, ritual: 0, chaos: 3, purism: 0, social: 0 } },
      { id: 'q1-e', label: "Only when someone offers — I don't seek it out", traitWeights: { intensity: 0, ritual: 0, chaos: 0, purism: 0, social: 3 } },
    ],
  },
  {
    id: 'q2',
    prompt: 'Not all Diet Cokes are created equal. Your official ranking of vessels?',
    options: [
      { id: 'q2-a', label: "Fountain only. Specifically from a place I won't name publicly", traitWeights: { intensity: 1, ritual: 3, chaos: 0, purism: 3, social: 0 } },
      { id: 'q2-b', label: 'Can. Cold. Never touched glass.', traitWeights: { intensity: 2, ritual: 2, chaos: 0, purism: 3, social: 0 } },
      { id: 'q2-c', label: 'Tall glass with exactly 4 ice cubes', traitWeights: { intensity: 1, ritual: 3, chaos: 0, purism: 3, social: 1 } },
      { id: 'q2-d', label: "Whatever's available. Warm 20oz bottle? Fine.", traitWeights: { intensity: 3, ritual: 0, chaos: 3, purism: 0, social: 0 } },
      { id: 'q2-e', label: "Whoever's buying, whatever they hand me", traitWeights: { intensity: 0, ritual: 0, chaos: 1, purism: 0, social: 3 } },
    ],
  },
  {
    id: 'q3',
    prompt: 'Describe your relationship with ice.',
    options: [
      { id: 'q3-a', label: "Crushed. A lot of it. We're making slush here.", traitWeights: { intensity: 2, ritual: 2, chaos: 1, purism: 2, social: 0 } },
      { id: 'q3-b', label: 'No ice. Ice dilutes. Ice is the enemy.', traitWeights: { intensity: 1, ritual: 1, chaos: 0, purism: 3, social: 0 } },
      { id: 'q3-c', label: "A few cubes. I'm not a monster.", traitWeights: { intensity: 1, ritual: 1, chaos: 0, purism: 1, social: 1 } },
      { id: 'q3-d', label: "Ice? I drink it before it gets the chance.", traitWeights: { intensity: 3, ritual: 0, chaos: 3, purism: 0, social: 0 } },
      { id: 'q3-e', label: "Whatever the restaurant does. I don't fight about it.", traitWeights: { intensity: 0, ritual: 0, chaos: 0, purism: 0, social: 3 } },
    ],
  },
  {
    id: 'q4',
    prompt: "The server says 'Is Pepsi okay?' You:",
    options: [
      { id: 'q4-a', label: 'Ask to see the manager. Not as a bit.', traitWeights: { intensity: 2, ritual: 1, chaos: 0, purism: 3, social: 0 } },
      { id: 'q4-b', label: 'Leave. This meal is canceled.', traitWeights: { intensity: 3, ritual: 2, chaos: 1, purism: 3, social: 0 } },
      { id: 'q4-c', label: 'Get water. Sit in silence. Think about my choices.', traitWeights: { intensity: 2, ritual: 1, chaos: 0, purism: 2, social: 0 } },
      { id: 'q4-d', label: "Diet Pepsi is fine, I just prefer DC. People are dramatic.", traitWeights: { intensity: 0, ritual: 0, chaos: 1, purism: 0, social: 2 } },
      { id: 'q4-e', label: 'Sprite Zero and I pretend this never happened', traitWeights: { intensity: 1, ritual: 0, chaos: 2, purism: 0, social: 1 } },
    ],
  },
  {
    id: 'q5',
    prompt: 'They are not the same. Go.',
    options: [
      { id: 'q5-a', label: "DC has a sharpness that Coke Zero will never achieve. It's science.", traitWeights: { intensity: 2, ritual: 1, chaos: 0, purism: 3, social: 0 } },
      { id: 'q5-b', label: "I've had both and neither is what it was in 2009.", traitWeights: { intensity: 2, ritual: 2, chaos: 0, purism: 2, social: 0 } },
      { id: 'q5-c', label: "Coke Zero at the movies only. Don't make this weird.", traitWeights: { intensity: 1, ritual: 2, chaos: 1, purism: 2, social: 1 } },
      { id: 'q5-d', label: "I drink whatever's in the fridge tbh", traitWeights: { intensity: 1, ritual: 0, chaos: 3, purism: 0, social: 0 } },
      { id: 'q5-e', label: "I'm not ready to be this specific about a beverage publicly", traitWeights: { intensity: 0, ritual: 0, chaos: 0, purism: 1, social: 2 } },
    ],
  },
  {
    id: 'q6',
    prompt: "You're eating. The DC is:",
    options: [
      { id: 'q6-a', label: 'A palate cleanser between bites. Very intentional.', traitWeights: { intensity: 1, ritual: 3, chaos: 0, purism: 2, social: 0 } },
      { id: 'q6-b', label: "Continuous. I don't stop.", traitWeights: { intensity: 3, ritual: 0, chaos: 2, purism: 0, social: 0 } },
      { id: 'q6-c', label: 'Only with specific foods. Burgers, obviously. Pizza if I must.', traitWeights: { intensity: 1, ritual: 3, chaos: 0, purism: 3, social: 1 } },
      { id: 'q6-d', label: 'The meal. The DC is the meal.', traitWeights: { intensity: 3, ritual: 1, chaos: 3, purism: 0, social: 0 } },
      { id: 'q6-e', label: "Shared with whoever I'm eating with — it's communal", traitWeights: { intensity: 0, ritual: 1, chaos: 0, purism: 0, social: 3 } },
    ],
  },
  {
    id: 'q7',
    prompt: "What's your exit condition?",
    options: [
      { id: 'q7-a', label: 'Nothing. I will be buried with one.', traitWeights: { intensity: 3, ritual: 2, chaos: 2, purism: 2, social: 0 } },
      { id: 'q7-b', label: 'A doctor with a very specific piece of news', traitWeights: { intensity: 2, ritual: 0, chaos: 0, purism: 0, social: 0 } },
      { id: 'q7-c', label: 'Another formula change. I barely survived the last one.', traitWeights: { intensity: 2, ritual: 2, chaos: 0, purism: 3, social: 0 } },
      { id: 'q7-d', label: "If they change the can design. Aesthetics matter.", traitWeights: { intensity: 1, ritual: 1, chaos: 1, purism: 2, social: 2 } },
      { id: 'q7-e', label: "If my friend group stops. It's a vibe thing.", traitWeights: { intensity: 0, ritual: 0, chaos: 1, purism: 0, social: 3 } },
    ],
  },
  {
    id: 'q8',
    prompt: 'They reach for the straw. You:',
    options: [
      { id: 'q8-a', label: 'Physically recoil. No.', traitWeights: { intensity: 2, ritual: 2, chaos: 0, purism: 3, social: 0 } },
      { id: 'q8-b', label: "Sure, but you get one sip. Count to three.", traitWeights: { intensity: 2, ritual: 1, chaos: 0, purism: 1, social: 1 } },
      { id: 'q8-c', label: "Of course. Also you should get your own, I'll wait.", traitWeights: { intensity: 1, ritual: 0, chaos: 0, purism: 0, social: 3 } },
      { id: 'q8-d', label: 'Hand it over, order another immediately', traitWeights: { intensity: 3, ritual: 0, chaos: 2, purism: 0, social: 1 } },
      { id: 'q8-e', label: "Depends entirely on who's asking", traitWeights: { intensity: 1, ritual: 0, chaos: 1, purism: 0, social: 2 } },
    ],
  },
  {
    id: 'q9',
    prompt: 'Objectively rank these three vessels from a quality standpoint.',
    options: [
      { id: 'q9-a', label: "McDonald's then gas station then can. This is not controversial.", traitWeights: { intensity: 1, ritual: 2, chaos: 0, purism: 3, social: 1 } },
      { id: 'q9-b', label: 'Gas station, and specifically the QT on [road I won\'t share].', traitWeights: { intensity: 1, ritual: 3, chaos: 0, purism: 3, social: 0 } },
      { id: 'q9-c', label: 'Can at home with my own ice setup. I control variables.', traitWeights: { intensity: 2, ritual: 3, chaos: 0, purism: 3, social: 0 } },
      { id: 'q9-d', label: 'Whichever one is within reach right now', traitWeights: { intensity: 3, ritual: 0, chaos: 3, purism: 0, social: 0 } },
      { id: 'q9-e', label: "McDonald's because it's where the people are", traitWeights: { intensity: 0, ritual: 1, chaos: 1, purism: 0, social: 3 } },
    ],
  },
  {
    id: 'q10',
    prompt: "Someone points out you've had three Diet Cokes today.",
    options: [
      { id: 'q10-a', label: 'Correct. And I have one more planned.', traitWeights: { intensity: 3, ritual: 2, chaos: 1, purism: 0, social: 0 } },
      { id: 'q10-b', label: 'Nod. Open the fourth.', traitWeights: { intensity: 3, ritual: 0, chaos: 3, purism: 0, social: 0 } },
      { id: 'q10-c', label: 'Get slightly defensive and then change the subject', traitWeights: { intensity: 2, ritual: 0, chaos: 0, purism: 0, social: 1 } },
      { id: 'q10-d', label: 'Feel shame briefly, have a fourth, feel nothing', traitWeights: { intensity: 2, ritual: 0, chaos: 2, purism: 0, social: 0 } },
      { id: 'q10-e', label: 'Laugh it off, explain the therapeutic value', traitWeights: { intensity: 1, ritual: 0, chaos: 1, purism: 0, social: 3 } },
    ],
  },
  {
    id: 'q11',
    prompt: 'You open it and the fizz is mostly gone. You:',
    options: [
      { id: 'q11-a', label: 'Pour it out. Start fresh. This is not negotiable.', traitWeights: { intensity: 1, ritual: 1, chaos: 0, purism: 3, social: 0 } },
      { id: 'q11-b', label: 'Drink it anyway. Desperation is a seasoning.', traitWeights: { intensity: 3, ritual: 0, chaos: 3, purism: 0, social: 0 } },
      { id: 'q11-c', label: 'Mourn silently. Drink it. Hold the feeling.', traitWeights: { intensity: 2, ritual: 1, chaos: 0, purism: 2, social: 0 } },
      { id: 'q11-d', label: 'Taste-test first. Give it a fair trial.', traitWeights: { intensity: 1, ritual: 2, chaos: 0, purism: 2, social: 0 } },
      { id: 'q11-e', label: 'Offer it to someone else. See if they notice.', traitWeights: { intensity: 0, ritual: 0, chaos: 2, purism: 0, social: 2 } },
    ],
  },
  {
    id: 'q12',
    prompt: 'Someone offers to put a lime wedge in your Diet Coke.',
    options: [
      { id: 'q12-a', label: 'Yes. Non-negotiable. It is incomplete without it.', traitWeights: { intensity: 1, ritual: 3, chaos: 0, purism: 3, social: 0 } },
      { id: 'q12-b', label: "Absolutely not. This isn't a cocktail.", traitWeights: { intensity: 1, ritual: 2, chaos: 0, purism: 3, social: 0 } },
      { id: 'q12-c', label: 'Lime? I want three limes and a glass of ice.', traitWeights: { intensity: 1, ritual: 2, chaos: 1, purism: 2, social: 1 } },
      { id: 'q12-d', label: 'Sure, whatever you think', traitWeights: { intensity: 0, ritual: 0, chaos: 1, purism: 0, social: 3 } },
      { id: 'q12-e', label: 'Only at a bar. Context matters.', traitWeights: { intensity: 1, ritual: 2, chaos: 1, purism: 2, social: 2 } },
    ],
  },
  {
    id: 'q13',
    prompt: 'Describe your evening relationship.',
    options: [
      { id: 'q13-a', label: "I've already had one and I'm looking at another", traitWeights: { intensity: 3, ritual: 1, chaos: 2, purism: 0, social: 0 } },
      { id: 'q13-b', label: "This is actually my time. Just me and a cold can.", traitWeights: { intensity: 2, ritual: 3, chaos: 0, purism: 2, social: 0 } },
      { id: 'q13-c', label: "I don't do it after 6. Sleep is also a value.", traitWeights: { intensity: 0, ritual: 3, chaos: 0, purism: 1, social: 0 } },
      { id: 'q13-d', label: "I don't track it. It's there or it isn't.", traitWeights: { intensity: 2, ritual: 0, chaos: 3, purism: 0, social: 0 } },
      { id: 'q13-e', label: "Only if we're staying up. Makes it more of an event.", traitWeights: { intensity: 1, ritual: 1, chaos: 1, purism: 0, social: 3 } },
    ],
  },
  {
    id: 'q14',
    prompt: "You're at the store. Diet Coke section. You grab:",
    options: [
      { id: 'q14-a', label: 'One. I like it fresh.', traitWeights: { intensity: 0, ritual: 2, chaos: 0, purism: 3, social: 0 } },
      { id: 'q14-b', label: 'A 12-pack. Normal amount.', traitWeights: { intensity: 1, ritual: 1, chaos: 0, purism: 1, social: 1 } },
      { id: 'q14-c', label: 'Two 12-packs, because running out is an emergency', traitWeights: { intensity: 3, ritual: 2, chaos: 1, purism: 0, social: 0 } },
      { id: 'q14-d', label: "However many they have. I'm in a mood.", traitWeights: { intensity: 3, ritual: 0, chaos: 3, purism: 0, social: 0 } },
      { id: 'q14-e', label: 'A few cans for the weekend — for everyone', traitWeights: { intensity: 0, ritual: 1, chaos: 0, purism: 0, social: 3 } },
    ],
  },
  {
    id: 'q15',
    prompt: 'Be honest.',
    options: [
      { id: 'q15-a', label: 'Spiritual', traitWeights: { intensity: 2, ritual: 3, chaos: 0, purism: 2, social: 0 } },
      { id: 'q15-b', label: 'Medical', traitWeights: { intensity: 3, ritual: 1, chaos: 1, purism: 0, social: 0 } },
      { id: 'q15-c', label: 'Ceremonial', traitWeights: { intensity: 1, ritual: 3, chaos: 0, purism: 3, social: 1 } },
      { id: 'q15-d', label: 'Chaotic', traitWeights: { intensity: 2, ritual: 0, chaos: 3, purism: 0, social: 0 } },
      { id: 'q15-e', label: 'Social', traitWeights: { intensity: 0, ritual: 1, chaos: 1, purism: 0, social: 3 } },
    ],
  },
]
