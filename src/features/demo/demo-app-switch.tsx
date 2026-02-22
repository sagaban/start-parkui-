import { Link, useMatchRoute } from '@tanstack/react-router';
import { ArrowRightIcon } from 'lucide-react';
import { useTranslation } from 'react-i18next';

import { css, cx } from 'styled-system/css';

import { Badge } from '~/components/ui/badge';
import { Button } from '~/components/ui/button';
import * as Card from '~/components/ui/card';

import { authClient } from '~/features/auth/client';
import { Role } from '~/features/auth/permissions';

export const DemoAppSwitch = () => {
  const { t } = useTranslation(['demo']);
  const session = authClient.useSession();
  const userRole = session.data?.user.role;
  const matchRoute = useMatchRoute();
  const currentApp = matchRoute({ to: '/manager', fuzzy: true })
    ? 'manager'
    : 'app';

  const hasAppAccess = authClient.admin.checkRolePermission({
    role: userRole as Role,
    permission: {
      apps: ['app'],
    },
  });

  const hasManagerAccess = authClient.admin.checkRolePermission({
    role: userRole as Role,
    permission: {
      apps: ['manager'],
    },
  });

  return (
    <div
      className={css({
        display: 'flex',
        gap: '4',
        smDown: { flexDirection: 'column' },
      })}
    >
      <Link
        to="/app"
        className={css({ display: 'flex', flex: '1', flexDirection: 'column' })}
        disabled={!hasAppAccess}
      >
        <Card.Root
          className={cx(
            css({ flex: '1' }),
            currentApp === 'app' &&
              css({
                ringWidth: '2',
                ringColor: 'colorPalette.default',
                ringOffset: '2',
              }),
            !hasAppAccess && css({ cursor: 'not-allowed' })
          )}
        >
          <Card.Header>
            <div
              className={css({
                display: 'flex',
                alignItems: 'center',
                gap: '2',
              })}
            >
              <Card.Title>{t('demo:appSwitch.app.title')}</Card.Title>
              {currentApp === 'app' && (
                <Badge size="sm">{t('demo:appSwitch.youAreHere')}</Badge>
              )}
              {!hasAppAccess && (
                <Badge size="sm" variant="outline">
                  {t('demo:appSwitch.noAccess')}
                </Badge>
              )}
            </div>
            {currentApp !== 'app' && hasAppAccess && (
              <div className={css({ m: '-2' })}>
                <Button variant="plain" size="sm" asChild>
                  <div>
                    {t('demo:appSwitch.app.goTo')}
                    <ArrowRightIcon />
                  </div>
                </Button>
              </div>
            )}
          </Card.Header>
          <Card.Body>
            <Card.Description>
              {t('demo:appSwitch.app.description')}
            </Card.Description>
          </Card.Body>
        </Card.Root>
      </Link>
      <Link
        to="/manager"
        className={css({ display: 'flex', flex: '1', flexDirection: 'column' })}
        disabled={!hasManagerAccess}
      >
        <Card.Root
          className={cx(
            css({ flex: '1' }),
            currentApp === 'manager' &&
              css({
                ringWidth: '2',
                ringColor: 'colorPalette.default',
                ringOffset: '2',
              }),
            !hasManagerAccess && css({ cursor: 'not-allowed' })
          )}
        >
          <Card.Header>
            <div
              className={css({
                display: 'flex',
                alignItems: 'center',
                gap: '2',
              })}
            >
              <Card.Title>{t('demo:appSwitch.manager.title')}</Card.Title>
              {currentApp === 'manager' && (
                <Badge size="sm">{t('demo:appSwitch.youAreHere')}</Badge>
              )}
              {!hasManagerAccess && (
                <Badge size="sm" variant="outline">
                  {t('demo:appSwitch.noAccess')}
                </Badge>
              )}
            </div>

            {currentApp !== 'manager' && hasManagerAccess && (
              <div className={css({ m: '-2' })}>
                <Button variant="plain" size="sm" asChild>
                  <div>
                    {t('demo:appSwitch.manager.goTo')}
                    <ArrowRightIcon />
                  </div>
                </Button>
              </div>
            )}
          </Card.Header>
          <Card.Body>
            <Card.Description>
              {t('demo:appSwitch.manager.description')}
            </Card.Description>
          </Card.Body>
        </Card.Root>
      </Link>
    </div>
  );
};
