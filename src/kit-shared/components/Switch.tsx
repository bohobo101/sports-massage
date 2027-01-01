'use client';
import { useId, type ReactNode } from 'react';

/**
 * On/off switch (PLAYBOOK section 5.17). Takes effect at once. The state is said in words ("On" or "Off")
 * and shown by a sliding track, so it never relies on colour alone. The label never changes with the state.
 */
export default function Switch({ label, hint, icon, checked, onChange, onText = 'On', offText = 'Off' }: {
  label: string;
  hint?: string;
  icon?: ReactNode;
  checked: boolean;
  onChange: (on: boolean) => void;
  /** The words shown for each state. Pass translated words in apps that are not in English. */
  onText?: string;
  offText?: string;
}) {
  const id = useId();
  return (
    <button type="button" role="switch" aria-checked={checked} aria-labelledby={`${id}-label`} aria-describedby={hint ? `${id}-hint` : undefined} className="kit-switch" onClick={() => onChange(!checked)}>
      <span className="kit-switch-text">
        {icon && <span className="kit-switch-icon" aria-hidden="true">{icon}</span>}
        <span>
          <span className="kit-switch-label" id={`${id}-label`}>{label}</span>
          {hint && <span className="kit-switch-hint" id={`${id}-hint`}>{hint}</span>}
        </span>
      </span>
      <span className="kit-switch-state" aria-hidden="true">
        <span>{checked ? onText : offText}</span>
        <span className="kit-switch-track" />
      </span>
    </button>
  );
}
