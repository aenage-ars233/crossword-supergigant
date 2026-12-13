import { BrowserRouter, Routes, Route } from "react-router-dom";
import type { ReactNode } from "react";
import MainPage from "./pages/main-page/main-page";
import LevelPage from "./pages/level-page/level-page";
import WelcomePage from './pages/welcome-page/welcome-page';

function App(): ReactNode {
  return (
    <BrowserRouter>
      <Routes>
        <Route index path="/" element={<MainPage />} />
        <Route path="/welcome" element={<WelcomePage />} />
        <Route path="/level/:id" element={<LevelPage />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App;
