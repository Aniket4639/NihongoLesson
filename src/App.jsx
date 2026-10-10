import { Route, Routes } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/Home'
import DashboardPage from './pages/DashboardPage'
import AboutPage from './pages/AboutPage'
import LevelPage from './pages/LevelPage'
import VocabularyPage from './pages/VocabularyPage'
import GrammarPage from './pages/GrammarPage'
import KanjiPage from './pages/KanjiPage'
import ReadingListPage from './pages/ReadingListPage'
import ReadingPage from './pages/ReadingPage'
import RealLifePage from './pages/RealLifePage'
import RealLifeDetailPage from './pages/RealLifeDetailPage'
import NotFound from './pages/NotFound'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="dashboard" element={<DashboardPage />} />
        <Route path="about" element={<AboutPage />} />
        <Route path="level/:levelId" element={<LevelPage />} />
        <Route path="level/:levelId/vocabulary" element={<VocabularyPage />} />
        <Route path="level/:levelId/grammar" element={<GrammarPage />} />
        <Route path="level/:levelId/kanji" element={<KanjiPage />} />
        <Route path="level/:levelId/reading" element={<ReadingListPage />} />
        <Route path="level/:levelId/reading/:readingId" element={<ReadingPage />} />
        <Route path="real-life" element={<RealLifePage />} />
        <Route path="real-life/:id" element={<RealLifeDetailPage />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}
