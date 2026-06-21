import type { ExamId } from "./exams";

export interface Question {
  id: string;
  subjectId: string;
  prompt: string;
  /** Optional illustrative image URL */
  image?: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

/**
 * Seeded question bank. Common Entrance is fully seeded; other exam types
 * currently reuse this bank as a placeholder until their own banks are added.
 */
const COMMON_ENTRANCE_QUESTIONS: Question[] = [
  // Mathematics
  {
    id: "ce-math-1",
    subjectId: "mathematics",
    prompt: "Calculate the area of a rectangle with length 10cm and width 5cm.",
    options: ["15cm²", "50cm²", "25cm²", "100cm²"],
    correctIndex: 1,
    explanation:
      "To find the area of a rectangle, multiply length by width (10cm × 5cm = 50cm²).",
  },
  {
    id: "ce-math-2",
    subjectId: "mathematics",
    prompt: "What is 3/4 expressed as a decimal?",
    options: ["0.34", "0.75", "0.43", "0.075"],
    correctIndex: 1,
    explanation: "3 ÷ 4 = 0.75.",
  },
  {
    id: "ce-math-3",
    subjectId: "mathematics",
    prompt: "Find the value of x if 2x + 5 = 17.",
    options: ["x = 5", "x = 6", "x = 11", "x = 7"],
    correctIndex: 1,
    explanation: "2x = 17 − 5 = 12, so x = 12 ÷ 2 = 6.",
  },
  {
    id: "ce-math-4",
    subjectId: "mathematics",
    prompt: "A bag of rice costs ₦450. How much do 6 bags cost?",
    options: ["₦2,400", "₦2,700", "₦2,500", "₦3,000"],
    correctIndex: 1,
    explanation: "₦450 × 6 = ₦2,700.",
  },
  {
    id: "ce-math-5",
    subjectId: "mathematics",
    prompt: "What is the next number in the sequence 2, 4, 8, 16, ...?",
    options: ["20", "24", "32", "18"],
    correctIndex: 2,
    explanation: "Each number doubles the one before it, so 16 × 2 = 32.",
  },

  // English
  {
    id: "ce-eng-1",
    subjectId: "english",
    prompt: "Choose the word that is OPPOSITE in meaning to 'ancient'.",
    options: ["Old", "Modern", "Historic", "Aged"],
    correctIndex: 1,
    explanation: "'Ancient' means very old; its opposite (antonym) is 'modern'.",
  },
  {
    id: "ce-eng-2",
    subjectId: "english",
    prompt: "Choose the correct spelling.",
    options: ["Recieve", "Receive", "Receeve", "Receve"],
    correctIndex: 1,
    explanation: "The rule is 'i before e except after c', so it is 'receive'.",
  },
  {
    id: "ce-eng-3",
    subjectId: "english",
    prompt: "Fill the gap: 'She ___ to school every morning.'",
    options: ["go", "goes", "going", "gone"],
    correctIndex: 1,
    explanation:
      "With a singular subject (she) in the present tense we add -s: 'goes'.",
  },
  {
    id: "ce-eng-4",
    subjectId: "english",
    prompt: "What is the plural of 'child'?",
    options: ["Childs", "Childes", "Children", "Childrens"],
    correctIndex: 2,
    explanation: "'Child' has an irregular plural form: 'children'.",
  },

  // Basic Science
  {
    id: "ce-sci-1",
    subjectId: "basic-science",
    prompt: "Which organ pumps blood around the human body?",
    options: ["Lungs", "Brain", "Heart", "Liver"],
    correctIndex: 2,
    explanation: "The heart pumps blood through the body's circulatory system.",
  },
  {
    id: "ce-sci-2",
    subjectId: "basic-science",
    prompt: "What gas do plants take in during photosynthesis?",
    options: ["Oxygen", "Carbon dioxide", "Nitrogen", "Hydrogen"],
    correctIndex: 1,
    explanation:
      "Plants absorb carbon dioxide and release oxygen during photosynthesis.",
  },
  {
    id: "ce-sci-3",
    subjectId: "basic-science",
    prompt: "At what temperature does pure water boil at sea level?",
    options: ["50°C", "100°C", "0°C", "37°C"],
    correctIndex: 1,
    explanation: "Pure water boils at 100°C at standard sea-level pressure.",
  },

  // Social Studies
  {
    id: "ce-soc-1",
    subjectId: "social-studies",
    prompt: "What is the capital city of Nigeria?",
    options: ["Lagos", "Kano", "Abuja", "Ibadan"],
    correctIndex: 2,
    explanation: "Abuja became Nigeria's capital in 1991, replacing Lagos.",
  },
  {
    id: "ce-soc-2",
    subjectId: "social-studies",
    prompt: "How many states make up Nigeria?",
    options: ["30", "36", "24", "40"],
    correctIndex: 1,
    explanation:
      "Nigeria has 36 states plus the Federal Capital Territory (FCT).",
  },
  {
    id: "ce-soc-3",
    subjectId: "social-studies",
    prompt: "Which of these is a civic responsibility of a good citizen?",
    options: [
      "Avoiding taxes",
      "Obeying the law",
      "Damaging public property",
      "Ignoring elections",
    ],
    correctIndex: 1,
    explanation: "Obeying the law is a key civic responsibility of every citizen.",
  },

  // Verbal Reasoning
  {
    id: "ce-vr-1",
    subjectId: "verbal-reasoning",
    prompt: "Find the odd one out.",
    options: ["Rose", "Tulip", "Mango", "Lily"],
    correctIndex: 2,
    explanation: "Rose, tulip and lily are flowers; a mango is a fruit.",
  },
  {
    id: "ce-vr-2",
    subjectId: "verbal-reasoning",
    prompt: "'Cat' is to 'Kitten' as 'Dog' is to ___?",
    options: ["Cub", "Puppy", "Calf", "Foal"],
    correctIndex: 1,
    explanation: "A young dog is called a puppy, just as a young cat is a kitten.",
  },
  {
    id: "ce-vr-3",
    subjectId: "verbal-reasoning",
    prompt: "Complete the analogy: 'Hot' is to 'Cold' as 'Up' is to ___?",
    options: ["High", "Down", "Top", "Over"],
    correctIndex: 1,
    explanation: "'Hot/cold' and 'up/down' are pairs of opposites.",
  },

  // Quantitative Reasoning
  {
    id: "ce-qr-1",
    subjectId: "quantitative",
    prompt: "If 5 + 3 = 16 and 6 + 2 = 16, what does 7 + 1 equal?",
    options: ["8", "16", "14", "7"],
    correctIndex: 1,
    explanation: "Each pair sums to 8, then is multiplied by 2 to give 16.",
  },
  {
    id: "ce-qr-2",
    subjectId: "quantitative",
    prompt: "Half of a number is 12. What is the number?",
    options: ["6", "24", "12", "36"],
    correctIndex: 1,
    explanation: "If half the number is 12, the whole number is 12 × 2 = 24.",
  },
  {
    id: "ce-qr-3",
    subjectId: "quantitative",
    prompt: "A class has 20 boys and 30 girls. What fraction are boys?",
    options: ["2/5", "3/5", "1/2", "2/3"],
    correctIndex: 0,
    explanation: "20 boys out of 50 pupils = 20/50 = 2/5.",
  },
];

export function getQuestions(_examId: ExamId, subjectId?: string): Question[] {
  // All exam types currently share the seeded bank; per-exam banks land later.
  const all = COMMON_ENTRANCE_QUESTIONS;
  if (!subjectId) return all;
  return all.filter((q) => q.subjectId === subjectId);
}
