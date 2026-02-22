'use client';
import { ScrollArea } from '@ark-ui/react/scroll-area';
import type { ComponentProps, ReactNode } from 'react';
import { css } from 'styled-system/css';
import { createStyleContext } from 'styled-system/jsx';
import { scrollArea } from 'styled-system/recipes';

const { withProvider, withContext } = createStyleContext(scrollArea);

export type RootProps = ComponentProps<typeof Root>;
export type ContentProps = ComponentProps<typeof Content>;

export const Root = withProvider(ScrollArea.Root, 'root');
export const RootProvider = withProvider(ScrollArea.Root, 'root');
export const Content = withContext(ScrollArea.Content, 'content');
export const Corner = withContext(ScrollArea.Corner, 'corner');
export const Thumb = withContext(ScrollArea.Thumb, 'thumb');
export const Scrollbar = withContext(ScrollArea.Scrollbar, 'scrollbar', {
  defaultProps: { children: <Thumb /> },
});
export const Viewport = withContext(ScrollArea.Viewport, 'viewport');

export { ScrollAreaContext as Context } from '@ark-ui/react/scroll-area';

const fullHeightClass = css({ h: 'full' });

/** Composite ScrollArea for simple usage: <ScrollAreaComposite>{children}</ScrollAreaComposite> */
export function ScrollAreaComposite(props: {
  children?: ReactNode;
  className?: string;
}) {
  return (
    <Root className={props.className ?? fullHeightClass}>
      <Viewport>
        <Content>{props.children}</Content>
      </Viewport>
      <Scrollbar orientation="vertical">
        <Thumb />
      </Scrollbar>
    </Root>
  );
}
