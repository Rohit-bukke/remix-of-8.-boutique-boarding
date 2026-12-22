import { useState } from "react";
import type { LucideIcon } from "lucide-react";
import {
  ArrowRight,
  BookOpen,
  Bookmark,
  Check,
  ChevronRight,
  ClipboardCheck,
  Clock3,
  Home,
  Languages,
  Lightbulb,
  Sparkles,
  Target,
  TrendingUp,
} from "lucide-react";
import { isCorrectHindiAnswer } from "@/lib/hindi-learning";

type Section = "home" | "lessons" | "vocabulary" | "practice" | "progress";

const navigation: { id: Section; label: string; icon: LucideIcon }[] = [
  { id: "home", label: "Home", icon: Home },
  { id: "lessons", label: "Lessons", icon: BookOpen },
  { id: "vocabulary", label: "Vocabulary", icon: Languages },
  { id: "practice", label: "Quick practice", icon: ClipboardCheck },
  { id: "progress", label: "My progress", icon: TrendingUp },
];

const lessons = [
  {
    title: "संज्ञा और उसके भेद",
    subtitle: "Nouns and their kinds",
    duration: "10 min",
    lesson: "संज्ञा उन शब्दों को कहते हैं जिनसे किसी व्यक्ति, स्थान, वस्तु या भाव का नाम पता चले।",
    examples: ["रिया", "जयपुर", "किताब", "खुशी"],
    hint: "इन नामों से व्यक्ति, स्थान, वस्तु और भाव — सभी पहचाने जा सकते हैं।",
    color: "bg-hindi-sun",
  },
  {
    title: "सर्वनाम",
    subtitle: "Pronouns",
    duration: "8 min",
    lesson: "संज्ञा के स्थान पर आने वाले शब्द सर्वनाम कहलाते हैं। इससे वाक्य को बार-बार एक ही नाम दोहराने से बचाया जा सकता है।",
    examples: ["मैं", "तुम", "वह", "हम"],
    hint: "‘अनु गाती है। वह खुश है।’ यहाँ ‘वह’ सर्वनाम है।",
    color: "bg-hindi-lilac",
  },
  {
    title: "विशेषण",
    subtitle: "Describing words",
    duration: "9 min",
    lesson: "जो शब्द किसी व्यक्ति, वस्तु या स्थान की विशेषता बताते हैं, वे विशेषण होते हैं।",
    examples: ["मीठा", "नीला", "लंबा", "सुंदर"],
    hint: "‘नीला आकाश’ में ‘नीला’ आकाश की विशेषता बताता है।",
    color: "bg-hindi-mint",
  },
  {
    title: "कहानी पढ़ें",
    subtitle: "Reading for meaning",
    duration: "12 min",
    lesson: "कहानी पढ़ते समय पात्रों, घटनाओं और कहानी से मिलने वाली सीख पर ध्यान दें।",
    examples: ["पात्र", "घटना", "भाव", "सीख"],
    hint: "हर अनुच्छेद के बाद सोचें: यहाँ क्या हुआ और क्यों?",
    color: "bg-hindi-rose",
  },
];

const words = [
  { hindi: "उत्सुक", english: "curious", sentence: "नई कहानी पढ़ने के लिए मीरा उत्सुक थी।" },
  { hindi: "परिश्रम", english: "hard work", sentence: "परिश्रम से कठिन काम भी आसान हो जाता है।" },
  { hindi: "प्रकृति", english: "nature", sentence: "हमें प्रकृति की सुंदरता का ध्यान रखना चाहिए।" },
  { hindi: "साहस", english: "courage", sentence: "सच बोलने के लिए साहस चाहिए।" },
  { hindi: "प्रसन्न", english: "happy", sentence: "खेल के बाद सभी बच्चे प्रसन्न थे।" },
];

const quizChoices = [
  { id: "rahul", label: "राहुल", note: "व्यक्ति का नाम" },
  { id: "bagicha", label: "बगीचे", note: "स्थान का नाम" },
  { id: "khelta", label: "खेलता है", note: "काम बताने वाले शब्द" },
];

const sectionTitles: Record<Section, { title: string; subtitle: string }> = {
  home: { title: "Namaste, learner!", subtitle: "A little Hindi practice goes a long way." },
  lessons: { title: "Your lessons", subtitle: "Short, clear ideas with examples to try." },
  vocabulary: { title: "Word garden", subtitle: "Grow your Hindi one useful word at a time." },
  practice: { title: "Quick practice", subtitle: "Take a moment to show what you know." },
  progress: { title: "My progress", subtitle: "Every small step is worth celebrating." },
};

function SectionButton({
  item,
  active,
  onClick,
  compact = false,
}: {
  item: (typeof navigation)[number];
  active: boolean;
  onClick: () => void;
  compact?: boolean;
}) {
  const Icon = item.icon;
  return (
    <button
      type="button"
      onClick={onClick}
      aria-current={active ? "page" : undefined}
      className={`flex shrink-0 items-center gap-3 rounded-xl text-left text-sm font-semibold transition-colors ${
        compact ? "px-3 py-2.5" : "w-full px-3.5 py-3"
      } ${active ? "bg-secondary text-secondary-foreground" : "text-muted-foreground hover:bg-muted hover:text-foreground"}`}
    >
      <Icon className="h-[18px] w-[18px] shrink-0" aria-hidden="true" />
      <span>{item.label}</span>
    </button>
  );
}

function Dashboard({
  openSection,
  openLesson,
}: {
  openSection: (section: Section) => void;
  openLesson: () => void;
}) {
  return (
    <div className="space-y-7">
      <section className="relative isolate overflow-hidden rounded-[1.8rem] bg-primary px-6 py-7 text-primary-foreground shadow-sm sm:px-9 sm:py-9">
        <div className="pointer-events-none absolute -right-8 -top-20 -z-10 h-64 w-64 rounded-full border-[34px] border-primary-foreground/10" />
        <div className="pointer-events-none absolute right-40 top-12 -z-10 h-3 w-3 rounded-full bg-primary-foreground/55" />
        <div className="pointer-events-none absolute bottom-7 right-[32%] -z-10 h-2 w-2 rounded-full bg-primary-foreground/60" />
        <div className="grid items-center gap-8 md:grid-cols-[1.2fr_0.8fr]">
          <div className="max-w-xl">
            <span className="inline-flex items-center gap-2 rounded-full bg-primary-foreground/15 px-3 py-1.5 text-xs font-bold uppercase tracking-[0.15em]">
              <Sparkles className="h-3.5 w-3.5" /> Today’s mini mission
            </span>
            <h2 className="mt-4 text-3xl font-extrabold leading-tight sm:text-4xl">Discover the magic of Hindi</h2>
            <p className="mt-2 max-w-lg text-sm leading-6 text-primary-foreground/85 sm:text-base">
              Learn one new idea, try it out, and let your confidence grow.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={openLesson}
                className="inline-flex items-center gap-2 rounded-full bg-card px-5 py-3 text-sm font-bold text-foreground shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
              >
                Start today’s lesson <ArrowRight className="h-4 w-4" />
              </button>
              <span className="inline-flex items-center gap-1.5 text-sm font-medium text-primary-foreground/85">
                <Clock3 className="h-4 w-4" /> About 10 minutes
              </span>
            </div>
          </div>
          <div className="relative mx-auto flex w-full max-w-[270px] items-center justify-center py-2 md:justify-end md:pr-5">
            <div className="absolute right-8 top-2 rotate-[-9deg] rounded-2xl bg-hindi-sun px-4 py-2 text-sm font-bold text-foreground shadow-sm">नाम बताने वाले शब्द</div>
            <div className="flex h-40 w-40 rotate-[4deg] flex-col items-center justify-center rounded-[2rem] bg-card text-foreground shadow-xl sm:h-44 sm:w-44">
              <span className="font-hindi text-6xl font-extrabold leading-none text-primary">संज्ञा</span>
              <span className="mt-3 text-xs font-bold uppercase tracking-[0.16em] text-muted-foreground">NOUNS</span>
            </div>
            <div className="absolute bottom-1 left-4 rotate-[8deg] rounded-xl bg-hindi-mint px-3 py-2 text-sm font-bold text-foreground shadow-sm md:left-0">रिया · दिल्ली · किताब</div>
          </div>
        </div>
      </section>

      <div className="grid gap-6 xl:grid-cols-[1.55fr_0.95fr]">
        <section className="space-y-4" aria-labelledby="learning-path-title">
          <div className="flex items-end justify-between gap-3">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.15em] text-primary">Made for Class 6</p>
              <h2 id="learning-path-title" className="mt-1 text-2xl font-extrabold">Choose your learning path</h2>
            </div>
            <button type="button" onClick={() => openSection("lessons")} className="mb-1 inline-flex items-center gap-1 text-sm font-bold text-primary hover:underline">
              All lessons <ChevronRight className="h-4 w-4" />
            </button>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            <button type="button" onClick={() => openSection("lessons")} className="group rounded-2xl border border-border bg-card p-5 text-left transition hover:-translate-y-0.5 hover:shadow-md">
              <span className="mb-4 flex h-11 w-11 items-center justify-center rounded-2xl bg-hindi-sun text-secondary-foreground"><BookOpen className="h-5 w-5" /></span>
              <span className="flex items-center justify-between gap-2"><span className="font-bold">Hindi grammar</span><ArrowRight className="h-4 w-4 text-muted-foreground transition group-hover:translate-x-1 group-hover:text-primary" /></span>
              <span className="mt-1 block text-sm text-muted-foreground">संज्ञा, सर्वनाम, विशेषण</span>
            </button>
            <button type="button" onClick={() => openSection("vocabulary")} className="group rounded-2xl border border-border bg-card p-5 text-left transition hover:-translate-y-0.5 hover:shadow-md">
              <span className="mb-4 flex h-11 w-11 items-center justify-center rounded-2xl bg-hindi-lilac text-foreground"><Languages className="h-5 w-5" /></span>
              <span className="flex items-center justify-between gap-2"><span className="font-bold">Words & meanings</span><ArrowRight className="h-4 w-4 text-muted-foreground transition group-hover:translate-x-1 group-hover:text-primary" /></span>
              <span className="mt-1 block text-sm text-muted-foreground">Useful words in real sentences</span>
            </button>
            <button type="button" onClick={() => openSection("lessons")} className="group rounded-2xl border border-border bg-card p-5 text-left transition hover:-translate-y-0.5 hover:shadow-md">
              <span className="mb-4 flex h-11 w-11 items-center justify-center rounded-2xl bg-hindi-mint text-accent-foreground"><Bookmark className="h-5 w-5" /></span>
              <span className="flex items-center justify-between gap-2"><span className="font-bold">Read & understand</span><ArrowRight className="h-4 w-4 text-muted-foreground transition group-hover:translate-x-1 group-hover:text-primary" /></span>
              <span className="mt-1 block text-sm text-muted-foreground">Short stories and reading clues</span>
            </button>
            <button type="button" onClick={() => openSection("practice")} className="group rounded-2xl border border-border bg-card p-5 text-left transition hover:-translate-y-0.5 hover:shadow-md">
              <span className="mb-4 flex h-11 w-11 items-center justify-center rounded-2xl bg-hindi-rose text-primary"><Target className="h-5 w-5" /></span>
              <span className="flex items-center justify-between gap-2"><span className="font-bold">Quick practice</span><ArrowRight className="h-4 w-4 text-muted-foreground transition group-hover:translate-x-1 group-hover:text-primary" /></span>
              <span className="mt-1 block text-sm text-muted-foreground">Try a question and check your idea</span>
            </button>
          </div>
        </section>

        <aside className="space-y-4">
          <section className="rounded-2xl border border-border bg-card p-5 sm:p-6" aria-labelledby="word-of-day-title">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.15em] text-primary">A word to keep</p>
                <h2 id="word-of-day-title" className="mt-1 text-xl font-extrabold">Word of the day</h2>
              </div>
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-hindi-sun text-secondary-foreground"><Sparkles className="h-5 w-5" /></span>
            </div>
            <p className="mt-5 font-hindi text-4xl font-extrabold text-foreground">जिज्ञासा</p>
            <p className="mt-1 text-sm font-semibold text-muted-foreground">curiosity · a wish to learn more</p>
            <p className="mt-4 rounded-xl bg-muted/70 p-3 font-hindi text-sm leading-6 text-foreground">कहानी के अंत को जानने की जिज्ञासा सबको थी।</p>
            <button type="button" onClick={() => openSection("vocabulary")} className="mt-4 inline-flex items-center gap-1 text-sm font-bold text-primary hover:underline">
              Explore more words <ArrowRight className="h-4 w-4" />
            </button>
          </section>
          <section className="rounded-2xl bg-hindi-lilac p-5 sm:p-6" aria-labelledby="study-tip-title">
            <div className="flex items-center gap-2 text-foreground"><Lightbulb className="h-5 w-5" /><h2 id="study-tip-title" className="font-bold">A little study tip</h2></div>
            <p className="mt-2 text-sm leading-6 text-muted-foreground">Say each new Hindi word aloud, then use it in a sentence of your own.</p>
          </section>
        </aside>
      </div>
    </div>
  );
}

function LessonsPage({
  selectedLesson,
  setSelectedLesson,
  lessonCompleted,
  completedLessonIndices,
  onComplete,
  onPractice,
}: {
  selectedLesson: number;
  setSelectedLesson: (index: number) => void;
  lessonCompleted: boolean;
  completedLessonIndices: number[];
  onComplete: () => void;
  onPractice: () => void;
}) {
  const lesson = lessons[selectedLesson];
  return (
    <div className="grid gap-6 xl:grid-cols-[0.85fr_1.45fr]">
      <section className="rounded-2xl border border-border bg-card p-5 sm:p-6" aria-labelledby="lesson-list-title">
        <p className="text-xs font-bold uppercase tracking-[0.15em] text-primary">Your learning path</p>
        <h2 id="lesson-list-title" className="mb-4 mt-1 text-xl font-extrabold">Pick a lesson</h2>
        <div className="space-y-2">
          {lessons.map((item, index) => (
            <button
              key={item.title}
              type="button"
              onClick={() => setSelectedLesson(index)}
              aria-current={selectedLesson === index ? "step" : undefined}
              className={`flex w-full items-center gap-3 rounded-xl border p-3 text-left transition ${selectedLesson === index ? "border-primary/30 bg-secondary/70" : "border-transparent hover:bg-muted"}`}
            >
              <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${item.color} text-foreground`}>
                {index + 1}
              </span>
              <span className="min-w-0 flex-1">
                <span className="block truncate text-sm font-bold">{item.title}</span>
                <span className="mt-0.5 block text-xs text-muted-foreground">{item.subtitle}</span>
              </span>
              {completedLessonIndices.includes(index) ? <Check className="h-4 w-4 text-accent-foreground" /> : <ChevronRight className="h-4 w-4 text-muted-foreground" />}
            </button>
          ))}
        </div>
      </section>

      <article className="overflow-hidden rounded-2xl border border-border bg-card">
        <div className="bg-hindi-sun px-6 py-6 sm:px-8">
          <div className="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-[0.12em] text-secondary-foreground">
            <span>Lesson {String(selectedLesson + 1).padStart(2, "0")}</span><span aria-hidden="true">·</span><span>{lesson.subtitle}</span>
          </div>
          <h2 className="mt-3 font-hindi text-3xl font-extrabold text-foreground sm:text-4xl">{lesson.title}</h2>
          <p className="mt-2 inline-flex items-center gap-1.5 text-sm font-semibold text-muted-foreground"><Clock3 className="h-4 w-4" /> {lesson.duration} · Class 6</p>
        </div>
        <div className="p-6 sm:p-8">
          <p className="font-hindi text-lg leading-8 text-foreground">{lesson.lesson}</p>
          <div className="mt-6 rounded-2xl border border-border bg-background p-5">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-primary">Look at these examples</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {lesson.examples.map((example) => <span key={example} className="rounded-full bg-card px-4 py-2 font-hindi text-lg font-bold shadow-sm">{example}</span>)}
            </div>
            <p className="mt-4 font-hindi text-sm leading-6 text-muted-foreground">{lesson.hint}</p>
          </div>
          <div className="mt-6 flex flex-wrap gap-3">
            <button type="button" onClick={onComplete} className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-bold text-primary-foreground transition hover:opacity-90">
              {lessonCompleted ? <><Check className="h-4 w-4" /> Learned for this session</> : <>Mark as learned <Check className="h-4 w-4" /></>}
            </button>
            <button type="button" onClick={onPractice} className="inline-flex items-center gap-2 rounded-full border border-border px-5 py-3 text-sm font-bold transition hover:bg-muted">Try a question <ArrowRight className="h-4 w-4" /></button>
          </div>
        </div>
      </article>
    </div>
  );
}

function VocabularyPage({
  wordIndex,
  showMeaning,
  setShowMeaning,
  nextWord,
}: {
  wordIndex: number;
  showMeaning: boolean;
  setShowMeaning: (visible: boolean) => void;
  nextWord: () => void;
}) {
  const word = words[wordIndex];
  return (
    <div className="mx-auto grid max-w-5xl gap-6 lg:grid-cols-[1.25fr_0.75fr]">
      <section className="overflow-hidden rounded-[1.8rem] border border-border bg-card shadow-sm">
        <div className="flex items-center justify-between gap-4 border-b border-border px-6 py-5 sm:px-8">
          <div><p className="text-xs font-bold uppercase tracking-[0.15em] text-primary">Vocabulary card</p><h2 className="mt-1 font-bold">Word {wordIndex + 1} of {words.length}</h2></div>
          <Languages className="h-6 w-6 text-primary" />
        </div>
        <div className="px-6 py-10 text-center sm:px-8 sm:py-14">
          <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-hindi-lilac text-foreground"><Bookmark className="h-5 w-5" /></span>
          <p className="mt-5 font-hindi text-5xl font-extrabold sm:text-6xl">{word.hindi}</p>
          <p className="mt-4 text-xs font-bold uppercase tracking-[0.16em] text-muted-foreground">What does this word mean?</p>
          {showMeaning ? (
            <div className="mx-auto mt-5 max-w-md rounded-2xl bg-hindi-mint p-5" role="status">
              <p className="text-xl font-extrabold text-accent-foreground">{word.english}</p>
              <p className="mt-2 font-hindi text-sm leading-6 text-foreground">{word.sentence}</p>
            </div>
          ) : <div className="mx-auto mt-5 flex min-h-20 max-w-md items-center justify-center rounded-2xl border border-dashed border-border bg-background text-2xl font-bold tracking-[0.35em] text-muted-foreground">? ? ?</div>}
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <button type="button" onClick={() => setShowMeaning(!showMeaning)} className="rounded-full bg-primary px-5 py-3 text-sm font-bold text-primary-foreground transition hover:opacity-90">{showMeaning ? "Hide meaning" : "Show meaning"}</button>
            <button type="button" onClick={nextWord} className="inline-flex items-center gap-2 rounded-full border border-border px-5 py-3 text-sm font-bold transition hover:bg-muted">Next word <ArrowRight className="h-4 w-4" /></button>
          </div>
        </div>
      </section>
      <aside className="space-y-4">
        <div className="rounded-2xl bg-hindi-sun p-6"><Sparkles className="h-5 w-5 text-secondary-foreground" /><h2 className="mt-3 text-xl font-extrabold">Try it your way</h2><p className="mt-2 text-sm leading-6 text-muted-foreground">Read the Hindi word, guess its meaning, then reveal the answer. Say it aloud and make a sentence of your own.</p></div>
        <div className="rounded-2xl border border-border bg-card p-6"><p className="text-sm font-bold">Learning hint</p><p className="mt-2 text-sm leading-6 text-muted-foreground">Hindi words often make more sense when you see how they are used in a sentence.</p></div>
      </aside>
    </div>
  );
}

function PracticePage({
  answer,
  setAnswer,
  checked,
  onCheck,
  onReset,
}: {
  answer: string | null;
  setAnswer: (answer: string) => void;
  checked: boolean;
  onCheck: () => void;
  onReset: () => void;
}) {
  const correct = answer ? isCorrectHindiAnswer(answer) : false;
  return (
    <div className="mx-auto max-w-3xl overflow-hidden rounded-[1.8rem] border border-border bg-card shadow-sm">
      <div className="bg-hindi-lilac px-6 py-7 sm:px-9">
        <span className="inline-flex items-center gap-2 rounded-full bg-card px-3 py-1.5 text-xs font-bold uppercase tracking-[0.14em] text-foreground"><Target className="h-3.5 w-3.5" /> Question 1 · Nouns</span>
        <h2 className="mt-5 font-hindi text-2xl font-extrabold leading-relaxed sm:text-3xl">‘राहुल बगीचे में खेलता है।’ इस वाक्य में व्यक्ति का नाम कौन-सा है?</h2>
        <p className="mt-2 text-sm text-muted-foreground">Choose one answer, then check your thinking.</p>
      </div>
      <div className="space-y-3 p-6 sm:p-9">
        {quizChoices.map((choice, index) => {
          const selected = answer === choice.id;
          const isCorrect = checked && choice.id === "rahul";
          const isIncorrectSelected = checked && selected && !correct;
          return (
            <button
              key={choice.id}
              type="button"
              onClick={() => !checked && setAnswer(choice.id)}
              aria-pressed={selected}
              className={`flex w-full items-center gap-4 rounded-2xl border p-4 text-left transition sm:p-5 ${
                isCorrect ? "border-accent-foreground/30 bg-hindi-mint" : isIncorrectSelected ? "border-primary/30 bg-hindi-rose" : selected ? "border-primary/40 bg-secondary/60" : "border-border hover:bg-muted"
              }`}
            >
              <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-sm font-extrabold ${selected ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"}`}>{String.fromCharCode(65 + index)}</span>
              <span className="min-w-0 flex-1"><span className="block font-hindi text-lg font-bold">{choice.label}</span><span className="mt-0.5 block text-xs text-muted-foreground">{choice.note}</span></span>
              {isCorrect && <Check className="h-5 w-5 text-accent-foreground" />}
            </button>
          );
        })}
        {checked && (
          <div className={`rounded-2xl p-4 text-sm leading-6 ${correct ? "bg-hindi-mint text-accent-foreground" : "bg-hindi-rose text-foreground"}`} role="status">
            <p className="font-bold">{correct ? "शाबाश! That’s right." : "Good try — look at the clue."}</p>
            <p className="mt-1">{correct ? "‘राहुल’ names a person, so it is a संज्ञा (noun)." : "Find the word that names a person. ‘बगीचे’ is a place, and ‘खेलता है’ tells an action."}</p>
          </div>
        )}
        <div className="flex flex-wrap gap-3 pt-2">
          {!checked ? (
            <button type="button" onClick={onCheck} disabled={!answer} className="rounded-full bg-primary px-6 py-3 text-sm font-bold text-primary-foreground transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-45">Check answer</button>
          ) : (
            <button type="button" onClick={onReset} className="inline-flex items-center gap-2 rounded-full border border-border px-5 py-3 text-sm font-bold transition hover:bg-muted"><TrendingUp className="h-4 w-4" /> Try again</button>
          )}
        </div>
      </div>
    </div>
  );
}

function ProgressPage({ completedLessonCount, quizCompleted, openPractice }: { completedLessonCount: number; quizCompleted: boolean; openPractice: () => void }) {
  const completed = completedLessonCount + Number(quizCompleted);
  const total = lessons.length + 1;
  const percent = (completed / total) * 100;
  return (
    <div className="mx-auto grid max-w-5xl gap-6 lg:grid-cols-[1.2fr_0.8fr]">
      <section className="rounded-[1.8rem] border border-border bg-card p-6 sm:p-8">
        <div className="flex items-start justify-between gap-4">
          <div><p className="text-xs font-bold uppercase tracking-[0.15em] text-primary">This visit</p><h2 className="mt-1 text-2xl font-extrabold">You’re building a Hindi habit</h2></div>
          <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-hindi-sun text-secondary-foreground"><TrendingUp className="h-5 w-5" /></span>
        </div>
        <div className="mt-7 flex items-end justify-between gap-3"><p className="font-bold">Session activities</p><p className="text-sm font-semibold text-muted-foreground">{completed} of {total} complete</p></div>
        <div className="mt-3 h-3 overflow-hidden rounded-full bg-muted"><div className="h-full rounded-full bg-primary transition-all duration-500" style={{ width: `${percent}%` }} /></div>
        <div className="mt-6 grid gap-3 sm:grid-cols-2">
          <div className="rounded-2xl bg-hindi-sun p-5"><BookOpen className="h-5 w-5 text-secondary-foreground" /><p className="mt-4 text-2xl font-extrabold">{completedLessonCount} / {lessons.length}</p><p className="mt-1 text-sm font-semibold text-muted-foreground">Lessons finished</p></div>
          <div className="rounded-2xl bg-hindi-mint p-5"><ClipboardCheck className="h-5 w-5 text-accent-foreground" /><p className="mt-4 text-2xl font-extrabold">{quizCompleted ? "1 / 1" : "0 / 1"}</p><p className="mt-1 text-sm font-semibold text-muted-foreground">Practice answered</p></div>
        </div>
        <p className="mt-5 text-xs leading-5 text-muted-foreground">This sample keeps progress for the current visit only.</p>
      </section>
      <aside className="rounded-[1.8rem] bg-hindi-lilac p-6 sm:p-8">
        <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-card text-foreground"><Sparkles className="h-5 w-5" /></span>
        <h2 className="mt-5 text-2xl font-extrabold">Ready for one more?</h2>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">A quick practice question is a lovely way to finish your learning session.</p>
        <button type="button" onClick={openPractice} className="mt-5 inline-flex items-center gap-2 rounded-full bg-foreground px-5 py-3 text-sm font-bold text-background transition hover:opacity-90">Go to practice <ArrowRight className="h-4 w-4" /></button>
      </aside>
    </div>
  );
}

export default function HindiLearningHome() {
  const [section, setSection] = useState<Section>("home");
  const [selectedLesson, setSelectedLesson] = useState(0);
  const [completedLessonIndices, setCompletedLessonIndices] = useState<number[]>([]);
  const [wordIndex, setWordIndex] = useState(0);
  const [showMeaning, setShowMeaning] = useState(false);
  const [answer, setAnswer] = useState<string | null>(null);
  const [quizChecked, setQuizChecked] = useState(false);
  const [quizCompleted, setQuizCompleted] = useState(false);

  const openLesson = () => {
    setSelectedLesson(0);
    setSection("lessons");
  };

  const checkAnswer = () => {
    if (!answer) return;
    setQuizChecked(true);
    if (isCorrectHindiAnswer(answer)) setQuizCompleted(true);
  };

  const resetQuiz = () => {
    setAnswer(null);
    setQuizChecked(false);
  };

  const nextWord = () => {
    setWordIndex((current) => (current + 1) % words.length);
    setShowMeaning(false);
  };

  const currentTitle = sectionTitles[section];

  return (
    <div className="min-h-screen bg-background text-foreground">
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-[252px] flex-col border-r border-border bg-card px-5 py-6 md:flex">
        <div className="px-2">
          <p className="text-xl font-extrabold tracking-tight">Hindi Steps</p>
          <p className="mt-1 text-xs font-semibold text-muted-foreground">A happy place to learn Hindi</p>
        </div>
        <div className="mx-2 mt-7 rounded-2xl bg-hindi-sun px-4 py-3">
          <p className="text-[11px] font-extrabold uppercase tracking-[0.15em] text-secondary-foreground">Your classroom</p>
          <p className="mt-1 font-bold">Class 6 · Hindi</p>
        </div>
        <p className="mb-2 mt-8 px-3 text-[11px] font-extrabold uppercase tracking-[0.16em] text-muted-foreground">Learn</p>
        <nav className="space-y-1" aria-label="Main learning navigation">
          {navigation.map((item) => <SectionButton key={item.id} item={item} active={section === item.id} onClick={() => setSection(item.id)} />)}
        </nav>
        <div className="mt-auto rounded-2xl bg-hindi-lilac p-4">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-card text-foreground"><Sparkles className="h-4 w-4" /></span>
          <p className="mt-3 text-sm font-bold">Little steps, big progress</p>
          <p className="mt-1 text-xs leading-5 text-muted-foreground">Keep exploring at your own pace.</p>
        </div>
      </aside>

      <main className="min-h-screen md:pl-[252px]">
        <div className="mx-auto max-w-[1440px] px-4 pb-10 pt-4 sm:px-7 md:px-9 md:pt-8 xl:px-12">
          <div className="mb-5 flex items-center justify-between md:hidden">
            <div><p className="font-extrabold">Hindi Steps</p><p className="text-xs text-muted-foreground">Class 6 · Hindi</p></div>
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-hindi-sun font-hindi font-bold">हि</span>
          </div>
          <nav className="-mx-1 mb-6 flex gap-1 overflow-x-auto pb-2 md:hidden" aria-label="Learning navigation">
            {navigation.map((item) => <SectionButton key={item.id} item={item} active={section === item.id} onClick={() => setSection(item.id)} compact />)}
          </nav>

          <header className="mb-7 flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-primary">Class 6 · Hindi</p>
              <h1 className="mt-1 text-2xl font-extrabold tracking-tight sm:text-3xl">{currentTitle.title}</h1>
              <p className="mt-1 text-sm text-muted-foreground">{currentTitle.subtitle}</p>
            </div>
            <div className="hidden items-center gap-3 rounded-full border border-border bg-card py-2 pl-3 pr-4 sm:flex">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-hindi-mint font-hindi font-bold text-accent-foreground">हि</span>
              <div><p className="text-sm font-bold">Hindi learner</p><p className="text-xs text-muted-foreground">Class 6</p></div>
            </div>
          </header>

          {section === "home" && <Dashboard openSection={setSection} openLesson={openLesson} />}
          {section === "lessons" && (
            <LessonsPage
              selectedLesson={selectedLesson}
              setSelectedLesson={setSelectedLesson}
              lessonCompleted={completedLessonIndices.includes(selectedLesson)}
              completedLessonIndices={completedLessonIndices}
              onComplete={() => setCompletedLessonIndices((current) => current.includes(selectedLesson) ? current : [...current, selectedLesson])}
              onPractice={() => setSection("practice")}
            />
          )}
          {section === "vocabulary" && <VocabularyPage wordIndex={wordIndex} showMeaning={showMeaning} setShowMeaning={setShowMeaning} nextWord={nextWord} />}
          {section === "practice" && <PracticePage answer={answer} setAnswer={setAnswer} checked={quizChecked} onCheck={checkAnswer} onReset={resetQuiz} />}
          {section === "progress" && <ProgressPage completedLessonCount={completedLessonIndices.length} quizCompleted={quizCompleted} openPractice={() => setSection("practice")} />}

          <footer className="mt-9 flex flex-wrap items-center justify-between gap-2 border-t border-border pt-5 text-xs text-muted-foreground">
            <span>Learn at your pace. You’ve got this!</span>
            <span className="font-hindi">सीखते रहो, बढ़ते रहो।</span>
          </footer>
        </div>
      </main>
    </div>
  );
}