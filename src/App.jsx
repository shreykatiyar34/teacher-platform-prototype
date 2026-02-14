import { Navigate, Route, Routes } from 'react-router-dom'
import './App.css'
import AppShell from './components/AppShell.jsx'
import { HomeworkFlowProvider } from './homework/HomeworkFlowContext.jsx'
import Dashboard from './pages/Dashboard.jsx'
import Homework from './pages/Homework.jsx'
import HomeworkUpload from './pages/HomeworkUpload.jsx'
import HomeworkReview from './pages/HomeworkReview.jsx'
import HomeworkSelectQuestions from './pages/HomeworkSelectQuestions.jsx'
import HomeworkFinalize from './pages/HomeworkFinalize.jsx'
import HomeworkSuccess from './pages/HomeworkSuccess.jsx'
import HomeworkGenerate from './pages/HomeworkGenerate.jsx'
import HomeworkReviewQuestions from './pages/HomeworkReviewQuestions.jsx'
import Results from './pages/Results.jsx'
import ResultsReview from './pages/ResultsReview.jsx'
import ResultsStudentEvaluation from './pages/ResultsStudentEvaluation.jsx'
import Analytics from './pages/Analytics.jsx'
import ManageBatches from './pages/ManageBatches.jsx'

export default function App() {
  return (
    <HomeworkFlowProvider>
      <AppShell>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/homework" element={<Homework />} />
          <Route path="/homework/generate" element={<HomeworkGenerate />} />
          <Route path="/homework/review-questions" element={<HomeworkReviewQuestions />} />
          <Route path="/homework/upload" element={<HomeworkUpload />} />
          <Route path="/homework/review" element={<HomeworkReview />} />
          <Route path="/homework/select-questions" element={<HomeworkSelectQuestions />} />
          <Route path="/homework/finalize" element={<HomeworkFinalize />} />
          <Route path="/homework/success" element={<HomeworkSuccess />} />
          <Route path="/results" element={<Results />} />
          <Route path="/results/review" element={<ResultsReview />} />
          <Route path="/results/review/ravi" element={<ResultsStudentEvaluation />} />
          <Route path="/analytics" element={<Analytics />} />
          <Route path="/manage-batches" element={<ManageBatches />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </AppShell>
    </HomeworkFlowProvider>
  )
}

