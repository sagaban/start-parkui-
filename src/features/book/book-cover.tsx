import { useTranslation } from 'react-i18next';
import { css, cx } from 'styled-system/css';

import { envClient } from '~/env/client';
import { Book } from '~/features/book/schema';

export const BookCover = (props: {
  book: Partial<Pick<Book, 'title' | 'author' | 'genre' | 'coverId'>>;
  variant?: 'default' | 'tiny';
  className?: string;
}) => {
  const { t } = useTranslation(['book']);

  return (
    <div
      className={cx(
        css({
          containerType: 'inline-size',
          position: 'relative',
          display: 'flex',
          aspectRatio: '2/3',
          flexDirection: 'column',
          justifyContent: 'space-between',
          overflow: 'hidden',
          borderRadius: 'sm',
          bg: 'gray.3',
          p: '[10%]',
          pl: '[16%]',
          color: 'white',
          shadow: '2xl',
        }),
        props.variant === 'tiny' && css({ w: '8', borderRadius: 'xs' }),
        props.className
      )}
      style={
        props.book.coverId
          ? undefined
          : {
              backgroundColor: props.book.genre?.color ?? '#333',
            }
      }
    >
      <div
        className={css({
          position: 'absolute',
          top: '0',
          bottom: '0',
          left: '0',
          zIndex: '10',
          w: '[5%]',
          backgroundImage:
            'linear-gradient(to right, transparent, rgba(0,0,0,0.1))',
          backgroundBlendMode: 'screen',
        })}
      />
      <div
        className={css({
          position: 'absolute',
          top: '0',
          bottom: '0',
          left: '[5%]',
          zIndex: '10',
          w: '[2%]',
          backgroundImage:
            'linear-gradient(to right, transparent, rgba(255,255,255,0.2))',
          backgroundBlendMode: 'screen',
        })}
      />
      <div
        className={css({
          position: 'absolute',
          top: '0',
          bottom: '0',
          left: '[7%]',
          zIndex: '10',
          w: '[2%]',
          backgroundImage:
            'linear-gradient(to right, transparent, rgba(255,255,255,0.2))',
          backgroundBlendMode: 'screen',
        })}
      />
      <div
        className={css({
          position: 'absolute',
          top: '[-12.5%]',
          right: '[-12.5%]',
          zIndex: '10',
          aspectRatio: '1',
          w: '3/4',
          borderRadius: 'full',
          bg: 'rgba(255,255,255,0.4)',
          backgroundBlendMode: 'screen',
          filter: 'blur(24px)',
        })}
      />
      <div
        className={css({
          position: 'absolute',
          bottom: '[-12.5%]',
          left: '[-12.5%]',
          zIndex: '10',
          aspectRatio: '1',
          w: '3/4',
          borderRadius: 'full',
          bg: 'rgba(0,0,0,0.4)',
          backgroundBlendMode: 'screen',
          filter: 'blur(24px)',
        })}
      />
      {!!props.book.coverId && (
        <>
          <img
            alt=""
            className={css({
              position: 'absolute',
              inset: '0',
              h: 'full',
              w: 'full',
              objectFit: 'cover',
            })}
            src={`${envClient.VITE_S3_BUCKET_PUBLIC_URL}/${props.book.coverId}`}
          />
        </>
      )}
      <div
        className={cx(
          css({
            position: 'relative',
            display: 'flex',
            flex: '1',
            flexDirection: 'column',
            justifyContent: 'space-between',
          }),
          !!props.book.coverId && css({ srOnly: true })
        )}
      >
        <h3
          className={cx(
            css({
              textStyle: 'sm',
              lineHeight: 'tight',
              fontWeight: 'bold',
              wordBreak: 'break-word',
            }),
            props.variant === 'tiny' && css({ fontSize: '[2px]' })
          )}
        >
          {props.book.title ?? ''}
        </h3>
        <div className={css({ display: 'flex', flexDirection: 'column' })}>
          {!!props.book.author && (
            <p
              className={cx(
                css({
                  textStyle: 'xs',
                  wordBreak: 'break-word',
                  opacity: '0.6',
                }),
                props.variant === 'tiny' && css({ fontSize: '[1px]' })
              )}
            >
              {t('book:common.byCapitalized')} {props.book.author}
            </p>
          )}
        </div>
      </div>
    </div>
  );
};
