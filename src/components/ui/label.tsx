import * as React from 'react';
import { css, cx } from 'styled-system/css';

function Label({ className, ...props }: React.ComponentProps<'label'>) {
  return (
    <label
      data-slot="label"
      className={cx(
        css({
          display: 'flex',
          alignItems: 'baseline',
          gap: '1.5',
          textStyle: 'sm',
          fontWeight: 'medium',
          _peerDisabled: {
            cursor: 'not-allowed',
            opacity: '0.5',
          },
        }),
        className
      )}
      {...props}
    />
  );
}

export { Label };
