import ProjectCard from './components/ProjectCard'
import FloatingShape from './components/FloatingShape'

const projects = [
  {
    title: 'FlashMinds',
    subtitle: 'Flashcards',
    description: 'Memorize anything — vocabulary, facts, concepts. Smart spaced repetition makes it stick.',
    href: 'https://flashcards.learnypie.com',
    emoji: '🃏',
    gradient: 'from-violet-400 to-purple-500',
    border: 'border-violet-200',
    hoverBorder: 'hover:border-violet-400',
    tag: 'Flashcards',
    tagColor: 'bg-violet-100 text-violet-700',
  },
  {
    title: 'Phrasely',
    subtitle: '90-Second Method',
    description: 'Memorize anything in just 90 seconds — total. A few spaced reads spread over days, and it\'s yours forever.',
    href: 'https://phrasely.learnypie.com',
    emoji: '⏱️',
    gradient: 'from-rose-400 to-pink-500',
    border: 'border-rose-200',
    hoverBorder: 'hover:border-rose-400',
    tag: '90 Seconds',
    tagColor: 'bg-rose-100 text-rose-700',
  },
  {
    title: 'Tracker',
    subtitle: 'Progress Tracker',
    description: 'Track your learning progress. See how far you\'ve come, one session at a time.',
    href: 'https://tracker.learnypie.com',
    emoji: '📈',
    gradient: 'from-emerald-400 to-teal-500',
    border: 'border-emerald-200',
    hoverBorder: 'hover:border-emerald-400',
    tag: 'Progress',
    tagColor: 'bg-emerald-100 text-emerald-700',
  },
]

export default function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-rose-50 relative overflow-hidden">
      {/* Decorative background blobs */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-32 -left-32 w-96 h-96 bg-violet-200/30 rounded-full blur-3xl" />
        <div className="absolute top-1/3 -right-24 w-80 h-80 bg-rose-200/30 rounded-full blur-3xl" />
        <div className="absolute -bottom-24 left-1/3 w-72 h-72 bg-emerald-200/30 rounded-full blur-3xl" />
      </div>

      {/* Floating decorative shapes */}
      <FloatingShape className="top-16 left-[8%] text-3xl animate-float" label="✨" />
      <FloatingShape className="top-24 right-[12%] text-2xl animate-float-delayed" label="🌸" />
      <FloatingShape className="bottom-32 left-[15%] text-2xl animate-float-slow" label="⭐" />
      <FloatingShape className="bottom-48 right-[8%] text-3xl animate-float" label="🍀" />

      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen px-4 py-16">
        {/* Header */}
        <header className="text-center mb-14">
          <div className="inline-flex items-center gap-2 bg-white/70 backdrop-blur-sm border border-orange-200 rounded-full px-5 py-2 mb-6 shadow-sm">
            <span className="text-lg">🥧</span>
            <span className="text-sm font-700 text-orange-600 tracking-wide uppercase">learnypie.com</span>
          </div>

          <div className="flex justify-center items-center gap-3 mb-4">
            <h1 className="text-5xl sm:text-6xl font-black text-gray-800 leading-tight">
              Learn<span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-rose-500">Y</span>Pie
            </h1>
            {/* LOGO — remove this block to remove the logo */}
            <img
              src="/logo_hub.png"
              alt="LearnYPie logo"
              className="w-12 h-12 sm:w-14 sm:h-14 object-contain"
            />
          </div>

          <p className="text-lg sm:text-xl text-gray-500 font-semibold max-w-md mx-auto leading-relaxed">
            All your learning tools — in one place 🎉
          </p>
        </header>

        {/* Project cards */}
        <main className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 w-full max-w-5xl">
          {projects.map((project) => (
            <ProjectCard key={project.title} {...project} />
          ))}
        </main>

        {/* Footer */}
        <footer className="mt-16 text-center text-sm text-gray-400 font-semibold">
          Made with <span className="text-rose-400">♥</span> for those who love to learn
        </footer>
      </div>
    </div>
  )
}
