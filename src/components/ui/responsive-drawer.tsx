import type { ComponentProps, ReactNode } from 'react';

import * as Dialog from './dialog';
import * as Drawer from './drawer';

import { useIsMobile } from '~/hooks/use-mobile';

const BREAKPOINT = 640;

type DrawerRootProps = ComponentProps<typeof Drawer.Root>;
type DialogRootProps = ComponentProps<typeof Dialog.Root>;

export const ResponsiveDrawer = (props: DrawerRootProps) => {
  const isMobile = useIsMobile(BREAKPOINT);
  if (isMobile) {
    return <Drawer.Root {...props} />;
  }
  const { placement: _placement, ...dialogProps } = props;
  return <Dialog.Root {...(dialogProps as DialogRootProps)} />;
};

export const ResponsiveDrawerTrigger = (
  props: ComponentProps<typeof Drawer.Trigger>
) => {
  const isMobile = useIsMobile(BREAKPOINT);
  return isMobile ? (
    <Drawer.Trigger {...props} />
  ) : (
    <Dialog.Trigger {...props} />
  );
};

export const ResponsiveDrawerClose = (
  props: ComponentProps<typeof Drawer.CloseTrigger>
) => {
  const isMobile = useIsMobile(BREAKPOINT);
  return isMobile ? (
    <Drawer.CloseTrigger {...props} />
  ) : (
    <Dialog.CloseTrigger {...props} />
  );
};

export const ResponsiveDrawerContent = (
  props: ComponentProps<typeof Drawer.Content> & {
    hideCloseButton?: boolean;
    children?: ReactNode;
  }
) => {
  const isMobile = useIsMobile(BREAKPOINT);
  const { hideCloseButton, children, ...contentProps } = props;

  if (isMobile) {
    return (
      <>
        <Drawer.Backdrop />
        <Drawer.Positioner>
          <Drawer.Content {...contentProps}>
            {!hideCloseButton && <Drawer.CloseTrigger />}
            {children}
          </Drawer.Content>
        </Drawer.Positioner>
      </>
    );
  }

  return (
    <>
      <Dialog.Backdrop />
      <Dialog.Positioner>
        <Dialog.Content {...contentProps}>
          {!hideCloseButton && <Dialog.CloseTrigger />}
          {children}
        </Dialog.Content>
      </Dialog.Positioner>
    </>
  );
};

export const ResponsiveDrawerHeader = (
  props: ComponentProps<typeof Drawer.Header>
) => {
  const isMobile = useIsMobile(BREAKPOINT);
  return isMobile ? <Drawer.Header {...props} /> : <Dialog.Header {...props} />;
};

export const ResponsiveDrawerBody = (
  props: ComponentProps<typeof Drawer.Body>
) => {
  const isMobile = useIsMobile(BREAKPOINT);
  return isMobile ? <Drawer.Body {...props} /> : <Dialog.Body {...props} />;
};

export const ResponsiveDrawerFooter = (
  props: ComponentProps<typeof Drawer.Footer>
) => {
  const isMobile = useIsMobile(BREAKPOINT);
  return isMobile ? <Drawer.Footer {...props} /> : <Dialog.Footer {...props} />;
};

export const ResponsiveDrawerTitle = (
  props: ComponentProps<typeof Drawer.Title>
) => {
  const isMobile = useIsMobile(BREAKPOINT);
  return isMobile ? <Drawer.Title {...props} /> : <Dialog.Title {...props} />;
};

export const ResponsiveDrawerDescription = (
  props: ComponentProps<typeof Drawer.Description>
) => {
  const isMobile = useIsMobile(BREAKPOINT);
  return isMobile ? (
    <Drawer.Description {...props} />
  ) : (
    <Dialog.Description {...props} />
  );
};
