export type LessonSection = { title: string; content: string };

export type LessonActivity = {
  id: string;
  prompt: string;
  hint: string;
  solution: string;
  options: { value: string; label: string }[];
};

export type LessonContent = {
  title: string;
  sections: LessonSection[];
  reading?: string;
  guided: LessonActivity[];
  reinforcement: LessonActivity[];
  guidance: string;
  closing: string;
};
