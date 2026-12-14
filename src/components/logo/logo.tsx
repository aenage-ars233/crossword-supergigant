import type { ReactElement } from 'react';
import './logo.css';

export default function Logo(): ReactElement {
  return (
    <div className="logo">
      <img className="logo__image" src="./img/logo.png" width={80} height={80} alt='' />
      <h1 className="logo__title">Кроссворд СуперГигант</h1>
    </div>
  );
}
