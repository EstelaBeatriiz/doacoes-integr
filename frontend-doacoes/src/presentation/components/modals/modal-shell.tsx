import type { ReactNode } from 'react';

interface ModalShellProps {
  onClose: () => void;
  wide?: boolean;
  children: ReactNode;
}

export function ModalShell({ onClose, wide = false, children }: ModalShellProps) {
  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div
        className={`modal-box${wide ? ' modal-wide' : ''}`}
        role="dialog"
        aria-modal="true"
        onClick={(event) => event.stopPropagation()}
      >
        {children}
      </div>
    </div>
  );
}
