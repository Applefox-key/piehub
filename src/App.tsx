import ProjectCard from "./components/ProjectCard";
import FloatingShape from "./components/FloatingShape";
import { PiCards } from "react-icons/pi";
import { LuTimer, LuTrendingUp } from "react-icons/lu";

const projects = [
  {
    title: "FlashMinds",
    subtitle: "",
    description: "Memorize anything — vocabulary, facts, concepts. Smart spaced repetition makes it stick.",
    href: "https://flashcards.learnypie.com",
    aboutHref: "https://flashcards.learnypie.com/about",
    icon: <PiCards className="text-2xl text-white" />,
    iconBg: "#7c3aed",
    tag: "Flashcards",
    tagColor: "bg-violet-100 text-violet-700",
    chips: ["Words", "Phrases", "Grammar"],
    chipColor: "bg-violet-100 text-violet-600",
    btnBg: "bg-violet-700 hover:bg-violet-800",
    blobBg: "bg-violet-200 hover:bg-violet-300 ",
    cardBg: "bg-violet-50",
    border: "border-violet-100",
  },
  {
    title: "SayLoop",
    subtitle: "",
    description:
      "Memorize anything in just 90 seconds — total. A few spaced reads spread over days, and it's yours forever.",
    href: "https://phrasely.learnypie.com",
    aboutHref: "https://phrasely.learnypie.com/about",
    icon: <LuTimer className="text-2xl text-white" />,
    iconBg: "#e11d48",
    tag: "90 Seconds",
    tagColor: "bg-rose-100 text-rose-600",
    chips: ["Phrases", "Idioms", "Expressions"],
    chipColor: "bg-rose-100 text-rose-600",
    btnBg: "bg-rose-500 hover:bg-rose-600",
    blobBg: "bg-rose-200",
    cardBg: "bg-rose-50",
    border: "border-rose-100",
  },
  {
    title: "Tracker",
    subtitle: "Progress Tracker",
    description: "Track your learning progress. See how far you've come, one session at a time.",
    href: "https://tracker.learnypie.com",
    aboutHref: "https://tracker.learnypie.com/about",
    icon: <LuTrendingUp className="text-2xl text-white" />,
    iconBg: "#16a34a",
    tag: "Progress",
    tagColor: "bg-green-100 text-green-700",
    chips: ["Stats", "Streaks", "Goals"],
    chipColor: "bg-green-100 text-green-700",
    btnBg: "bg-green-600 hover:bg-green-700",
    blobBg: "bg-green-200",
    cardBg: "bg-green-50",
    border: "border-green-100",
  },
];

export default function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-rose-50 relative overflow-hidden">
      {/* Background blobs */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-32 -left-32 w-96 h-96 bg-violet-200/30 rounded-full blur-3xl" />
        <div className="absolute top-1/3 -right-24 w-80 h-80 bg-rose-200/30 rounded-full blur-3xl" />
        <div className="absolute -bottom-24 left-1/3 w-72 h-72 bg-emerald-200/30 rounded-full blur-3xl" />
      </div>

      {/* Floating shapes */}
      <FloatingShape className="top-16 left-[8%] text-3xl animate-float" label="✨" />
      <FloatingShape className="top-24 right-[12%] text-2xl animate-float-delayed" label="🌸" />
      <FloatingShape className="bottom-32 left-[15%] text-2xl animate-float-slow" label="⭐" />
      <FloatingShape className="bottom-48 right-[8%] text-3xl animate-float" label="🍀" />

      <div className="relative z-10 flex flex-col items-center justify-around min-h-screen px-4 py-16">
        {/* Header */}
        <header className="text-center mb-8">
          <div className="inline-flex items-center gap-2 bg-white/70 backdrop-blur-sm border border-rose-200 rounded-full px-5 py-2 mb-5 shadow-sm">
            <span className="text-rose-400 text-sm">♥</span>
            <span className="text-sm font-bold text-rose-500 tracking-widest uppercase">learnypie.com</span>
          </div>
          <div className="flex justify-center items-center gap-3 mb-4">
            <h1 className="text-5xl sm:text-6xl font-black text-gray-800 leading-tight">
              Learn<span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-rose-500">Y</span>
              Pie
            </h1>
            <img src="/logo_hub02.png" alt="LearnYPie logo" className="w-12 h-12 sm:w-14 sm:h-14 object-contain" />
          </div>
          <p className="text-lg sm:text-xl text-gray-500 font-semibold max-w-md mx-auto leading-relaxed">
            All your learning tools — in one place 🎉
          </p>{" "}
          {/* Divider with heart + tagline */}
          <div className="flex flex-col items-center mb-12 mt-4">
            <div className="flex items-center gap-3 w-56">
              <div className="flex-1 h-px bg-gray-300" />
              <span className="text-rose-400 text-sm">♥</span>
              <div className="flex-1 h-px bg-gray-300" />
            </div>
            <p className="mt-3 text-xs font-bold tracking-[0.25em] text-gray-400 uppercase">Learn · Practice · Grow</p>
          </div>
        </header>

        {/* Project cards */}
        <main className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 w-full max-w-5xl mb-8">
          {projects.map((project) => (
            <ProjectCard key={project.title} {...project} />
          ))}
        </main>

        {/* Small steps strip */}
        <div className="w-full max-w-5xl bg-gray-100/80 backdrop-blur-sm rounded-3xl px-8 py-6 flex flex-col sm:flex-row items-center gap-6">
          <div className="flex items-center gap-4 sm:flex-1">
            <span className="text-3xl">🌱</span>
            <div>
              <p className="font-black text-gray-800">Small steps. Big progress.</p>
              <p className="text-sm text-gray-500">Your learning journey, one tool at a time.</p>
            </div>
          </div>
          <div className="hidden sm:block w-px h-12 bg-gray-300" />
          <div className="flex flex-wrap gap-6 text-sm text-gray-500">
            <div className="flex items-center gap-2">
              <span className="text-gray-400">⚡</span>
              <span>Simple and focused</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-gray-400">♡</span>
              <span>Built with care</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-gray-400">☆</span>
              <span>Made for curious minds</span>
            </div>
          </div>
        </div>

        {/* Footer */}
        <footer className="mt-12 text-center text-sm text-gray-400 font-semibold">
          Made with <span className="text-rose-400">♥</span> for those who love to learn
        </footer>
      </div>
    </div>
  );
}
