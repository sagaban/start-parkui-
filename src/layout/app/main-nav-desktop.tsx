import { Link } from '@tanstack/react-router';
import { useTranslation } from 'react-i18next';

import { css } from 'styled-system/css';

import { Logo } from '~/components/brand/logo';

import { MAIN_NAV_LINKS, NavLinkItem } from '~/layout/app/main-nav-config';

export const MainNavDesktop = () => {
  const { t } = useTranslation(['layout']);
  const HEIGHT = 'calc(56px + env(safe-area-inset-top))';
  return (
    <div className={css({ display: 'none', md: { display: 'flex' } })}>
      <div
        style={{
          height: HEIGHT,
        }}
      />
      <header
        className={css({
          position: 'fixed',
          top: '0',
          right: '0',
          left: '0',
          display: 'flex',
          alignItems: 'center',
          borderBottomWidth: '1px',
          borderBottomColor: 'neutral.200',
          bg: 'white',
          pt: 'env(safe-area-inset-top)',
          _dark: {
            borderBottomColor: 'neutral.800',
            bg: 'neutral.900',
          },
        })}
        style={{ height: HEIGHT }}
      >
        <div
          className={css({
            mx: 'auto',
            display: 'flex',
            w: 'full',
            maxW: '4xl',
            alignItems: 'center',
            justifyContent: 'space-between',
            px: '4',
          })}
        >
          <Link to="/app">
            <Logo className={css({ w: '24' })} />
          </Link>
          <nav className={css({ display: 'flex', gap: '0.5' })}>
            {MAIN_NAV_LINKS.map(({ labelTranslationKey, ...item }) => (
              <Item key={item.to} {...item}>
                {t(labelTranslationKey)}
              </Item>
            ))}
          </nav>
        </div>
      </header>
    </div>
  );
};

const Item = ({
  icon: Icon,
  iconActive,
  children,
  ...linkProps
}: NavLinkItem) => {
  const IconActive = iconActive ?? Icon;
  return (
    <Link
      {...linkProps}
      className={css({
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '2',
        borderRadius: 'md',
        px: '2.5',
        py: '2',
        color: 'neutral.500',
        transition: 'all',
        _hover: { bg: 'black/5' },
        _dark: {
          color: 'neutral.400',
          _hover: { bg: 'white/5' },
        },
        '&.active': { color: 'colorPalette.default' },
      })}
    >
      <Icon
        className={css({
          w: '4',
          h: '4',
          opacity: 0.6,
          '.active &': { display: 'none' },
        })}
      />
      <IconActive
        className={css({
          display: 'none',
          w: '4',
          h: '4',
          '.active &': { display: 'block' },
        })}
      />
      <span className={css({ textStyle: 'sm', fontWeight: 'medium' })}>
        {children}
      </span>
    </Link>
  );
};
