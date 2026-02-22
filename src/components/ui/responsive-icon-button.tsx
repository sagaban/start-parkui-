import type { ComponentProps, ReactElement, ReactNode } from 'react';
import { css } from 'styled-system/css';
import { match } from 'ts-pattern';

import { Button } from '~/components/ui/button';
import { Span } from '~/components/ui/span';
import { useIsMobile } from '~/hooks/use-mobile';
import { cloneAsChild } from '~/lib/clone-as-child';

const srOnlyClass = css({ srOnly: true });

type ButtonSize = '2xs' | 'xs' | 'sm' | 'md' | 'lg';

export const ResponsiveIconButton = ({
  size = 'default',
  children,
  label,
  breakpoint,
  ...props
}: Omit<ComponentProps<typeof Button>, 'size' | 'children'> & {
  children: ReactElement<{ children?: ReactNode }>;
  label: ReactNode;
  size?: 'xs' | 'sm' | 'default' | 'lg';
  breakpoint?: number;
}) => {
  const isMobile = useIsMobile(breakpoint);
  const buttonSize: ButtonSize = match(size)
    .with('xs', () => (isMobile ? '2xs' : 'xs'))
    .with('sm', () => (isMobile ? 'xs' : 'sm'))
    .with('default', () => (isMobile ? 'sm' : 'md'))
    .with('lg', () => (isMobile ? 'md' : 'lg'))
    .exhaustive();

  return (
    <Button size={buttonSize} {...props}>
      {cloneAsChild({
        children,
        asChild: props.asChild,
        render: (child) => (
          <>
            {child}
            <Span className={isMobile ? srOnlyClass : undefined}>{label}</Span>
          </>
        ),
      })}
    </Button>
  );
};
