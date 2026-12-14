import { useState } from 'react';
import type { ReactElement, SyntheticEvent } from 'react';
import Modal from '../modal/modal';
import { useAppSelector } from '../../hooks';
import './player-profile.css';

type ActiveTab = 'profile' | 'progress';

export default function PlayerProfile(): ReactElement {
  const [isModalOpened, setIsModalOpened] = useState<boolean>(false);
  const [activeTab, setActiveTab] = useState<ActiveTab>('profile');
  const { name, avatar } = useAppSelector((state) => state.playerData);

  const handleProfileClick = (evt: SyntheticEvent<HTMLAnchorElement>) => {
    evt.preventDefault();
    setIsModalOpened(true);
  }

  return (
    <>
      <a className="profile" href="#" onClick={handleProfileClick}>
        <img className="profile__avatar" src={avatar} width={80} height={80} alt="" />
        <span className="profile__name">{name}</span>
      </a>
      {isModalOpened && (
      <Modal onClose={() => setIsModalOpened(false)}>
        <section className="profile__modal">
          <div className="profile__modal-header">
            <h2 className="profile__modal-title">Профиль</h2>
            <button className="profile__modal-close" type="button" onClick={() => setIsModalOpened(false)}>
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
          <div className="profile-modal__content">Профиль игрока</div>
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
