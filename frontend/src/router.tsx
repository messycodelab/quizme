import { createBrowserRouter } from 'react-router-dom';
import { RootLayout } from './layout/RootLayout';
import { QuizBuilderPage } from './pages/QuizBuilderPage';
import { ResultsPage } from './pages/ResultsPage';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <RootLayout />,
    children: [
      { index: true, element: <QuizBuilderPage /> },
      { path: 'results', element: <ResultsPage /> },
    ],
  },
]);
