import { useRouter } from '@tanstack/react-router';
import { PanelLeftIcon } from 'lucide-react';
import * as React from 'react';
import { useTranslation } from 'react-i18next';
import { css, cva } from 'styled-system/css';

import { cn } from '~/lib/utils/cn';
import { useIsMobile } from '~/hooks/use-mobile';

import { Button } from '~/components/ui/button';
import { Input } from '~/components/ui/input';
import { Separator } from '~/components/ui/separator';
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from '~/components/ui/sheet';
import { Skeleton } from '~/components/ui/skeleton';
import { Slot } from '~/components/ui/slot';
import { Tooltip } from '~/components/ui/tooltip';

const SIDEBAR_BREAKPOINT = 768;
const SIDEBAR_COOKIE_NAME = 'sidebar_state';
const SIDEBAR_COOKIE_MAX_AGE = 60 * 60 * 24 * 7;
const SIDEBAR_WIDTH = '16rem';
const SIDEBAR_WIDTH_MOBILE = '18rem';
const SIDEBAR_WIDTH_ICON = '3rem';
const SIDEBAR_KEYBOARD_SHORTCUT = 'b';

type SidebarContextProps = {
  state: 'expanded' | 'collapsed';
  open: boolean;
  setOpen: (open: boolean) => void;
  openMobile: boolean;
  setOpenMobile: (open: boolean) => void;
  isMobile: boolean;
  toggleSidebar: () => void;
};

const SidebarContext = React.createContext<SidebarContextProps | null>(null);

function useSidebar() {
  const context = React.use(SidebarContext);
  if (!context) {
    throw new Error('useSidebar must be used within a SidebarProvider.');
  }

  return context;
}

const sidebarProviderClass = css({
  display: 'flex',
  w: 'full',
  flex: '1',
  flexDirection: 'row',
  '&:has([data-variant=inset])': {
    bg: 'gray.1',
    _dark: { bg: 'gray.2' },
  },
});

function SidebarProvider({
  defaultOpen = true,
  open: openProp,
  onOpenChange: setOpenProp,
  className,
  style,
  children,
  ...props
}: React.ComponentProps<'div'> & {
  defaultOpen?: boolean;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
}) {
  const isMobile = useIsMobile(SIDEBAR_BREAKPOINT);
  const [openMobile, setOpenMobile] = React.useState(false);

  // This is the internal state of the sidebar.
  // We use openProp and setOpenProp for control from outside the component.
  // eslint-disable-next-line @eslint-react/naming-convention/use-state
  const [_open, _setOpen] = React.useState(defaultOpen);
  const open = openProp ?? _open;
  const setOpen = React.useCallback(
    (value: boolean | ((value: boolean) => boolean)) => {
      const openState = typeof value === 'function' ? value(open) : value;
      if (setOpenProp) {
        setOpenProp(openState);
      } else {
        _setOpen(openState);
      }

      // This sets the cookie to keep the sidebar state.
      document.cookie = `${SIDEBAR_COOKIE_NAME}=${openState}; path=/; max-age=${SIDEBAR_COOKIE_MAX_AGE}`;
    },
    [setOpenProp, open]
  );

  // Helper to toggle the sidebar.
  const toggleSidebar = React.useCallback(() => {
    return isMobile ? setOpenMobile((open) => !open) : setOpen((open) => !open);
  }, [isMobile, setOpen, setOpenMobile]);

  // Adds a keyboard shortcut to toggle the sidebar.
  React.useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (
        event.key === SIDEBAR_KEYBOARD_SHORTCUT &&
        (event.metaKey || event.ctrlKey)
      ) {
        event.preventDefault();
        toggleSidebar();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [toggleSidebar]);

  // We add a state so that we can do data-state="expanded" or "collapsed".
  const state = open ? 'expanded' : 'collapsed';

  const contextValue = React.useMemo<SidebarContextProps>(
    () => ({
      state,
      open,
      setOpen,
      isMobile,
      openMobile,
      setOpenMobile,
      toggleSidebar,
    }),
    [state, open, setOpen, isMobile, openMobile, setOpenMobile, toggleSidebar]
  );

  return (
    <SidebarContext value={contextValue}>
      <div
        data-slot="sidebar-wrapper"
        style={
          {
            '--sidebar-width': SIDEBAR_WIDTH,
            '--sidebar-width-icon': SIDEBAR_WIDTH_ICON,
            ...style,
          } as React.CSSProperties
        }
        className={cn(sidebarProviderClass, className)}
        {...props}
      >
        {children}
      </div>
    </SidebarContext>
  );
}

const sidebarNoneClass = css({
  display: 'flex',
  h: 'full',
  w: 'var(--sidebar-width)',
  flexDirection: 'column',
  bg: 'gray.1',
  _dark: { bg: 'gray.2' },
  color: 'gray.12',
});

const sidebarMobileContentClass = css({
  w: 'var(--sidebar-width)',
  bg: 'gray.1',
  _dark: { bg: 'gray.2' },
  p: '0',
  pt: 'env(safe-area-inset-top)',
  pb: 'env(safe-area-inset-bottom)',
  color: 'gray.12',
  '& > button': { display: 'none' },
});

const sidebarMobileInnerClass = css({
  display: 'flex',
  h: 'full',
  w: 'full',
  flexDirection: 'column',
});

const sidebarOuterClass = css({
  color: 'gray.12',
  display: 'none',
  md: { display: 'block' },
});

const sidebarGapBaseClass = css({
  position: 'relative',
  w: 'var(--sidebar-width)',
  bg: 'transparent',
  transition: 'width 200ms linear',
  _sidebarCollapsibleOffcanvas: { w: '0' },
  _sidebarSideRight: { transform: 'rotate(180deg)' },
});

const sidebarGapFloatingIconClass = css({
  _sidebarCollapsibleIcon: {
    w: 'calc(var(--sidebar-width-icon) + token(spacing.4))',
  },
});

const sidebarGapDefaultIconClass = css({
  _sidebarCollapsibleIcon: { w: 'var(--sidebar-width-icon)' },
});

const sidebarContainerBaseClass = css({
  position: 'fixed',
  insetY: '0',
  zIndex: 10,
  display: 'none',
  h: 'full',
  w: 'var(--sidebar-width)',
  transition: 'left 200ms linear, right 200ms linear, width 200ms linear',
  md: { display: 'flex' },
});

const sidebarContainerLeftClass = css({
  insetStart: '0',
  _sidebarCollapsibleOffcanvas: {
    insetStart: 'calc(var(--sidebar-width) * -1)',
  },
});

const sidebarContainerRightClass = css({
  insetEnd: '0',
  _sidebarCollapsibleOffcanvas: { insetEnd: 'calc(var(--sidebar-width) * -1)' },
});

const sidebarContainerFloatingClass = css({
  p: '2',
  _sidebarCollapsibleIcon: {
    w: 'calc(var(--sidebar-width-icon) + token(spacing.4) + 2px)',
  },
});

const sidebarContainerDefaultClass = css({
  _sidebarCollapsibleIcon: { w: 'var(--sidebar-width-icon)' },
  _sidebarSideLeft: { borderInlineEnd: '1px solid var(--colors-gray-4)' },
  _sidebarSideRight: { borderInlineStart: '1px solid var(--colors-gray-4)' },
});

const sidebarInnerClass = css({
  display: 'flex',
  h: 'full',
  w: 'full',
  flexDirection: 'column',
  bg: 'gray.1',
  _dark: { bg: 'gray.2' },
  _sidebarVariantFloating: {
    rounded: 'lg',
    border: '1px solid var(--colors-gray-4)',
    shadow: 'sm',
  },
});

function Sidebar({
  side = 'left',
  variant = 'sidebar',
  collapsible = 'offcanvas',
  className,
  children,
  ...props
}: React.ComponentProps<'div'> & {
  side?: 'left' | 'right';
  variant?: 'sidebar' | 'floating' | 'inset';
  collapsible?: 'offcanvas' | 'icon' | 'none';
}) {
  const { t } = useTranslation(['components']);
  const { isMobile, state, openMobile, setOpenMobile } = useSidebar();
  const router = useRouter();

  React.useEffect(() => {
    const unsub = router?.subscribe('onBeforeRouteMount', () => {
      setOpenMobile(false);
    });

    return () => unsub?.();
  });

  React.useEffect(() => {
    return () => {
      //@ts-expect-error Remove the 'pointer-events: none' from the sidebar
      document.body.style.pointerEvents = null;
    };
  }, []);

  if (collapsible === 'none') {
    return (
      <div
        data-slot="sidebar"
        className={cn(sidebarNoneClass, className)}
        {...props}
      >
        {children}
      </div>
    );
  }

  if (isMobile) {
    const placement = side === 'left' ? 'start' : 'end';
    return (
      <Sheet
        open={openMobile}
        onOpenChange={(details) => setOpenMobile(details.open)}
        placement={placement}
      >
        <SheetContent
          data-sidebar="sidebar"
          data-slot="sidebar"
          data-mobile="true"
          className={sidebarMobileContentClass}
          style={
            {
              '--sidebar-width': SIDEBAR_WIDTH_MOBILE,
            } as React.CSSProperties
          }
          side={side}
        >
          <SheetHeader className={css({ srOnly: true })}>
            <SheetTitle>{t('components:sidebar.title')}</SheetTitle>
            <SheetDescription></SheetDescription>
          </SheetHeader>
          <div className={sidebarMobileInnerClass}>{children}</div>
        </SheetContent>
      </Sheet>
    );
  }

  const isFloatingOrInset = variant === 'floating' || variant === 'inset';

  return (
    <div
      className={sidebarOuterClass}
      data-state={state}
      data-collapsible={state === 'collapsed' ? collapsible : ''}
      data-variant={variant}
      data-side={side}
      data-slot="sidebar"
    >
      {/* This is what handles the sidebar gap on desktop */}
      <div
        data-slot="sidebar-gap"
        className={cn(
          sidebarGapBaseClass,
          isFloatingOrInset
            ? sidebarGapFloatingIconClass
            : sidebarGapDefaultIconClass
        )}
      />
      <div
        data-slot="sidebar-container"
        className={cn(
          sidebarContainerBaseClass,
          side === 'left'
            ? sidebarContainerLeftClass
            : sidebarContainerRightClass,
          isFloatingOrInset
            ? sidebarContainerFloatingClass
            : sidebarContainerDefaultClass,
          className
        )}
        {...props}
      >
        <div
          data-sidebar="sidebar"
          data-slot="sidebar-inner"
          className={sidebarInnerClass}
        >
          {children}
        </div>
      </div>
    </div>
  );
}

const sidebarTriggerIconClass = css({
  _rtl: { rotate: '180deg' },
});

const srOnlyClass = css({ srOnly: true });

function SidebarTrigger({
  className,
  onClick,
  icon,
  ...props
}: React.ComponentProps<typeof Button> & {
  icon?: React.ReactNode;
}) {
  const { t } = useTranslation(['components']);
  const { toggleSidebar } = useSidebar();

  return (
    <Button
      data-sidebar="trigger"
      data-slot="sidebar-trigger"
      variant="subtle"
      size="xs"
      className={className}
      onClick={(event) => {
        onClick?.(event);
        toggleSidebar();
      }}
      {...props}
    >
      {icon ?? <PanelLeftIcon className={sidebarTriggerIconClass} />}
      <span className={srOnlyClass}>{t('components:sidebar.toggle')}</span>
    </Button>
  );
}

const sidebarRailClass = css({
  position: 'absolute',
  insetY: '0',
  zIndex: 20,
  display: 'none',
  w: '4',
  transform: 'translateX(-50%)',
  transition: 'all',
  transitionTimingFunction: 'linear',
  _sidebarSideLeft: { right: '-4' },
  _sidebarSideRight: { left: '0' },
  _after: {
    content: '""',
    position: 'absolute',
    insetY: '0',
    left: '50%',
    w: '2px',
  },
  _hover: {
    _after: { bg: 'gray.4' },
  },
  sm: { display: 'flex' },
  '[data-side=left] &': { cursor: 'w-resize' },
  '[data-side=right] &': { cursor: 'e-resize' },
  '[data-side=left][data-state=collapsed] &': { cursor: 'e-resize' },
  '[data-side=right][data-state=collapsed] &': { cursor: 'w-resize' },
  _sidebarCollapsibleOffcanvas: {
    transform: 'translateX(0)',
    _after: { left: '100%' },
    _hover: { bg: 'gray.1', _dark: { bg: 'gray.2' } },
  },
  '[data-side=left][data-collapsible=offcanvas] &': { right: '-2' },
  '[data-side=right][data-collapsible=offcanvas] &': { left: '-2' },
});

function SidebarRail({ className, ...props }: React.ComponentProps<'button'>) {
  const { toggleSidebar } = useSidebar();

  return (
    <button
      type="button"
      data-sidebar="rail"
      data-slot="sidebar-rail"
      aria-label="Toggle Sidebar"
      tabIndex={-1}
      onClick={toggleSidebar}
      title="Toggle Sidebar"
      className={cn(sidebarRailClass, className)}
      {...props}
    />
  );
}

const sidebarInsetClass = css({
  position: 'relative',
  display: 'flex',
  w: 'full',
  flex: '1',
  flexDirection: 'column',
  md: {
    '[data-variant=inset] ~ &': {
      m: '2',
      ml: '0',
      rounded: 'xl',
      shadow: 'sm',
    },
    '[data-variant=inset][data-state=collapsed] ~ &': {
      ml: '2',
    },
  },
});

function SidebarInset({ className, ...props }: React.ComponentProps<'main'>) {
  return (
    <main
      data-slot="sidebar-inset"
      className={cn(sidebarInsetClass, className)}
      {...props}
    />
  );
}

const sidebarInputClass = css({
  h: '8',
  w: 'full',
  bg: 'gray.1',
  shadow: 'none',
});

function SidebarInput({
  className,
  ...props
}: React.ComponentProps<typeof Input>) {
  return (
    <Input
      data-slot="sidebar-input"
      data-sidebar="input"
      className={cn(sidebarInputClass, className)}
      {...props}
    />
  );
}

const sidebarHeaderClass = css({
  display: 'flex',
  flexDirection: 'column',
  gap: '2',
  p: '2',
});

function SidebarHeader({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="sidebar-header"
      data-sidebar="header"
      className={cn(sidebarHeaderClass, className)}
      {...props}
    />
  );
}

const sidebarFooterClass = css({
  display: 'flex',
  flexDirection: 'column',
  gap: '2',
  p: '2',
});

function SidebarFooter({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="sidebar-footer"
      data-sidebar="footer"
      className={cn(sidebarFooterClass, className)}
      {...props}
    />
  );
}

const sidebarSeparatorClass = css({
  mx: '2',
  w: 'auto',
  bg: 'gray.4',
});

function SidebarSeparator({
  className,
  ...props
}: React.ComponentProps<typeof Separator>) {
  return (
    <Separator
      data-slot="sidebar-separator"
      data-sidebar="separator"
      className={cn(sidebarSeparatorClass, className)}
      {...props}
    />
  );
}

const sidebarContentClass = css({
  display: 'flex',
  minH: '0',
  flex: '1',
  flexDirection: 'column',
  gap: '2',
  overflow: 'auto',
  _sidebarCollapsibleIcon: { overflow: 'hidden' },
});

function SidebarContent({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="sidebar-content"
      data-sidebar="content"
      className={cn(sidebarContentClass, className)}
      {...props}
    />
  );
}

const sidebarGroupClass = css({
  position: 'relative',
  display: 'flex',
  w: 'full',
  minW: '0',
  flexDirection: 'column',
  px: '2',
});

function SidebarGroup({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="sidebar-group"
      data-sidebar="group"
      className={cn(sidebarGroupClass, className)}
      {...props}
    />
  );
}

const sidebarGroupLabelClass = css({
  display: 'flex',
  h: '8',
  flexShrink: 0,
  alignItems: 'center',
  rounded: 'md',
  px: '2',
  textStyle: 'xs',
  fontWeight: 'medium',
  color: 'gray.12/70',
  ringColor: 'gray.4',
  outline: 'none',
  transition: 'margin 200ms linear, opacity 200ms linear',
  _focusVisible: { ringWidth: '2' },
  '& > svg': { boxSize: '4', flexShrink: 0 },
  _sidebarCollapsibleIcon: {
    pointerEvents: 'none',
    mt: '-8',
    opacity: 0,
  },
});

function SidebarGroupLabel({
  className,
  asChild = false,
  children,
  ...props
}: React.ComponentProps<'div'> & { asChild?: boolean }) {
  const labelClass = cn(sidebarGroupLabelClass, className);
  if (asChild) {
    return (
      <Slot
        asChild
        data-slot="sidebar-group-label"
        data-sidebar="group-label"
        className={labelClass}
        {...props}
      >
        {children}
      </Slot>
    );
  }
  return (
    <div
      data-slot="sidebar-group-label"
      data-sidebar="group-label"
      className={labelClass}
      {...props}
    >
      {children}
    </div>
  );
}

const sidebarGroupActionClass = css({
  position: 'absolute',
  top: '3.5',
  right: '3',
  display: 'flex',
  aspectRatio: 'square',
  w: '5',
  alignItems: 'center',
  justifyContent: 'center',
  rounded: 'md',
  p: '0',
  color: 'gray.12',
  ringColor: 'gray.4',
  outline: 'none',
  transition: 'transform',
  _hover: { bg: 'gray.a3', color: 'gray.12' },
  _focusVisible: { ringWidth: '2' },
  '& > svg': { boxSize: '4', flexShrink: 0 },
  _after: {
    content: '""',
    position: 'absolute',
    inset: '-2',
    md: { display: 'none' },
  },
  _sidebarCollapsibleIcon: { display: 'none' },
});

function SidebarGroupAction({
  className,
  asChild = false,
  children,
  ...props
}: React.ComponentProps<'button'> & { asChild?: boolean }) {
  const actionClass = cn(sidebarGroupActionClass, className);
  if (asChild) {
    return (
      <Slot
        asChild
        data-slot="sidebar-group-action"
        data-sidebar="group-action"
        className={actionClass}
        {...props}
      >
        {children}
      </Slot>
    );
  }
  return (
    <button
      data-slot="sidebar-group-action"
      data-sidebar="group-action"
      className={actionClass}
      {...props}
    >
      {children}
    </button>
  );
}

const sidebarGroupContentClass = css({
  w: 'full',
  textStyle: 'sm',
});

function SidebarGroupContent({
  className,
  ...props
}: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="sidebar-group-content"
      data-sidebar="group-content"
      className={cn(sidebarGroupContentClass, className)}
      {...props}
    />
  );
}

const sidebarMenuClass = css({
  display: 'flex',
  w: 'full',
  minW: '0',
  flexDirection: 'column',
  gap: '1',
});

function SidebarMenu({ className, ...props }: React.ComponentProps<'ul'>) {
  return (
    <ul
      data-slot="sidebar-menu"
      data-sidebar="menu"
      className={cn(sidebarMenuClass, className)}
      {...props}
    />
  );
}

const sidebarMenuItemClass = css({
  position: 'relative',
});

function SidebarMenuItem({ className, ...props }: React.ComponentProps<'li'>) {
  return (
    <li
      data-slot="sidebar-menu-item"
      data-sidebar="menu-item"
      className={cn(sidebarMenuItemClass, className)}
      {...props}
    />
  );
}

const sidebarMenuButtonStyles = cva({
  base: {
    display: 'flex',
    w: 'full',
    alignItems: 'center',
    gap: '2',
    overflow: 'hidden',
    rounded: 'md',
    p: '2',
    textAlign: 'start',
    textStyle: 'sm',
    color: 'gray.12',
    ringColor: 'gray.4',
    outline: 'none',
    transition: 'width 200ms, height 200ms, padding 200ms',
    '[data-sidebar=menu-item]:has([data-sidebar=menu-action]) &': {
      pe: '8',
    },
    _sidebarCollapsibleIcon: {
      boxSize: '8!',
      p: '2!',
    },
    _hover: { bg: 'gray.a3', color: 'gray.12' },
    _focusVisible: { ringWidth: '2' },
    _active: { bg: 'gray.a3', color: 'gray.12' },
    _disabled: { pointerEvents: 'none', opacity: 0.5 },
    '&[aria-disabled=true]': { pointerEvents: 'none', opacity: 0.5 },
    '&[data-active=true]': {
      bg: 'gray.a3',
      color: 'gray.12',
      opacity: 1,
    },
    '&[data-state=open]:hover': {
      bg: 'gray.a3',
      color: 'gray.12',
    },
    '& > span:last-child': { truncate: true },
    '& > svg': { boxSize: '4', flexShrink: 0, opacity: 0.6 },
    '&[data-active=true] > svg': { opacity: 1 },
  },
  variants: {
    variant: {
      default: {},
      outline: {
        bg: 'gray.1',
        shadow: '0 0 0 1px var(--colors-gray-4)',
        _hover: {
          bg: 'gray.a3',
          color: 'gray.12',
          shadow: '0 0 0 1px var(--colors-gray-a3)',
        },
      },
    },
    size: {
      default: { h: '8', textStyle: 'sm' },
      sm: { h: '7', textStyle: 'xs' },
      lg: {
        h: '12',
        textStyle: 'sm',
        _sidebarCollapsibleIcon: { p: '0!' },
      },
    },
  },
  defaultVariants: {
    variant: 'default',
    size: 'default',
  },
});

function SidebarMenuButton({
  asChild = false,
  isActive = false,
  variant = 'default',
  size = 'default',
  tooltip,
  className,
  children,
  ...props
}: React.ComponentProps<'button'> & {
  asChild?: boolean;
  isActive?: boolean;
  tooltip?: string | React.ReactNode;
  variant?: 'default' | 'outline';
  size?: 'default' | 'sm' | 'lg';
}) {
  const { isMobile, state } = useSidebar();
  const buttonClass = cn(sidebarMenuButtonStyles({ variant, size }), className);

  const button = asChild ? (
    <Slot
      asChild
      data-slot="sidebar-menu-button"
      data-sidebar="menu-button"
      data-size={size}
      data-active={isActive}
      className={buttonClass}
      {...props}
    >
      {children}
    </Slot>
  ) : (
    <button
      data-slot="sidebar-menu-button"
      data-sidebar="menu-button"
      data-size={size}
      data-active={isActive}
      className={buttonClass}
      {...props}
    >
      {children}
    </button>
  );

  if (!tooltip) {
    return button;
  }

  const showTooltip = state === 'collapsed' && !isMobile;
  let tooltipContent: React.ReactNode;
  if (typeof tooltip === 'string') {
    tooltipContent = tooltip;
  } else if (React.isValidElement(tooltip)) {
    tooltipContent = tooltip;
  } else if (
    typeof tooltip === 'object' &&
    tooltip !== null &&
    'children' in tooltip
  ) {
    tooltipContent = (tooltip as { children: React.ReactNode }).children;
  } else {
    tooltipContent = tooltip;
  }

  return (
    <Tooltip
      content={tooltipContent ?? ''}
      openDelay={0}
      closeDelay={0}
      disabled={!showTooltip}
      positioning={{ placement: 'right' }}
    >
      {button}
    </Tooltip>
  );
}

const sidebarMenuActionClass = css({
  position: 'absolute',
  top: '1.5',
  right: '1',
  display: 'flex',
  aspectRatio: 'square',
  w: '5',
  alignItems: 'center',
  justifyContent: 'center',
  rounded: 'md',
  p: '0',
  color: 'gray.12',
  ringColor: 'gray.4',
  outline: 'none',
  transition: 'transform',
  '[data-sidebar=menu-button]:hover ~ &': {
    color: 'gray.12',
  },
  _hover: { bg: 'gray.a3', color: 'gray.12' },
  _focusVisible: { ringWidth: '2' },
  '& > svg': { boxSize: '4', flexShrink: 0 },
  _after: {
    content: '""',
    position: 'absolute',
    inset: '-2',
    md: { display: 'none' },
  },
  '[data-sidebar=menu-button][data-size=sm] ~ &': { top: '1' },
  '[data-sidebar=menu-button][data-size=default] ~ &': { top: '1.5' },
  '[data-sidebar=menu-button][data-size=lg] ~ &': { top: '2.5' },
  _sidebarCollapsibleIcon: { display: 'none' },
});

const sidebarMenuActionShowOnHoverClass = css({
  '[data-sidebar=menu-item]:focus-within > &': { opacity: 1 },
  '[data-sidebar=menu-item]:hover > &': { opacity: 1 },
  '[data-sidebar=menu-button][data-active=true] ~ &': {
    color: 'gray.12',
  },
  '&[data-state=open]': { opacity: 1 },
  md: { opacity: 0 },
});

function SidebarMenuAction({
  className,
  asChild = false,
  showOnHover = false,
  children,
  ...props
}: React.ComponentProps<'button'> & {
  asChild?: boolean;
  showOnHover?: boolean;
}) {
  const actionClass = cn(
    sidebarMenuActionClass,
    showOnHover && sidebarMenuActionShowOnHoverClass,
    className
  );
  if (asChild) {
    return (
      <Slot
        asChild
        data-slot="sidebar-menu-action"
        data-sidebar="menu-action"
        className={actionClass}
        {...props}
      >
        {children}
      </Slot>
    );
  }
  return (
    <button
      data-slot="sidebar-menu-action"
      data-sidebar="menu-action"
      className={actionClass}
      {...props}
    >
      {children}
    </button>
  );
}

const sidebarMenuBadgeClass = css({
  pointerEvents: 'none',
  position: 'absolute',
  right: '1',
  display: 'flex',
  h: '5',
  minW: '5',
  alignItems: 'center',
  justifyContent: 'center',
  rounded: 'md',
  px: '1',
  textStyle: 'xs',
  fontWeight: 'medium',
  color: 'gray.12',
  fontVariantNumeric: 'tabular-nums',
  userSelect: 'none',
  '[data-sidebar=menu-button]:hover ~ &': {
    color: 'gray.12',
  },
  '[data-sidebar=menu-button][data-active=true] ~ &': {
    color: 'gray.12',
  },
  '[data-sidebar=menu-button][data-size=sm] ~ &': { top: '1' },
  '[data-sidebar=menu-button][data-size=default] ~ &': { top: '1.5' },
  '[data-sidebar=menu-button][data-size=lg] ~ &': { top: '2.5' },
  _sidebarCollapsibleIcon: { display: 'none' },
});

function SidebarMenuBadge({
  className,
  ...props
}: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="sidebar-menu-badge"
      data-sidebar="menu-badge"
      className={cn(sidebarMenuBadgeClass, className)}
      {...props}
    />
  );
}

const sidebarMenuSkeletonClass = css({
  display: 'flex',
  h: '8',
  alignItems: 'center',
  gap: '2',
  rounded: 'md',
  px: '2',
});

function SidebarMenuSkeleton({
  className,
  showIcon = false,
  ...props
}: React.ComponentProps<'div'> & {
  showIcon?: boolean;
}) {
  return (
    <div
      data-slot="sidebar-menu-skeleton"
      data-sidebar="menu-skeleton"
      className={cn(sidebarMenuSkeletonClass, className)}
      {...props}
    >
      {showIcon && (
        <Skeleton boxSize="4" rounded="md" data-sidebar="menu-skeleton-icon" />
      )}
      <Skeleton h="4" maxW="70%" flex="1" data-sidebar="menu-skeleton-text" />
    </div>
  );
}

const sidebarMenuSubClass = css({
  mx: '3.5',
  display: 'flex',
  minW: '0',
  transform: 'translateX(1px)',
  flexDirection: 'column',
  gap: '1',
  borderInlineStart: '1px solid var(--colors-gray-4)',
  px: '2.5',
  py: '0.5',
  _sidebarCollapsibleIcon: { display: 'none' },
});

function SidebarMenuSub({ className, ...props }: React.ComponentProps<'ul'>) {
  return (
    <ul
      data-slot="sidebar-menu-sub"
      data-sidebar="menu-sub"
      className={cn(sidebarMenuSubClass, className)}
      {...props}
    />
  );
}

const sidebarMenuSubItemClass = css({
  position: 'relative',
});

function SidebarMenuSubItem({
  className,
  ...props
}: React.ComponentProps<'li'>) {
  return (
    <li
      data-slot="sidebar-menu-sub-item"
      data-sidebar="menu-sub-item"
      className={cn(sidebarMenuSubItemClass, className)}
      {...props}
    />
  );
}

const sidebarMenuSubButtonClass = css({
  display: 'flex',
  h: '7',
  minW: '0',
  transform: 'translateX(-1px)',
  alignItems: 'center',
  gap: '2',
  overflow: 'hidden',
  rounded: 'md',
  px: '2',
  color: 'gray.12',
  ringColor: 'gray.4',
  outline: 'none',
  _hover: { bg: 'gray.a3', color: 'gray.12' },
  _focusVisible: { ringWidth: '2' },
  _active: { bg: 'gray.a3', color: 'gray.12' },
  _disabled: { pointerEvents: 'none', opacity: 0.5 },
  '&[aria-disabled=true]': { pointerEvents: 'none', opacity: 0.5 },
  '& > span:last-child': { truncate: true },
  '& > svg': { boxSize: '4', flexShrink: 0, color: 'gray.12' },
  '&[data-active=true]': { bg: 'gray.a3', color: 'gray.12' },
  _sidebarCollapsibleIcon: { display: 'none' },
});

function SidebarMenuSubButton({
  asChild = false,
  size = 'md',
  isActive = false,
  className,
  children,
  ...props
}: React.ComponentProps<'a'> & {
  asChild?: boolean;
  size?: 'sm' | 'md';
  isActive?: boolean;
}) {
  const subButtonClass = cn(
    sidebarMenuSubButtonClass,
    size === 'sm' && css({ textStyle: 'xs' }),
    size === 'md' && css({ textStyle: 'sm' }),
    className
  );
  if (asChild) {
    return (
      <Slot
        asChild
        data-slot="sidebar-menu-sub-button"
        data-sidebar="menu-sub-button"
        data-size={size}
        data-active={isActive}
        className={subButtonClass}
        {...props}
      >
        {children}
      </Slot>
    );
  }
  return (
    <a
      data-slot="sidebar-menu-sub-button"
      data-sidebar="menu-sub-button"
      data-size={size}
      data-active={isActive}
      className={subButtonClass}
      {...props}
    >
      {children}
    </a>
  );
}

export {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupAction,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInput,
  SidebarInset,
  SidebarMenu,
  SidebarMenuAction,
  SidebarMenuBadge,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSkeleton,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
  SidebarProvider,
  SidebarRail,
  SidebarSeparator,
  SidebarTrigger,
  useSidebar,
};
