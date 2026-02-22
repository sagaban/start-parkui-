import { Link } from '@tanstack/react-router';
import { useTranslation } from 'react-i18next';

import { css } from 'styled-system/css';

import { MAIN_NAV_LINKS, NavLinkItem } from '~/layout/app/main-nav-config';

const HEIGHT = 'calc(64px + env(safe-area-inset-bottom))';

export const MainNavMobile = () => {
  const { t } = useTranslation(['layout']);
  return (
    <div className={css({ md: { display: 'none' } })}>
      <div
        style={{
          height: HEIGHT,
        }}
      />
      <nav
        className={css({
          position: 'fixed',
          right: '0',
          bottom: '0',
          left: '0',
          display: 'flex',
          borderTopWidth: '1px',
          borderTopColor: 'neutral.200',
          bg: 'white',
          px: '4',
          pb: 'env(safe-area-inset-bottom)',
          _dark: {
            borderTopColor: 'neutral.800',
            bg: 'neutral.900',
          },
        })}
        style={{ height: HEIGHT }}
      >
        {MAIN_NAV_LINKS.map(({ labelTranslationKey, ...item }) => (
          <Item key={item.to} {...item}>
            {t(labelTranslationKey)}
          </Item>
        ))}
      </nav>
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
        flex: '1',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        color: 'neutral.500',
        _dark: { color: 'neutral.400' },
        '&.active': { color: 'colorPalette.default' },
      })}
    >
      <Icon
        className={css({
          w: '6',
          h: '6',
          opacity: 0.6,
          '.active &': { display: 'none' },
        })}
      />
      <IconActive
        className={css({
          display: 'none',
          w: '6',
          h: '6',
          '.active &': { display: 'block' },
        })}
      />
      <span className={css({ textStyle: '2xs', fontWeight: 'medium' })}>
        {children}
      </span>
    </Link>
  );
};
