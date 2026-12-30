import { useState, type FormEvent } from 'react';
import { useNavigationApi } from '@/app/navigation';
import { useUnlock } from '@/app/unlock';
import type { Project } from '@/content/types';
import { CODE_FIELD_ID, unlockProject, UnlockFailed, type UnlockError } from '@/lib/lockedCase';
import './LockForm.scss';

const MESSAGES: Record<UnlockError, string> = {
  'wrong-code': 'That code doesn’t open this case study.',
  insecure: 'Unlocking needs a secure (https) connection.',
  unavailable: 'The locked content couldn’t be loaded. Try again in a moment.',
};

/** Opens the case study under NDA with the access code given in an interview. */
export function LockForm({ project }: { project: Project }) {
  const [message, setMessage] = useState('');
  const [busy, setBusy] = useState(false);
  const { refresh } = useNavigationApi();
  const unlock = useUnlock();

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const input = e.currentTarget.elements.namedItem('code') as HTMLInputElement;
    if (!input.value.trim()) {
      setMessage('Enter the access code.');
      input.focus();
      return;
    }
    setBusy(true);
    setMessage('Unlocking…');
    try {
      unlock(await unlockProject(project, input.value));
      refresh();
    } catch (error) {
      setMessage(MESSAGES[error instanceof UnlockFailed ? error.reason : 'unavailable']);
      setBusy(false);
      input.select();
    }
  };

  return (
    <form className="lock-form" noValidate onSubmit={onSubmit}>
      <label className="lock-form__label" htmlFor={CODE_FIELD_ID}>
        Access code
      </label>
      <div className="lock-form__row">
        <input
          id={CODE_FIELD_ID}
          className="lock-form__input"
          name="code"
          type="password"
          autoComplete="off"
          autoCapitalize="characters"
          autoCorrect="off"
          spellCheck={false}
          required
        />
        <button className="lock-form__button" type="submit" disabled={busy}>
          Unlock
        </button>
      </div>
      <p className="lock-form__message" role="status" aria-live="polite">
        {message}
      </p>
    </form>
  );
}
