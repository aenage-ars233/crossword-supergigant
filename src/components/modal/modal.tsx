import { type ReactElement, type PropsWithChildren, useEffect } from 'react';
import './modal.css';

type ModalProps = PropsWithChildren<{
  onClose?: () => void;
}>;

export default function Modal({children, onClose}: ModalProps): ReactElement {
  useEffect(() => {
    const handleEscKeyDown = (evt: KeyboardEvent) => {
      if (evt.key === 'Escape') {
        onClose?.();
      }
    }

    document.addEventListener('keydown', handleEscKeyDown);

    return () => {
      document.removeEventListener('keydown', handleEscKeyDown);
    }
  }, [onClose]);

  return (
    <div className="modal">
      <div className="modal__overlay" onClick={() => onClose?.()} />
      {children}
    </div>
  );
}
