export interface QuickAction {
  title: string;
  description: string;
  gradient: string;
  href: string;
}

export const quickActions: QuickAction[] = [
  {
    title: "Narrate a story",
    description: "Bring characters to life with expressive AI narration",
    gradient: "from-cyan-400 to-cyan-50",
    href: "/text-to-speech?text=In a village tucked between mist-covered mountains, there lived an old clockmaker whose clocks never told the right time, but they always told the truth. One rainy evening, a stranger walked in and asked for a clock that could show him his future.",
  },
  {
    title: "Motivational speech",
    description: "Turn inspiring words into a powerful voiceover",
    gradient: "from-orange-400 to-orange-50",
    href: "/text-to-speech?text=Success is not about being the smartest person in the room. It is about showing up every day, learning from failure, and refusing to quit when the journey becomes difficult.",
  },
  {
    title: "Nature documentary",
    description: "Create a calm, cinematic documentary narration",
    gradient: "from-green-400 to-green-50",
    href: "/text-to-speech?text=As dawn breaks across the rainforest, the forest awakens with a chorus of birds. Hidden beneath the canopy, countless creatures begin another day in one of Earth's richest ecosystems.",
  },
  {
    title: "Product advertisement",
    description: "Generate engaging promotional voiceovers",
    gradient: "from-purple-400 to-purple-50",
    href: "/text-to-speech?text=Meet the SmartBottle, the water bottle that reminds you to stay hydrated throughout the day. With temperature tracking and a week-long battery life, it's hydration made effortless.",
  },
  {
    title: "Bedtime story",
    description: "Relax with a soothing bedtime narration",
    gradient: "from-indigo-400 to-indigo-50",
    href: "/text-to-speech?text=Every night, when the stars shimmered above the sleepy town, a tiny fox would climb the tallest hill to wish the moon goodnight. One evening, the moon answered back.",
  },
  {
    title: "Breaking news",
    description: "Hear realistic news-style reporting",
    gradient: "from-red-400 to-red-50",
    href: "/text-to-speech?text=Good evening. Scientists have announced a major breakthrough in renewable energy, unveiling a new battery technology capable of storing clean power for weeks at a time.",
  },
];
