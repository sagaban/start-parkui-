import { LogOutIcon, PenLineIcon } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { css } from 'styled-system/css';

import * as Avatar from '~/components/ui/avatar';
import { Badge } from '~/components/ui/badge';
import { Button } from '~/components/ui/button';
import * as Card from '~/components/ui/card';

import { AccountCardRow } from '~/features/account/account-card-row';
import { ChangeNameDrawer } from '~/features/account/change-name-drawer';
import { authClient } from '~/features/auth/client';
import { ConfirmSignOut } from '~/features/auth/confirm-signout';

export const UserCard = () => {
  const { t } = useTranslation(['auth', 'account']);
  const session = authClient.useSession();
  return (
    <Card.Root className={css({ gap: '0', p: '0' })}>
      <Card.Header
        className={css({
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
          py: '4',
        })}
      >
        <div
          className={css({
            display: 'flex',
            minW: '0',
            alignItems: 'center',
            gap: '3',
          })}
        >
          <Avatar.Root>
            <Avatar.Image
              src={session.data?.user.image ?? undefined}
              alt={session.data?.user.name ?? ''}
            />
            <Avatar.Fallback name={session.data?.user.name ?? ''} />
          </Avatar.Root>
          <div
            className={css({
              display: 'flex',
              minW: '0',
              flexDirection: 'column',
              gap: '0.5',
            })}
          >
            <Card.Title className={css({ truncate: true })}>
              {session.data?.user.name || session.data?.user.email || (
                <span className={css({ textStyle: 'xs', color: 'fg.muted' })}>
                  --
                </span>
              )}
            </Card.Title>
          </div>
        </div>
        <div>
          <ConfirmSignOut>
            <Button size="sm" variant="plain">
              <LogOutIcon />
              {t('auth:signOut.action')}
            </Button>
          </ConfirmSignOut>
        </div>
      </Card.Header>

      <AccountCardRow label={t('account:userCard.name.label')}>
        <ChangeNameDrawer>
          <Button variant="plain" size="sm" className={css({ my: '-1.5' })}>
            <span className={css({ truncate: true })}>
              {session.data?.user.name || (
                <span className={css({ textStyle: 'xs', color: 'fg.muted' })}>
                  --
                </span>
              )}
            </span>
            <PenLineIcon className={css({ w: '3', h: '3' })} />
            <span className={css({ srOnly: true })}>
              {t('account:userCard.name.updateAction')}
            </span>
          </Button>
        </ChangeNameDrawer>
      </AccountCardRow>
      <AccountCardRow label={t('account:userCard.email.label')}>
        <p
          className={css({
            flex: '1',
            truncate: true,
            textUnderlineOffset: '4px',
          })}
        >
          {!session.data?.user.emailVerified && (
            <Badge size="sm" variant="outline" className={css({ me: '2' })}>
              {t('account:userCard.email.notVerified')}
            </Badge>
          )}
          {session.data?.user.email || (
            <span className={css({ textStyle: 'xs', color: 'fg.muted' })}>
              --
            </span>
          )}
        </p>
      </AccountCardRow>
    </Card.Root>
  );
};
