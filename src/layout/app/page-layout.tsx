import { ReactNode } from 'react';

import { css, cx } from 'styled-system/css';

import { ScrollAreaComposite as ScrollArea } from '~/components/ui/scroll-area';

export const PageLayoutContainer = (props: {
  children?: ReactNode;
  className?: string;
}) => {
  return (
    <div
      className={cx(
        css({
          mx: 'auto',
          display: 'flex',
          w: 'full',
          maxW: '4xl',
          minW: '0',
          flex: '1',
          flexDirection: 'column',
          px: '4',
        }),
        props.className
      )}
    >
      {props.children}
    </div>
  );
};

const TOPBAT_HEIGHT =
  'calc(var(--page-layout-topbar-height, 56px) + env(safe-area-inset-top))';

export const PageLayoutTopBar = (props: {
  children?: ReactNode;
  className?: string;
  startActions?: ReactNode;
  endActions?: ReactNode;
  containerClassName?: string;
}) => {
  return (
    <div
      className={cx(
        css({
          zIndex: 10,
          display: 'flex',
          minW: '0',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'flex-end',
          overflow: 'hidden',
          borderBottomWidth: '1px',
          borderBottomColor: 'neutral.200',
          bg: 'white',
          pt: 'env(safe-area-inset-top)',
          md: {
            mt: '-1px',
            '--page-layout-topbar-height': '48px',
          },
          _dark: {
            borderBottomColor: 'neutral.800',
            bg: 'neutral.900',
          },
        }),
        props.className
      )}
      style={{
        height: TOPBAT_HEIGHT,
      }}
    >
      <PageLayoutContainer
        className={cx(
          css({ justifyContent: 'flex-end', py: '2' }),
          props.containerClassName
        )}
      >
        <div
          className={css({
            display: 'flex',
            h: '10',
            w: 'full',
            minW: '0',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '4',
            pt: '2',
          })}
        >
          {!!props.startActions && (
            <div
              className={css({
                display: 'flex',
                alignItems: 'center',
                gap: '2',
              })}
            >
              {props.startActions}
            </div>
          )}
          <div className={css({ minW: '0', flex: '1' })}>{props.children}</div>
          {!!props.endActions && (
            <div
              className={css({
                display: 'flex',
                alignItems: 'center',
                gap: '2',
              })}
            >
              {props.endActions}
            </div>
          )}
        </div>
      </PageLayoutContainer>
    </div>
  );
};

export const PageLayoutTopBarTitle = (props: {
  children?: ReactNode;
  className?: string;
}) => {
  return (
    <h1
      className={cx(
        css({
          minW: '0',
          truncate: true,
          textStyle: 'base',
          fontWeight: 'medium',
          md: { textStyle: 'sm' },
        }),
        props.className
      )}
    >
      {props.children}
    </h1>
  );
};

export const PageLayoutContent = (props: {
  noContainer?: boolean;
  children?: ReactNode;
  className?: string;
  containerClassName?: string;
}) => {
  return (
    <div
      className={css({
        position: 'relative',
        display: 'flex',
        flex: '1',
        flexDirection: 'column',
      })}
    >
      <div className={css({ position: 'absolute', inset: '0' })}>
        <ScrollArea className={css({ h: 'full' })}>
          <div
            className={cx(
              css({ display: 'flex', flex: '1', flexDirection: 'column' }),
              props.className
            )}
          >
            {props.noContainer ? (
              props.children
            ) : (
              <PageLayoutContainer
                className={cx(css({ py: '4' }), props.containerClassName)}
              >
                {props.children}
              </PageLayoutContainer>
            )}
          </div>
          <div
            className={css({
              h: 'env(safe-area-inset-bottom)',
              w: 'full',
            })}
          />
        </ScrollArea>
      </div>
    </div>
  );
};

export const PageLayout = (props: {
  children?: ReactNode;
  className?: string;
}) => {
  return (
    <div
      className={cx(
        css({ display: 'flex', flex: '1', flexDirection: 'column' }),
        props.className
      )}
    >
      {props.children}
    </div>
  );
};
