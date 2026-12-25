'use client';

import { type ReactNode, useEffect, useId, useRef } from 'react';
import { CloseIcon } from '@/components/ui/icons';

interface DialogProps {
  title: string;
  onClose: () => void;
  children: ReactNode;
}

/** A modal that is open for as long as it is rendered. Escape or backdrop click closes it. */
export function Dialog({ title, onClose, children }: DialogProps) {
  const ref = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  // A drag that starts inside and ends on the backdrop also counts as a click on the dialog.
  const pressedBackdrop = useRef(false);

  useEffect(() => {
    if (!ref.current?.open) ref.current?.showModal();
  }, []);

  return (
    <dialog
      ref={ref}
      aria-labelledby={titleId}
      onClose={onClose}
      onPointerDown={(event) => {
        pressedBackdrop.current = event.target === ref.current;
      }}
      onClick={(event) => {
        if (pressedBackdrop.current && event.target === ref.current) onClose();
      }}
      className="animate-fade-in-up m-auto w-[calc(100%-2rem)] max-w-lg rounded-xl border border-neutral-200 bg-white p-0 text-neutral-900 shadow-xl backdrop:animate-fade-in backdrop:bg-neutral-950/40"
    >
      <div className="flex items-center justify-between border-b border-neutral-200/80 px-6 py-4">
        <h2 id={titleId} className="text-base font-semibold tracking-tight">
          {title}
        </h2>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="cursor-pointer rounded-lg p-1.5 text-neutral-400 transition-colors hover:bg-neutral-100 hover:text-neutral-600"
        >
          <CloseIcon className="h-5 w-5" />
        </button>
      </div>
      {children}
    </dialog>
  );
}
