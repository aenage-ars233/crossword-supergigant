import { useState, useRef } from 'react';
import type { ReactElement, SyntheticEvent } from 'react';
import Modal from '../modal/modal';
import { useAppSelector, useAppDispatch } from '../../hooks';
import { setPlayerName, setAvatar } from '../../store/action';
import { clearPlayerData } from '../../services/player-data';
import { avatars } from '../../data/avatars';
import './player-profile.css';

type ActiveTab = 'profile' | 'progress';

export default function PlayerProfile(): ReactElement {
  const [isModalOpened, setIsModalOpened] = useState<boolean>(false);
  const [activeTab, setActiveTab] = useState<ActiveTab>('profile');
  const [isResetModalOpened, setIsResetModalOpened] = useState<boolean>(false);
  const { name, avatar, currentLevel } = useAppSelector((state) => state.playerData);

  const playerNameRef = useRef<HTMLInputElement>(null);
  const avatarPreviewRef = useRef<HTMLImageElement>(null);

  const dispatch = useAppDispatch();

  function closeModal() {
    setActiveTab('profile');
    setIsModalOpened(false);
  }

  function closeResetModal() {
    setIsResetModalOpened(false);
    setIsModalOpened(true);
  }

  const handleProfileClick = (evt: SyntheticEvent<HTMLAnchorElement>) => {
    evt.preventDefault();
    setIsModalOpened(true);
  }

  const handleAvatarChange = (newSrc: string) => {
    if (avatarPreviewRef.current) {
      avatarPreviewRef.current.src = newSrc;
    }
  }

  const handelAvatarLoad = (file: File) => {
    if (avatarPreviewRef.current) {
      avatarPreviewRef.current.src = URL.createObjectURL(file);
    }
  };

  const handleProfileFormSubmit = (evt: SyntheticEvent<HTMLFormElement, SubmitEvent>) => {
    evt.preventDefault();
    const playerName = playerNameRef.current?.value;
    const playerAvatar = avatarPreviewRef.current?.src;

    const isValidName = playerName && playerName.length >= 2 && playerName.length <= 30;

    if (isValidName && playerAvatar) {
      dispatch(setPlayerName(playerName));
      dispatch(setAvatar(playerAvatar));
      closeModal();
    }
  }

  const handleProgressReset = () => {
    clearPlayerData();
    location.reload();
  }

  return (
    <>
      <a className="profile" href="#" onClick={handleProfileClick}>
        <img className="profile__avatar" src={avatar} width={80} height={80} alt="" />
        <span className="profile__name">{name}</span>
      </a>
      {isModalOpened && (
      <Modal onClose={closeModal}>
        <section className="profile__modal">
          <div className="profile__modal-header">
            <h2 className="profile__modal-title">Профиль</h2>
            <button className="profile__modal-close" type="button" onClick={closeModal}>
              <span className="visually-hidden">Закрыть окно</span>
            </button>
          </div>
          <ul className="profile-modal__tabs-list">
            <li className={`profile-modal__tabs-item ${activeTab === 'profile' && 'profile-modal__tabs-item--active'}`}>
              <a href="#" onClick={() => setActiveTab('profile')}>Профиль</a>
            </li>
            <li className={`profile-modal__tabs-item ${activeTab === 'progress' && 'profile-modal__tabs-item--active'}`}>
              <a href="#" onClick={() => setActiveTab('progress')}>Прогресс</a>
            </li>
          </ul>
          {activeTab === 'profile' && (
          <div className="profile-modal__content">
            <form className="profile-modal__user-form" onSubmit={handleProfileFormSubmit}>
              <ul className="profile-modal__avatar-list">
                {avatars.map(({src, id, alt}) => (
                  <li className="profile-modal__avatar-item" key={id}>
                    <input className="visually-hidden" type="radio" name="player-avatar" id={id} value={id} defaultChecked={avatar.includes(id)} onChange={() => handleAvatarChange(src)} />
                    <label className="profile-modal__avatar-label" htmlFor={id}>
                      <img className='profile-modal__avatar' src={src} width={65} height={65} alt={alt} />
                    </label>
                  </li>
                ))}
              </ul>
              <div className="profile-modal__edit">
                <img ref={avatarPreviewRef} className="profile-modal__avatar-preview" src={avatar} width={120} height={120} alt="Превью." />
                <label className="profile-modal__avatar-upload">
                  <input
                    className="visually-hidden"
                    type="file"
                    name="avatar-upload"
                    accept="image/png, image/jpeg"
                    onChange={(evt) => {
                      const file = evt.target.files?.[0];
                      if (file) {
                        handelAvatarLoad(file);
                      }
                    }}
                  />
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  >
                    <path d="M12 3v12" />
                    <path d="M16 11l-4 4l-4 -4" />
                    <path d="M3 12a9 9 0 0 0 18 0" />
                  </svg>
                </label>
                <input ref={playerNameRef} className="profile-modal__name" name="player-name" placeholder='Ваше имя' required minLength={2} maxLength={30} defaultValue={name} />
                <button className="profile-modal__save-button" type='submit'>Сохранить</button>
              </div>
            </form>
          </div>
          )}
          {activeTab === 'progress' && (
          <div className="profile-modal__content">
            <p className="profile-modal__progress-text">Пройдено уровней: <b>{currentLevel - 1}</b></p>
            <button className="profile-modal__progress-reset" type='button' onClick={() => {
              setIsModalOpened(false);
              setIsResetModalOpened(true);
            }}>Сбросить прогресс</button>
          </div>
          )}
        </section>
      </Modal>
      )}
      {isResetModalOpened && (
      <Modal onClose={closeResetModal}>
        <div className="profile-reset">
          <div className="profile-reset__header">
            <h3 className="profile-reset__title">Вы уверены?</h3>
          </div>
          <div className="profile-reset__content">
            <p className="profile-reset__text">Это действие необратимо!</p>
            <div className="profile-reset__buttons">
              <button className="profile-reset__cancel" type='button' onClick={closeResetModal}>Отмена</button>
              <button className="profile-reset__reset" type='button' onClick={handleProgressReset}>Сбросить прогресс</button>
            </div>
          </div>
        </div>
      </Modal>
      )}
    </>
  );
}
