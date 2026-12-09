import { useEffect, useState } from 'react'
import { LoginGate } from '../auth/LoginGate'
import { FlashcardsView } from '../features/flashcards/FlashcardsView'
import { ProgramsView } from '../features/programs/ProgramsView'
import { AboutView } from '../features/help/AboutView'
import { HelpView } from '../features/help/HelpView'
import { HomeView } from '../features/home/HomeView'
import { NotesView } from '../features/notes/NotesView'
import { BooksView } from '../features/books/BooksView'
import { PlayView } from '../features/play/PlayView'
import { ProfileView } from '../features/profile/ProfileView'
import { ProgressView } from '../features/progress/ProgressView'
import { InterviewView } from '../features/interview/InterviewView'
import { ReviewView } from '../features/review/ReviewView'
import { RewardLayer } from '../features/rewards/RewardLayer'
import { QuizProvider, useQuiz } from '../features/quiz/QuizContext'
import { QuizRunner } from '../features/quiz/QuizRunner'
import { ResultView } from '../features/quiz/ResultView'
import { LearnView } from '../features/learn/LearnView'
import { TracksView } from '../features/tracks/TracksView'
import { useAutoResume } from '../features/sync/useAutoResume'
import { Shell } from './Shell'
import type { View } from './views'

const PAGES: Record<View, () => React.JSX.Element> = {
  home: HomeView,
  learn: LearnView,
  tracks: TracksView,
  play: PlayView,
  flash: FlashcardsView,
  review: ReviewView,
  code: ProgramsView,
  notes: NotesView,
  books: BooksView,
  progress: ProgressView,
  profile: ProfileView,
  interview: InterviewView,
  help: HelpView,
  about: AboutView,
}

export default function App() {
  return (
    <LoginGate>
    <QuizProvider>
      <Router />
      <RewardLayer />
    </QuizProvider>
    </LoginGate>
  )
}

/** Chooses what fills the page: an active quiz, a result screen, or the selected view. */
function Router() {
  useAutoResume()
  const [view, setView] = useState<View>('home')
  const quiz = useQuiz()
  const Page = PAGES[view]

  function navigate(v: View) {
    quiz.exit()
    quiz.clearResult()
    setView(v)
  }

  useEffect(() => {
    const h = (e: Event) => navigate((e as CustomEvent<View>).detail)
    window.addEventListener('iq-navigate', h)
    return () => window.removeEventListener('iq-navigate', h)
  })

  return (
    <Shell view={view} onNavigate={navigate}>
      {quiz.active ? (
        <QuizRunner key={quiz.active.title + quiz.active.questions[0]?.id} {...quiz.active} onFinish={quiz.finish} onExit={quiz.exit} />
      ) : quiz.result ? (
        <ResultView result={quiz.result} onAgain={() => quiz.start(quiz.result!.quiz.mode, quiz.result!.quiz.track)} onDone={quiz.clearResult} />
      ) : (
        <Page />
      )}
    </Shell>
  )
}
