'use client';

import { cloneElement, type ReactElement, type ReactNode } from 'react';

type SlotProps = {
  asChild?: boolean;
  children: ReactNode;
} & Record<string, unknown>;

/**
 * When asChild is true, merges props onto the single child element.
 * Otherwise renders children as-is.
 */
export function Slot({ asChild, children, ...props }: SlotProps) {
  if (!asChild || !children) {
    return <>{children}</>;
  }

  const child = Array.isArray(children) ? children[0] : children;
  if (!child || typeof child !== 'object' || !('type' in child)) {
    return <>{children}</>;
  }

  const childEl = child as ReactElement<Record<string, unknown>>;

  // eslint-disable-next-line @eslint-react/no-clone-element -- Slot asChild pattern requires cloneElement
  return cloneElement(childEl, {
    ...props,
    ...childEl.props,
    className: [props.className, childEl.props?.className]
      .filter(Boolean)
      .join(' '),
  });
}
