import { CircleAlertIcon, LucideRefreshCw, XIcon } from 'lucide-react';
import { ReactNode } from 'react';
import { useTranslation } from 'react-i18next';
import { css, cx } from 'styled-system/css';

import { Button } from '~/components/ui/button';
import { Skeleton } from '~/components/ui/skeleton';

export const DataList = ({
  className = '',
  ...props
}: React.HTMLAttributes<HTMLDivElement>) => {
  return (
    <div
      className={cx(
        css({
          position: 'relative',
          display: 'flex',
          w: 'full',
          flexDir: 'column',
          overflowX: 'auto',
          overflowY: 'hidden',
          rounded: 'sm',
          borderWidth: '1px',
          bg: 'gray.surface.bg',
        }),
        className
      )}
      {...props}
    />
  );
};

export const DataListRow = ({
  withHover,
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement> & { withHover?: boolean }) => {
  return (
    <div
      className={cx(
        css({
          position: 'relative',
          display: 'flex',
          minW: '0',
          borderBottomWidth: '1px',
          px: '1.5',
          transition: 'colors',
          transitionDuration: '200ms',
          _last: { borderBottomWidth: '0' },
          ...(withHover && {
            _hover: { bg: 'gray.surface.bg.hover' },
          }),
        }),
        className
      )}
      {...props}
    />
  );
};

export const DataListCell = ({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) => {
  return (
    <div
      className={cx(
        css({
          display: 'flex',
          minW: '0',
          flex: '1',
          flexDir: 'column',
          alignItems: 'flex-start',
          justifyContent: 'center',
          px: '1.5',
          py: '2',
        }),
        className
      )}
      {...props}
    />
  );
};

export const DataListTextHeader = ({
  className = '',
  ...props
}: React.HTMLAttributes<HTMLDivElement>) => {
  return (
    <div
      className={cx(
        css({
          textStyle: 'xs',
          fontWeight: 'medium',
          color: 'fg.muted',
        }),
        className
      )}
      {...props}
    />
  );
};

export const DataListText = ({
  className = '',
  ...props
}: React.HTMLAttributes<HTMLDivElement>) => {
  return (
    <div
      className={cx(
        css({ maxW: 'full', truncate: true, textStyle: 'sm' }),
        className
      )}
      {...props}
    />
  );
};

export const DataListLoadingState = () => {
  return (
    <>
      {[1, 0.75, 0.5].map((opacity) => (
        <DataListRow key={opacity} style={{ opacity }}>
          <DataListCell>
            <div
              className={css({
                display: 'flex',
                w: 'full',
                flexDir: 'column',
                gap: '2',
                p: '2',
              })}
            >
              <Skeleton height="2" width="1/3" />
              <Skeleton height="2" width="1/5" />
            </div>
          </DataListCell>
        </DataListRow>
      ))}
    </>
  );
};

export const DataListEmptyState = ({
  children,
  searchTerm,
  className,
}: {
  children?: ReactNode;
  searchTerm?: string;
  className?: string;
}) => {
  const { t } = useTranslation(['components']);
  return (
    <DataListRow className={cx(css({ flex: '1' }), className)}>
      <DataListCell
        className={css({
          flex: '1',
          alignItems: 'center',
          justifyContent: 'center',
          py: '4',
          textStyle: 'sm',
          color: 'fg.muted',
        })}
      >
        {searchTerm ? (
          <div>
            {t('components:datalist.noResultsTitle', {
              searchTerm,
            })}
          </div>
        ) : (
          (children ?? <div>{t('components:datalist.emptyTitle')}</div>)
        )}
      </DataListCell>
    </DataListRow>
  );
};

export const DataListErrorState = ({
  title,
  children,
  retry,
  className,
}: {
  title?: ReactNode;
  children?: ReactNode;
  className?: string;
  retry?: () => void;
}) => {
  const { t } = useTranslation(['components']);
  return (
    <DataListRow className={cx(css({ flex: '1' }), className)}>
      <DataListCell
        className={css({
          display: 'flex',
          flexDir: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          py: '4',
          textAlign: 'center',
        })}
      >
        <div
          className={css({
            display: 'flex',
            w: 'full',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '2',
            textStyle: 'sm',
            fontWeight: 'medium',
          })}
        >
          <CircleAlertIcon
            className={css({ width: '4', height: '4', color: 'fg.muted' })}
          />
          {title ?? t('components:datalist.errorTitle')}
        </div>
        {(children || retry) && (
          <div
            className={css({
              display: 'flex',
              w: 'full',
              flexDir: 'column',
              alignItems: 'center',
              columnGap: '2',
              rowGap: '1',
              color: 'fg.muted',
            })}
          >
            {!!children && (
              <div className={css({ textStyle: 'sm' })}>{children}</div>
            )}
            {!!retry && (
              <Button variant="plain" size="sm" onClick={retry}>
                <LucideRefreshCw />
                {t('components:datalist.retry')}
              </Button>
            )}
          </div>
        )}
      </DataListCell>
    </DataListRow>
  );
};

export const DataListRowResults = (props: {
  children?: ReactNode;
  className?: string;
  withClearButton?: boolean;
  onClear?: () => void;
}) => {
  const { t } = useTranslation(['components']);

  return (
    <DataListRow className={cx(props.className)}>
      <DataListCell className={css({ py: '1', pr: '0' })}>
        <div
          className={css({
            display: 'flex',
            w: 'full',
            alignItems: 'center',
            gap: '1',
          })}
        >
          <DataListText
            className={css({ flex: '1', textStyle: 'xs', color: 'fg.muted' })}
          >
            {props.children}
          </DataListText>
          {!!props.withClearButton && (
            <Button
              variant="plain"
              size="xs"
              onClick={() => {
                props.onClear?.();
              }}
            >
              <XIcon />
              {t('components:datalist.clear')}
            </Button>
          )}
        </div>
      </DataListCell>
    </DataListRow>
  );
};
