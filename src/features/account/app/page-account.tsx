import { useTranslation } from 'react-i18next';

import { css } from 'styled-system/css';

import { Button } from '~/components/ui/button';

import { DisplayPreferences } from '~/features/account/display-preferences';
import { UserCard } from '~/features/account/user-card';
import { BuildInfoDrawer } from '~/features/build-info/build-info-drawer';
import { BuildInfoVersion } from '~/features/build-info/build-info-version';
import {
  PageLayout,
  PageLayoutContent,
  PageLayoutTopBar,
} from '~/layout/app/page-layout';

export const PageAccount = () => {
  const { t } = useTranslation(['account']);

  return (
    <PageLayout>
      <PageLayoutTopBar>
        <h1
          className={css({
            textStyle: 'base',
            fontWeight: 'medium',
            md: { textStyle: 'sm' },
          })}
        >
          {t('account:title')}
        </h1>
      </PageLayoutTopBar>
      <PageLayoutContent>
        <div
          className={css({
            display: 'flex',
            flexDirection: 'column',
            gap: '4',
          })}
        >
          <UserCard />
          <DisplayPreferences />
          <BuildInfoDrawer>
            <Button
              variant="plain"
              size="xs"
              className={css({ opacity: '0.6' })}
            >
              <BuildInfoVersion />
            </Button>
          </BuildInfoDrawer>
        </div>
      </PageLayoutContent>
    </PageLayout>
  );
};
