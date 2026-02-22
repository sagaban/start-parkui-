import { ReactNode } from 'react';
import { css, cx } from 'styled-system/css';

export const AccountCardRow = (props: {
  children?: ReactNode;
  label?: ReactNode;
  className?: string;
}) => {
  return (
    <div
      className={cx(
        css({
          position: 'relative',
          display: 'flex',
          columnGap: '4',
          rowGap: '1.5',
          borderTopWidth: '1px',
          px: '4',
          py: '4',
          textStyle: 'sm',
          smDown: { flexDirection: 'column' },
        }),
        props.className
      )}
    >
      <h5
        className={css({
          w: '48',
          flexShrink: '0',
          fontWeight: 'medium',
          smDown: { textStyle: 'xs', color: 'fg.muted' },
        })}
      >
        {props.label}
      </h5>
      <div
        className={css({
          display: 'flex',
          minW: '0',
          flex: '1',
          flexDirection: 'column',
          alignItems: 'flex-start',
        })}
      >
        {props.children}
      </div>
    </div>
  );
};
