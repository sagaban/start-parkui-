import { ReactNode } from 'react';

import { css, cx } from 'styled-system/css';

import { ScrollAreaComposite as ScrollArea } from '~/components/ui/scroll-area';
import { Separator } from '~/components/ui/separator';
import { SidebarTrigger, useSidebar } from '~/components/ui/sidebar';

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
          maxW: '7xl',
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
  containerClassName?: string;
  endActions?: ReactNode;
  startActions?: ReactNode;
}) => {
  const { open, isMobile } = useSidebar();
  return (
    <header
      className={cx(
        css({
          display: 'flex',
          flexShrink: 0,
          alignItems: 'flex-end',
          borderBottomWidth: '1px',
          bg: 'white',
          px: '4',
          _dark: { bg: 'neutral.900' },
        }),
        props.className
      )}
      style={{ height: TOPBAT_HEIGHT }}
    >
      <div
        className={css({
          display: 'flex',
          h: '14',
          minW: '0',
          flex: '1',
          alignItems: 'center',
          gap: '4',
          _rtl: { h: '11' },
        })}
      >
        {(!open ||
          (isMobile && !props.startActions) ||
          !!props.startActions) && (
          <div
            className={css({
              display: 'flex',
              alignItems: 'center',
              gap: '3',
            })}
          >
            {(!open || (isMobile && !props.startActions)) && (
              <>
                <SidebarTrigger className={css({ mx: '-1' })} />
                <Separator orientation="vertical" className={css({ h: '4' })} />
              </>
            )}
            {!!props.startActions && (
              <>
                <div className={css({ mx: '-1' })}>{props.startActions}</div>
                <Separator orientation="vertical" className={css({ h: '4' })} />
              </>
            )}
          </div>
        )}
        <div
          className={cx(
            css({
              display: 'flex',
              minW: '24',
              flex: '1',
              alignItems: 'center',
              gap: '4',
            }),
            props.containerClassName
          )}
        >
          {props.children}
        </div>
        {!!props.endActions && (
          <div
            className={css({
              display: 'flex',
              minW: '0',
              alignItems: 'center',
              gap: '2',
            })}
          >
            {props.endActions}
          </div>
        )}
      </div>
    </header>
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
