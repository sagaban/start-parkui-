import { ReactNode } from 'react';
import { css } from 'styled-system/css';

import { NavSidebar } from '~/layout/manager/nav-sidebar';

export const Layout = (props: { children?: ReactNode }) => {
  return (
    <div
      className={css({ display: 'flex', flex: '1', flexDirection: 'column' })}
      data-testid="layout-manager"
    >
      <NavSidebar>{props.children}</NavSidebar>
    </div>
  );
};
