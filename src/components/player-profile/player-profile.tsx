import type { ReactElement } from 'react';
import { useAppSelector } from '../../hooks';
import './player-profile.css';

export default function PlayerProfile(): ReactElement {
  const { name, avatar } = useAppSelector((state) => state.playerData);

  return (
    <>
      <a className="profile" href="#">
        <img className="profile__avatar" src={avatar} width={80} height={80} alt="" />
        <span className="profile__name">{name}</span>
      </a>
    </>
  );
}
