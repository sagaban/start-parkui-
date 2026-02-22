import { Link } from '@tanstack/react-router';
import { ReactNode } from 'react';

import { css } from 'styled-system/css';

import { Logo } from '~/components/brand/logo';
import { LocalSwitcher } from '~/components/ui/local-switcher';
import { ThemeSwitcher } from '~/components/ui/theme-switcher';

import { useMascotState } from '~/features/auth/mascot';

import image from './layout-login-image.jpg';
import mascot from './mascot.png';
import mascotError from './mascot-error.png';

export const LayoutLogin = (props: {
  children?: ReactNode;
  footer?: ReactNode;
}) => {
  const mascotState = useMascotState();
  return (
    <div
      className={css({
        display: 'flex',
        flex: '1',
        bg: 'white',
        pt: 'safe-top',
        pb: 'safe-bottom',
        _dark: { bg: 'neutral.950' },
      })}
      data-testid="layout-login"
    >
      <div
        className={css({
          display: 'flex',
          w: 'full',
          flex: '1',
          flexDirection: 'column',
          gap: '4',
          p: '6',
          mdDown: { overflow: 'hidden' },
          md: { p: '10' },
        })}
      >
        <div
          className={css({
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '4',
          })}
        >
          <Link
            to="/"
            className={css({
              display: 'flex',
              alignItems: 'center',
              gap: '2',
              fontWeight: 'medium',
            })}
          >
            <Logo className={css({ w: '24' })} />
          </Link>
          <div
            className={css({
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'flex-end',
              columnGap: '4',
            })}
          >
            <ThemeSwitcher iconOnly />
            <LocalSwitcher />
          </div>
        </div>
        <div
          className={css({
            display: 'flex',
            flex: '1',
            alignItems: 'center',
            justifyContent: 'center',
          })}
        >
          <div className={css({ w: 'full', maxW: 'xs' })}>{props.children}</div>
        </div>
        {props.footer}
      </div>
      <div
        className={css({
          position: 'relative',
          display: 'none',
          w: 'full',
          flex: '1',
          alignItems: 'center',
          justifyContent: 'center',
          bg: 'muted',
          lg: { display: 'flex' },
        })}
      >
        <img
          src={image}
          alt=""
          className={css({
            position: 'absolute',
            inset: '0',
            w: 'full',
            h: 'full',
            objectFit: 'cover',
          })}
        />
        <img
          src={mascotState === 'error' ? mascotError : mascot}
          alt=""
          className={css({
            animation: 'float-in-space 8s ease-in-out infinite',
            pointerEvents: 'none',
            position: 'absolute',
            top: '1/2',
            left: '1/2',
            w: '52',
            translate: '-50% -50%',
          })}
        />
      </div>
    </div>
  );
};
