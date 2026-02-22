import { ComponentProps, ReactNode } from 'react';
import { css } from 'styled-system/css';
import { match } from 'ts-pattern';

import { useIsMobile } from '~/hooks/use-mobile';

import { ButtonLink } from '~/components/ui/button-link';
import { Span } from '~/components/ui/span';

type ButtonSize = '2xs' | 'xs' | 'sm' | 'md' | 'lg';

const srOnlyClass = css({ srOnly: true });

export const ResponsiveIconButtonLink = ({
  label,
  size = 'default',
  breakpoint,
  children,
  ...props
}: Omit<ComponentProps<typeof ButtonLink>, 'size' | 'children'> & {
  children?: ReactNode;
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
    <ButtonLink size={buttonSize} {...props}>
      {children}
      <Span className={isMobile ? srOnlyClass : undefined}>{label}</Span>
    </ButtonLink>
  );
};
