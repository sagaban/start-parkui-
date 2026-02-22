import { Link } from '@tanstack/react-router';
import {
  BookOpenIcon,
  ChevronsUpDownIcon,
  CircleUserIcon,
  LogOutIcon,
  MonitorSmartphoneIcon,
  MoonIcon,
  SunIcon,
  SunMoonIcon,
} from 'lucide-react';
import { useTheme } from 'next-themes';
import { useTranslation } from 'react-i18next';
import { css } from 'styled-system/css';
import { match } from 'ts-pattern';

import * as Avatar from '~/components/ui/avatar';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuItemIndicator,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuPositioner,
  DropdownMenuTrigger,
} from '~/components/ui/dropdown-menu';
import {
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from '~/components/ui/sidebar';
import { themes } from '~/components/ui/theme-switcher';

import { useDisclosure } from '~/hooks/use-disclosure';

import { authClient } from '~/features/auth/client';
import { ConfirmSignOut } from '~/features/auth/confirm-signout';
import { WithPermissions } from '~/features/auth/with-permission';
import { BuildInfoDrawer } from '~/features/build-info/build-info-drawer';
import { BuildInfoVersion } from '~/features/build-info/build-info-version';

export function NavUser() {
  const { t } = useTranslation(['common', 'auth', 'layout']);
  const { isMobile } = useSidebar();
  const session = authClient.useSession();
  const { setOpenMobile } = useSidebar();
  const { theme, setTheme } = useTheme();
  const buildInfoDrawer = useDisclosure();
  const signOutDrawer = useDisclosure();

  const user = {
    avatar: session.data?.user.image ?? undefined,
    name: session.data?.user.name,
    email: session.data?.user.email,
  };

  return (
    <SidebarMenu>
      <SidebarMenuItem>
        <DropdownMenu
          positioning={{
            placement: isMobile ? 'bottom-end' : 'right-end',
            offset: { mainAxis: 4 },
            strategy: 'fixed',
          }}
        >
          <DropdownMenuTrigger asChild>
            <SidebarMenuButton
              size="lg"
              className={css({
                _open: {
                  bg: 'gray.a3',
                  color: 'gray.12',
                },
              })}
            >
              <Avatar.Root className={css({ w: '8', h: '8' })}>
                <Avatar.Image src={user.avatar} alt={user.name} />
                <Avatar.Fallback name={user.name ?? ''} />
              </Avatar.Root>
              <div
                className={css({
                  display: 'grid',
                  flex: '1',
                  textAlign: 'left',
                  textStyle: 'sm',
                  lineHeight: 'tight',
                })}
              >
                <span
                  className={css({ truncate: true, fontWeight: 'semibold' })}
                >
                  {user.name}
                </span>
              </div>
              <ChevronsUpDownIcon
                className={css({ ml: 'auto', w: '4', h: '4' })}
              />
            </SidebarMenuButton>
          </DropdownMenuTrigger>
          <DropdownMenuPositioner>
            <DropdownMenuContent
              className={css({ minW: '56', maxH: 'none', borderRadius: 'lg' })}
            >
              <DropdownMenuGroup>
                <DropdownMenuLabel
                  className={css({ p: '0', fontWeight: 'normal' })}
                >
                  <div
                    className={css({
                      display: 'flex',
                      alignItems: 'center',
                      gap: '2',
                      px: '1',
                      py: '1.5',
                      textAlign: 'left',
                      textStyle: 'sm',
                    })}
                  >
                    <Avatar.Root className={css({ w: '8', h: '8' })}>
                      <Avatar.Image src={user.avatar} alt={user.name} />
                      <Avatar.Fallback name={user.name ?? ''} />
                    </Avatar.Root>
                    <div
                      className={css({
                        display: 'grid',
                        flex: '1',
                        textAlign: 'left',
                        textStyle: 'sm',
                        lineHeight: 'tight',
                      })}
                    >
                      <span
                        className={css({
                          truncate: true,
                          fontWeight: 'semibold',
                        })}
                      >
                        {user.name}
                      </span>
                      <span
                        className={css({
                          truncate: true,
                          textStyle: 'xs',
                          color: 'fg.muted',
                        })}
                      >
                        {user.email}
                      </span>
                    </div>
                  </div>
                </DropdownMenuLabel>
              </DropdownMenuGroup>
              <DropdownMenuSeparator />
              <DropdownMenuGroup>
                <DropdownMenuItem value="account" asChild>
                  <Link
                    to="/manager/account"
                    onClick={() => setOpenMobile(false)}
                  >
                    <CircleUserIcon />
                    {t('layout:nav.account')}
                  </Link>
                </DropdownMenuItem>
              </DropdownMenuGroup>
              <DropdownMenuSeparator />
              <DropdownMenuRadioGroup
                value={theme}
                onValueChange={(details) => setTheme(details.value)}
              >
                {themes.map((item) => (
                  <DropdownMenuRadioItem key={item} value={item}>
                    {match(item)
                      .with('system', () => (
                        <SunMoonIcon className={css({ color: 'fg.muted' })} />
                      ))
                      .with('light', () => (
                        <SunIcon className={css({ color: 'fg.muted' })} />
                      ))
                      .with('dark', () => (
                        <MoonIcon className={css({ color: 'fg.muted' })} />
                      ))
                      .exhaustive()}
                    {t(`common:themes.values.${item}`)}
                    <DropdownMenuItemIndicator />
                  </DropdownMenuRadioItem>
                ))}
              </DropdownMenuRadioGroup>
              <DropdownMenuSeparator />
              <DropdownMenuGroup>
                <WithPermissions
                  permissions={[
                    {
                      apps: ['app'],
                    },
                  ]}
                >
                  <DropdownMenuItem value="open-app" asChild>
                    <Link to="/app">
                      <MonitorSmartphoneIcon />
                      {t('layout:nav.openApp')}
                    </Link>
                  </DropdownMenuItem>
                </WithPermissions>
                <DropdownMenuItem value="api-docs" asChild>
                  <a
                    href="/api/openapi/app"
                    target="_blank"
                    rel="noreferrer noopener"
                  >
                    <BookOpenIcon />
                    {t('layout:nav.apiDocumentation')}
                  </a>
                </DropdownMenuItem>
              </DropdownMenuGroup>
              <DropdownMenuSeparator />
              <DropdownMenuItem value="sign-out" onClick={signOutDrawer.open}>
                <LogOutIcon />
                {t('auth:signOut.action')}
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem
                value="build-info"
                onClick={buildInfoDrawer.open}
                className={css({
                  py: '1',
                  textStyle: 'xs',
                  color: 'fg.muted',
                })}
              >
                <BuildInfoVersion />
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenuPositioner>
        </DropdownMenu>
        <ConfirmSignOut
          open={signOutDrawer.isOpen}
          onClose={signOutDrawer.close}
        />
        <BuildInfoDrawer
          open={buildInfoDrawer.isOpen}
          onClose={buildInfoDrawer.close}
        />
      </SidebarMenuItem>
    </SidebarMenu>
  );
}
