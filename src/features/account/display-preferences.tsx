import { useTranslation } from 'react-i18next';
import { css } from 'styled-system/css';

import * as Card from '~/components/ui/card';
import { LocalSwitcher } from '~/components/ui/local-switcher';
import { ThemeSwitcher } from '~/components/ui/theme-switcher';

import { AccountCardRow } from '~/features/account/account-card-row';

export const DisplayPreferences = () => {
  const { t } = useTranslation(['common', 'account']);
  return (
    <Card.Root className={css({ gap: '0', p: '0', overflow: 'visible' })}>
      <Card.Header className={css({ columnGap: '0', py: '4' })}>
        <Card.Title>{t('account:displayPreferences.title')}</Card.Title>
      </Card.Header>
      <AccountCardRow label={t('common:themes.label')}>
        <div className={css({ my: '-2' })}>
          <ThemeSwitcher />
        </div>
      </AccountCardRow>
      <AccountCardRow label={t('common:languages.label')}>
        <div className={css({ my: '-2' })}>
          <LocalSwitcher />
        </div>
      </AccountCardRow>
    </Card.Root>
  );
};
