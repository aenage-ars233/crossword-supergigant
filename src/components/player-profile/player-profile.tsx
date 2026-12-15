import { useState, useRef } from 'react';
import type { ReactElement, SyntheticEvent } from 'react';
import Modal from '../modal/modal';
import { useAppSelector, useAppDispatch } from '../../hooks';
import { setPlayerName, setAvatar } from '../../store/action';
import { avatars } from '../../data/avatars';
import './player-profile.css';

type ActiveTab = 'profile' | 'progress';

export default function PlayerProfile(): ReactElement {
  const [isModalOpened, setIsModalOpened] = useState<boolean>(false);
  const [activeTab, setActiveTab] = useState<ActiveTab>('profile');
  const { name, avatar } = useAppSelector((state) => state.playerData);

  const playerNameRef = useRef<HTMLInputElement>(null);
  const avatarPreviewRef = useRef<HTMLImageElement>(null);

  const dispatch = useAppDispatch();

  function closeModal() {
    setActiveTab('profile');
    setIsModalOpened(false);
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
                <input ref={playerNameRef} className="profile-modal__name" name="player-name" placeholder='Ваше имя' required minLength={2} maxLength={30} defaultValue={name} />
                <button className="profile-modal__save-button" type='submit'>Сохранить</button>
              </div>
            </form>
          </div>
          )}
          {activeTab === 'progress' && (
          <div className="profile-modal__content">Прогресс</div>
          )}
        </section>
      </Modal>
      )}
    </>
  );
}
