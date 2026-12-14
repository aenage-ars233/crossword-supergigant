import { useState } from 'react';
import type { ReactNode, SyntheticEvent } from "react";
import { Navigate } from "react-router-dom";
import { useAppSelector, useAppDispatch } from "../../hooks";
import { setAuth, setPlayerName } from "../../store/action";
import { AppRoute } from "../../const";
import "./welcome-page.css";

export default function WelcomePage(): ReactNode {
  const [nameValue, setNameValue] = useState<string>('');
  const isPlayerAuth = useAppSelector((state) => state.playerData.isAuth);

  const dispatch = useAppDispatch();

  if (isPlayerAuth) {
    return <Navigate to={AppRoute.Main} />
  }

  const handleFormSubmit = (evt: SyntheticEvent<HTMLFormElement>) => {
    evt.preventDefault();
    if (nameValue.length >= 2 && nameValue.length <= 30) {
      dispatch(setAuth());
      dispatch(setPlayerName(nameValue));
    }
  };

  return (
    <div className="welcome-page">
      <div className="welcome-page__wrapper">
        <h1 className="welcome-page__title">Добро пожаловать!</h1>
        <p className="welcome-page__text">Чтобы продолжить, введите своё имя:</p>
        <form className="welcome-page__form" action="" method="post" autoComplete="false" onSubmit={handleFormSubmit}>
          <input
            className="welcome-page__field"
            id="welcome-page-field"
            value={nameValue}
            onChange={(evt) => setNameValue(evt.target.value)}
            placeholder="Ваше имя"
            minLength={2}
            maxLength={30}
            required
          />
          <button className="welcome-page__submit-button" type="submit">Продолжить</button>
        </form>
      </div>
    </div>
  );
}
