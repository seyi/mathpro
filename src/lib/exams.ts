export type ExamId = "common-entrance" | "command" | "isl";

export interface Subject {
  id: string;
  name: string;
  /** Material Symbols icon name */
  icon: string;
}

export interface ExamType {
  id: ExamId;
  name: string;
  shortName: string;
  description: string;
  /** Whether the question bank is seeded yet. Stubbed exams show a "coming soon" state. */
  available: boolean;
  subjects: Subject[];
}

const COMMON_ENTRANCE_SUBJECTS: Subject[] = [
  { id: "english", name: "English", icon: "menu_book" },
  { id: "mathematics", name: "Mathematics", icon: "calculate" },
  { id: "basic-science", name: "Basic Science", icon: "science" },
  { id: "social-studies", name: "Social Studies", icon: "public" },
  { id: "verbal-reasoning", name: "Verbal Reasoning", icon: "psychology" },
  { id: "quantitative", name: "Quantitative", icon: "analytics" },
];

export const EXAMS: ExamType[] = [
  {
    id: "common-entrance",
    name: "National Common Entrance Examination",
    shortName: "Common Entrance",
    description:
      "The NCEE for admission into Federal Government (Unity) Colleges across Nigeria.",
    available: true,
    subjects: COMMON_ENTRANCE_SUBJECTS,
  },
  {
    id: "command",
    name: "Nigerian Military / Command Schools Entrance",
    shortName: "Command Exams",
    description:
      "Entrance examination into Nigerian Military and Command Secondary Schools.",
    available: false,
    subjects: COMMON_ENTRANCE_SUBJECTS,
  },
  {
    id: "isl",
    name: "International School Lagos Entrance",
    shortName: "ISL Entrance",
    description:
      "Entrance examination into the International School, University of Lagos.",
    available: false,
    subjects: COMMON_ENTRANCE_SUBJECTS,
  },
];

export const DEFAULT_EXAM_ID: ExamId = "common-entrance";

export function getExam(id: ExamId): ExamType {
  return EXAMS.find((e) => e.id === id) ?? EXAMS[0];
}

export function getSubject(examId: ExamId, subjectId: string): Subject | undefined {
  return getExam(examId).subjects.find((s) => s.id === subjectId);
}
