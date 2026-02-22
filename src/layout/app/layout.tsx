import { ReactNode, useLayoutEffect } from 'react';
import { css } from 'styled-system/css';
import { create } from 'zustand';

import { MainNavDesktop } from '~/layout/app/main-nav-desktop';
import { MainNavMobile } from '~/layout/app/main-nav-mobile';

export const Layout = (props: { children?: ReactNode }) => {
  const showMainNavDesktop = useShouldShowNavStore(
    (s) => s.mode === 'all' || s.mode === 'desktop-only'
  );
  const showMainNavMobile = useShouldShowNavStore((s) => s.mode === 'all');
  return (
    <div
      className={css({ display: 'flex', flex: '1', flexDirection: 'column' })}
      data-testid="layout-app"
    >
      {showMainNavDesktop && <MainNavDesktop />}
      <div
        className={css({ display: 'flex', flex: '1', flexDirection: 'column' })}
      >
        {props.children}
      </div>
      {showMainNavMobile && <MainNavMobile />}
    </div>
  );
};

type ShouldShowNavMode = 'all' | 'desktop-only' | 'none';

interface ShouldShowNavState {
  mode: ShouldShowNavMode;
  update: (shouldShowNav: ShouldShowNavMode) => void;
}

const useShouldShowNavStore = create<ShouldShowNavState>()((set) => ({
  mode: 'all',
  update: (shouldShowNav) => {
    set({
      mode: shouldShowNav,
    });
  },
}));

export const useShouldShowNav = (shouldShowNav: ShouldShowNavMode) => {
  const update = useShouldShowNavStore((s) => s.update);
  useLayoutEffect(() => {
    update(shouldShowNav);
    return () => update('all');
  }, [update, shouldShowNav]);
};
