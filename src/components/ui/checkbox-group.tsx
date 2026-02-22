import type { ComponentProps } from 'react';
import { css, cx } from 'styled-system/css';

type CheckboxGroupProps = ComponentProps<'div'>;
export function CheckboxGroup({ className, ...props }: CheckboxGroupProps) {
  return (
    <div
      role="group"
      className={cx(
        css({ display: 'flex', flexDirection: 'column', gap: '2' }),
        className
      )}
      {...props}
    />
  );
}
