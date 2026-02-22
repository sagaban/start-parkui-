import { Link } from '@tanstack/react-router';
import {
  LayoutDashboardIcon,
  PanelLeftIcon,
  UsersIcon,
  XIcon,
} from 'lucide-react';
import { ReactNode } from 'react';
import { useTranslation } from 'react-i18next';

import { css } from 'styled-system/css';

import { Logo } from '~/components/brand/logo';
import { IconBookOpen } from '~/components/icons/generated';
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarTrigger,
} from '~/components/ui/sidebar';

import { WithPermissions } from '~/features/auth/with-permission';
import { NavUser } from '~/layout/manager/nav-user';

export const NavSidebar = (props: { children?: ReactNode }) => {
  const { t } = useTranslation(['layout']);
  return (
    <SidebarProvider>
      <Sidebar>
        <SidebarHeader>
          <div className={css({ display: 'flex', alignItems: 'center' })}>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton className={css({ h: 'auto' })} asChild>
                  <Link to="/manager">
                    <span>
                      <Logo
                        className={css({
                          w: '24',
                          '[data-collapsible=icon] &': { w: '18' },
                        })}
                      />
                    </span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
            <SidebarTrigger
              className={css({
                '[data-collapsible=icon] &': { display: 'none' },
              })}
              icon={
                <>
                  <XIcon className={css({ md: { display: 'none' } })} />
                  <PanelLeftIcon
                    className={css({
                      display: 'none',
                      md: { display: 'block' },
                      _rtl: { rotate: '180deg' },
                    })}
                  />
                </>
              }
            />
          </div>
        </SidebarHeader>
        <SidebarContent>
          <SidebarGroup>
            <SidebarGroupLabel>{t('layout:nav.application')}</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                <SidebarMenuItem>
                  <Link to="/manager/dashboard">
                    {({ isActive }) => (
                      <SidebarMenuButton isActive={isActive}>
                        <LayoutDashboardIcon />
                        <span>{t('layout:nav.dashboard')}</span>
                      </SidebarMenuButton>
                    )}
                  </Link>
                </SidebarMenuItem>
                <SidebarMenuItem>
                  <Link to="/manager/books">
                    {({ isActive }) => (
                      <SidebarMenuButton isActive={isActive}>
                        <IconBookOpen />
                        <span>{t('layout:nav.books')}</span>
                      </SidebarMenuButton>
                    )}
                  </Link>
                </SidebarMenuItem>
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
          <WithPermissions
            permissions={[
              {
                user: ['list'],
              },
            ]}
          >
            <SidebarGroup>
              <SidebarGroupLabel>
                {t('layout:nav.configuration')}
              </SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenu>
                  <SidebarMenuItem>
                    <Link to="/manager/users">
                      {({ isActive }) => (
                        <SidebarMenuButton isActive={isActive}>
                          <UsersIcon />
                          <span>{t('layout:nav.users')}</span>
                        </SidebarMenuButton>
                      )}
                    </Link>
                  </SidebarMenuItem>
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
          </WithPermissions>
        </SidebarContent>
        <SidebarFooter>
          <NavUser />
        </SidebarFooter>
      </Sidebar>
      <SidebarInset>{props.children}</SidebarInset>
    </SidebarProvider>
  );
};
