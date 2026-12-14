import { useState } from 'react';
import type { ReactElement, SyntheticEvent } from 'react';
import Modal from '../modal/modal';
import { useAppSelector } from '../../hooks';
import './player-profile.css';

export default function PlayerProfile(): ReactElement {
  const [isModalOpened, setIsModalOpened] = useState<boolean>(false);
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
          <div className="profile__modal">Модальное окно профиля</div>
        </Modal>
      )}
    </>
  );
}
