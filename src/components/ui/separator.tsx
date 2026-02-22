import { ark } from '@ark-ui/react/factory';
import type { ComponentProps } from 'react';
import { styled } from 'styled-system/jsx';
import { separator } from 'styled-system/recipes';

const Root = styled(ark.div, separator);

export interface SeparatorProps extends ComponentProps<typeof Root> {
  /**
   * The orientation of the separator.
   * @default "horizontal"
   */
  orientation?: 'horizontal' | 'vertical';
  /**
   * Whether the separator is purely decorative (no accessibility role).
   * @default true
   */
  decorative?: boolean;
}

export const Separator = ({
  orientation = 'horizontal',
  decorative = true,
  ...props
}: SeparatorProps) => (
  <Root
    role={decorative ? undefined : 'separator'}
    aria-orientation={decorative ? undefined : orientation}
    orientation={orientation}
    {...props}
  />
);

Separator.displayName = 'Separator';
