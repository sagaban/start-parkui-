'use client';

import { XIcon } from 'lucide-react';
import type { ComponentProps, ReactNode } from 'react';
import { css } from 'styled-system/css';

import { cn } from '~/lib/utils/cn';

import * as Drawer from '~/components/ui/drawer';

const contentBaseClass = css({
  display: 'flex',
  flexDirection: 'column',
  gap: '4',
});

const closeButtonClass = css({
  position: 'absolute',
  top: '4',
  insetEnd: '4',
  cursor: 'pointer',
  rounded: 'sm',
  opacity: 0.7,
  transition: 'opacity',
  _hover: { opacity: 1 },
  _focus: {
    outline: 'none',
    ringWidth: '2',
    ringColor: 'colorPalette.solid.bg',
  },
  _disabled: { pointerEvents: 'none' },
});

const headerClass = css({
  display: 'flex',
  flexDirection: 'column',
  gap: '1.5',
  p: '4',
});

const footerClass = css({
  mt: 'auto',
  display: 'flex',
  flexDirection: 'column',
  gap: '2',
  p: '4',
});

const titleClass = css({
  fontWeight: 'semibold',
  color: 'fg.default',
});

const descriptionClass = css({
  textStyle: 'sm',
  color: 'fg.muted',
});

export type SheetProps = ComponentProps<typeof Drawer.Root> & {
  placement?: 'start' | 'end' | 'top' | 'bottom';
};
export function Sheet({ placement = 'end', ...props }: SheetProps) {
  return (
    <Drawer.Root
      data-slot="sheet"
      unmountOnExit
      lazyMount
      placement={placement}
      {...props}
    />
  );
}

export type SheetTriggerProps = ComponentProps<typeof Drawer.Trigger>;
export function SheetTrigger(props: SheetTriggerProps) {
  return <Drawer.Trigger data-slot="sheet-trigger" {...props} />;
}

export type SheetCloseProps = ComponentProps<typeof Drawer.CloseTrigger>;
export function SheetClose(props: SheetCloseProps) {
  return <Drawer.CloseTrigger data-slot="sheet-close" {...props} />;
}

export type SheetContentProps = ComponentProps<typeof Drawer.Content> & {
  side?: 'top' | 'right' | 'bottom' | 'left';
  showCloseButton?: boolean;
  children?: ReactNode;
};

export function SheetContent({
  className,
  children,
  side: _side = 'right',
  showCloseButton = true,
  ...props
}: SheetContentProps) {
  return (
    <>
      <Drawer.Backdrop />
      <Drawer.Positioner>
        <Drawer.Content
          data-slot="sheet-content"
          className={cn(contentBaseClass, className)}
          {...props}
        >
          {children}
          {showCloseButton && (
            <Drawer.CloseTrigger className={closeButtonClass}>
              <XIcon className={css({ boxSize: '4' })} />
            </Drawer.CloseTrigger>
          )}
        </Drawer.Content>
      </Drawer.Positioner>
    </>
  );
}

export type SheetHeaderProps = ComponentProps<'div'>;
export function SheetHeader({ className, ...props }: SheetHeaderProps) {
  return (
    <div
      data-slot="sheet-header"
      className={cn(headerClass, className)}
      {...props}
    />
  );
}

export type SheetFooterProps = ComponentProps<'div'>;
export function SheetFooter({ className, ...props }: SheetFooterProps) {
  return (
    <div
      data-slot="sheet-footer"
      className={cn(footerClass, className)}
      {...props}
    />
  );
}

export type SheetTitleProps = ComponentProps<typeof Drawer.Title>;
export function SheetTitle({
  className,
  ...props
}: SheetTitleProps & { className?: string }) {
  return (
    <Drawer.Title
      data-slot="sheet-title"
      className={cn(titleClass, className)}
      {...props}
    />
  );
}

export type SheetDescriptionProps = ComponentProps<typeof Drawer.Description>;
export function SheetDescription({
  className,
  ...props
}: SheetDescriptionProps & { className?: string }) {
  return (
    <Drawer.Description
      data-slot="sheet-description"
      className={cn(descriptionClass, className)}
      {...props}
    />
  );
}
