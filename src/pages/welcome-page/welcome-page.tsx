import type { ReactNode } from "react";
import "./welcome-page.css";

export default function WelcomePage(): ReactNode {
  return (
    <div className="welcome-page">
      <div className="welcome-page__wrapper">
        <h1 className="welcome-page__title">Добро пожаловать!</h1>
        <p className="welcome-page__text">Чтобы продолжить, введите своё имя:</p>
        <form className="welcome-page__form" action="" method="post" autoComplete="false">
          <input
            className="welcome-page__field"
            id="welcome-page-field"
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
