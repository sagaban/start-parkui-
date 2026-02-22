'use client';
import { Popover as ArkPopover } from '@ark-ui/react/popover';
import { Portal } from '@ark-ui/react/portal';
import * as React from 'react';
import { css, cx } from 'styled-system/css';

function Popover(props: React.ComponentProps<typeof ArkPopover.Root>) {
  return <ArkPopover.Root data-slot="popover" {...props} />;
}

function PopoverTrigger(
  props: React.ComponentProps<typeof ArkPopover.Trigger>
) {
  return <ArkPopover.Trigger data-slot="popover-trigger" {...props} />;
}

function PopoverContent({
  className,
  children,
  portalled = true,
  portalRef,
  ...props
}: React.ComponentProps<typeof ArkPopover.Content> & {
  portalled?: boolean;
  portalRef?: React.RefObject<HTMLElement | null>;
}) {
  return (
    <Portal disabled={!portalled} container={portalRef}>
      <ArkPopover.Positioner>
        <ArkPopover.Content
          data-slot="popover-content"
          className={cx(
            css({
              display: 'flex',
              w: '72',
              flexDirection: 'column',
              gap: '4',
              borderRadius: 'l2',
              bg: 'gray.surface.bg',
              p: '4',
              textStyle: 'sm',
              color: 'fg.default',
              shadow: 'md',
              borderWidth: '1px',
              borderColor: 'gray.surface.border',
              _open: {
                animationStyle: 'scale-fade-in',
                animationDuration: 'fast',
              },
              _closed: {
                animationStyle: 'scale-fade-out',
                animationDuration: 'faster',
              },
            }),
            className
          )}
          {...props}
        >
          {children}
        </ArkPopover.Content>
      </ArkPopover.Positioner>
    </Portal>
  );
}

function PopoverHeader({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="popover-header"
      className={cx(
        css({
          display: 'flex',
          flexDirection: 'column',
          gap: '1',
          textStyle: 'sm',
        }),
        className
      )}
      {...props}
    />
  );
}

function PopoverTitle(props: React.ComponentProps<typeof ArkPopover.Title>) {
  return (
    <ArkPopover.Title
      data-slot="popover-title"
      className={css({ fontWeight: 'medium' })}
      {...props}
    />
  );
}

function PopoverDescription(
  props: React.ComponentProps<typeof ArkPopover.Description>
) {
  return (
    <ArkPopover.Description
      data-slot="popover-description"
      className={css({ color: 'fg.muted' })}
      {...props}
    />
  );
}

export {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
};
