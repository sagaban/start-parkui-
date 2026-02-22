import { HomeIcon, Undo2Icon } from 'lucide-react';
import { ReactNode } from 'react';
import { useTranslation } from 'react-i18next';
import { css } from 'styled-system/css';

import { Button } from '~/components/ui/button';
import { Separator } from '~/components/ui/separator';

type ErrorCode =
  | '403'
  | '404'
  | 'error-boundary'
  | 'unknown-server-error'
  | 'unknown-auth-error'
  | 'unknown';

export const PageError = (props: {
  type: ErrorCode;
  title?: ReactNode;
  message?: ReactNode;
  children?: ReactNode;
  errorCode?: string;
}) => {
  const { t } = useTranslation(['components']);

  return (
    <div
      className={css({
        display: 'flex',
        minW: '0',
        flex: '1',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '6',
        p: '4',
      })}
    >
      <div
        className={css({
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          columnGap: '4',
          rowGap: '1',
          textAlign: 'center',
          md: { flexDirection: 'row' },
        })}
      >
        <h1
          className={css({
            textStyle: '2xl',
            lineHeight: 'tight',
            fontWeight: 'bold',
            md: { textAlign: 'right', textStyle: 'lg' },
          })}
        >
          {props.title ??
            t(`components:pageError.${props.type}.title` as const)}
        </h1>
        <Separator
          orientation="vertical"
          className={css({ display: 'none', h: '8', md: { display: 'block' } })}
        />

        <p
          className={css({
            textStyle: 'sm',
            color: 'fg.muted',
            md: { textAlign: 'left' },
          })}
        >
          {props.message ??
            t(`components:pageError.${props.type}.message` as const)}
        </p>
      </div>

      <div
        className={css({
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'center',
          columnGap: '4',
        })}
      >
        {props.children ?? (
          <>
            <PageErrorButtonBack />
            <PageErrorButtonHome />
          </>
        )}
      </div>
      <div
        className={css({
          pt: '4',
          fontFamily: 'mono',
          textStyle: 'xs',
          color: 'fg.muted',
          textTransform: 'uppercase',
          opacity: 0.6,
        })}
      >
        {props.errorCode ?? props.type}
      </div>
    </div>
  );
};

export const PageErrorButtonBack = () => {
  const { t } = useTranslation(['components']);
  return (
    <Button
      variant="plain"
      className={css({ color: 'fg.muted' })}
      onClick={(e) => {
        e.preventDefault();
        window.history.back();
      }}
      asChild
    >
      <a href="/">
        <Undo2Icon className={css({ opacity: 0.6 })} />
        {t('components:pageError.goBack')}
      </a>
    </Button>
  );
};
export const PageErrorButtonHome = () => {
  const { t } = useTranslation(['components']);
  return (
    <Button variant="plain" className={css({ color: 'fg.muted' })} asChild>
      <a href="/">
        <HomeIcon className={css({ opacity: 0.6 })} />
        {t('components:pageError.goHome')}
      </a>
    </Button>
  );
};
