import type { ReactNode } from "react";
import { useEffect, useRef, useState } from "react";
import { Navigate, useParams, useNavigate, Link } from "react-router-dom";
import Coins from "../../components/coins/coins";
import Modal from "../../components/modal/modal";
import { getLevelData, saveLevelData, clearLevelData } from "../../services/level-data";
import { useAppSelector, useAppDispatch } from "../../hooks";
import { AppRoute, rusLevelType, winCoins, Price } from "../../const";
import { decrementLifes, incrementCurrentLevel, addCoins, subtractCoins } from "../../store/action";
import { levels } from "../../data/levels";
import "./level-page.css";
import type { Level } from "../../types/levels";

export default function LevelPage(): ReactNode {
  const { id } = useParams();
  const [isWinModalOpened, setIsWinModalOpened] = useState(false);
  const { isAuth, currentLevel, lifes, coins } = useAppSelector((state) => state.playerData);
  const level = levels.find((item) => item.id === Number(id)) as Level;
  const cachedLevelData = getLevelData();
  const levelData = isWinModalOpened ? cachedLevelData : cachedLevelData || level.data;
  const [isExitModalOpened, setIsExitModalOpened] = useState(false);
  const [mistakesCount, setMistakesCount] = useState(levelData?.mistakes);

  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const initializedLevelId = useRef<number | null>(null);

  useEffect(() => {
    const levelId = Number(id);
    const isCurrentLevel = levelId === currentLevel;

    if (!isAuth || lifes <= 0 || !isCurrentLevel || initializedLevelId.current === levelId) {
      return;
    }

    if (getLevelData() === null) {
      saveLevelData(level.data);
    }
    initializedLevelId.current = levelId;
  }, [id, currentLevel, isAuth, lifes, level.data]);

  const isNavigateToMain = (lifes <= 0) || (Number(id) !== currentLevel && !isWinModalOpened);

  if (isNavigateToMain) {
    return <Navigate to={AppRoute.Main} />
  }

  if (!isAuth) {
    return <Navigate to={AppRoute.Welcome} />
  }

  const handleGameWin = () => {
    setIsWinModalOpened(true);
    dispatch(incrementCurrentLevel());
    dispatch(addCoins(winCoins[level.type]));
    clearLevelData();
  };

  const handleGameLoss = () => {
    clearLevelData();
    dispatch(decrementLifes());
    navigate(AppRoute.Main);
  };

  const handlePlayClick = () => {
    if (coins >= Price.ADD_MISTAKES && level.lossType === 'mistakes') {
      dispatch(subtractCoins(Price.ADD_MISTAKES));
      saveLevelData({
        ...getLevelData(),
        subtype: level.data.subtype,
        mistakes: 5,
      });
      setMistakesCount(5);
    }
  }

  return (
    <div className="level-page">
      <div className="level-page__container">
        <header className="level-page__header">
          <span className="level-page__id">{level.id}</span>
          <h2 className="level-page__type">{rusLevelType[level.type]}</h2>
          <p className="level-page__slogan">{level.slogan}</p>
          {(level.lossType === 'mistakes' && levelData?.mistakes) &&
            <span className="level-page__mistakes">❌ {mistakesCount}</span>
          }
          <Coins />
          <button className="level-page__exit-button" type="button" onClick={() => setIsExitModalOpened(true)}>
            <span className="visually-hidden">Выйти</span>
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24">
              <path fill="currentColor" fill-rule="evenodd" d="M14 17h2v1a3 3 0 0 1-3 3H5a3 3 0 0 1-3-3V6a3 3 0 0 1 3-3h8a3 3 0 0 1 3 3v1h-2V6q0-1-1-1H5a1 1 0 0 0-1 1v12q0 1 1 1h8q1 0 1-1zm4-6-1-1.2a1 1 0 0 1 0-1.5 1 1 0 0 1 1.4 0L22 12l-3.7 3.7a1 1 0 0 1-1.4 0 1 1 0 0 1 0-1.5L18 13h-7a1 1 0 0 1-1-1q.1-1 1-1z"/>
            </svg>
          </button>
        </header>
        <div className="level-page__body">
          <button className="level-page__win" type="button" onClick={handleGameWin}>Выиграть</button>
          <button className="level-page__loss" type="button" onClick={() => setMistakesCount(0)}>Проиграть</button>
        </div>
      </div>
      {isExitModalOpened && (
      <Modal onClose={() => setIsExitModalOpened(false)}>
        <section className="level-page__exit-modal">
          <header className="level-page__exit-header">
            <h2 className="level-page__exit-title">Выйти</h2>
            <button className="level-page__exit-close" type="button" onClick={() => setIsExitModalOpened(false)}>
              <span className="visually-hidden">Закрыть окно</span>
            </button>
          </header>
          <div className="level-page__exit-content">
            <p>Если вы покинете уровень, то проиграете!</p>
            <button className="level-page__exit" type="button" onClick={handleGameLoss}>Покинуть игру</button>
          </div>
        </section>
      </Modal>
      )}
      {mistakesCount === 0 && (
      <Modal>
        <section className="level-page__loss-modal">
          <header className="level-page__loss-modal-header">
            <h2 className="level-page__loss-modal-title">
              {level.lossType === 'mistakes' && 'Закончились ошибки!'}
            </h2>
          </header>
          <div className="level-page__loss-modal-content">
            <p className="level-page__loss-modal-reward">
              ❌<br /> ×5
            </p>
            <div className="level-page__loss-modal-actions">
              <button className="level-page__loss-modal-loss" type="button" onClick={handleGameLoss}>Сдаться</button>
              <button className="level-page__loss-modal-play" type="button" onClick={handlePlayClick}>
                <span>Играть</span>
                <img src="/img/coin.svg" width={30} height={30} alt='Стоимость:' />
                <b>{Price.ADD_MISTAKES}</b>
              </button>
            </div>
          </div>
        </section>
      </Modal>
      )}
      {isWinModalOpened && (
      <Modal>
        <section className="level-page__win-modal">
          <header className="level-page__win-modal-header">
            <h2 className="level-page__win-modal-title">Уровень пройден!</h2>
          </header>
          <div className="level-page__win-modal-body">
            <Link className="level-page__win-modal-link" to={AppRoute.Main}>Продолжить</Link>
          </div>
        </section>
      </Modal>
      )}
    </div>
  );
}
