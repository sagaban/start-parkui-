import { css } from 'styled-system/css';

import { Logo } from '~/components/brand/logo';

import { DemoAppSwitch } from '~/features/demo/demo-app-switch';
import { DemoMarketingBento } from '~/features/demo/demo-marketing-bento';
import { DemoWelcome } from '~/features/demo/demo-welcome';
import {
  PageLayout,
  PageLayoutContent,
  PageLayoutTopBar,
} from '~/layout/app/page-layout';

export const PageHome = () => {
  return (
    <PageLayout>
      <PageLayoutTopBar className={css({ md: { display: 'none' } })}>
        <Logo className={css({ mx: 'auto', w: '24' })} />
      </PageLayoutTopBar>
      <PageLayoutContent>
        <div
          className={css({
            display: 'flex',
            flex: '1',
            flexDirection: 'column',
            gap: '4',
          })}
        >
          <DemoWelcome />
          <DemoAppSwitch />
          <DemoMarketingBento />
        </div>
      </PageLayoutContent>
    </PageLayout>
  );
};
