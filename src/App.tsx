import { BrowserRouter, Routes, Route } from "react-router-dom";
import type { ReactNode } from "react";
import { useEffect } from "react";
import MainPage from "./pages/main-page/main-page";
import LevelPage from "./pages/level-page/level-page";
import WelcomePage from './pages/welcome-page/welcome-page';
import NotFoundPage from "./pages/not-found-page/not-found-page";
import { getPlayerData, savePlayerData } from "./services/player-data";
import { AppRoute } from "./const";

function App(): ReactNode {
  useEffect(() => {
    window.addEventListener('beforeunload', () => {
      savePlayerData({
        ...getPlayerData(),
        lastExitAt: new Date(),
      });
    });
  }, []);

  return (
    <BrowserRouter>
      <Routes>
        <Route index path={AppRoute.Main} element={<MainPage />} />
        <Route path={AppRoute.Welcome} element={<WelcomePage />} />
        <Route path={AppRoute.Level} element={<LevelPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App;
