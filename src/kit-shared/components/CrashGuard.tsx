'use client';

import { Component, type ReactNode } from 'react';
import Problem, { type Way } from './Problem';

type Props = {
  children: ReactNode;
  title: string; body: string; action: string;
  others?: Way[]; className?: string; buttonClass?: string;
  /** Puts the app's header round the message, where the guard sits outside the app. */
  frame?: (message: ReactNode) => ReactNode;
};

/** If a page breaks, show a way forward instead of a blank screen (PLAYBOOK section 5.4a). */
export default class CrashGuard extends Component<Props, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  render() {
    const { children, title, body, action, others, className, buttonClass, frame } = this.props;
    if (!this.state.failed) return children;
    const message = <Problem alert title={title} others={others} className={className} buttonClass={buttonClass} primary={{ label: action, onClick: () => location.reload() }}>{body}</Problem>;
    return frame ? frame(message) : message;
  }
}
