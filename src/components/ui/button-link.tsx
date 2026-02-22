import { Link, LinkProps } from '@tanstack/react-router';
import { type ComponentProps } from 'react';
import { styled } from 'styled-system/jsx';
import { button, type ButtonVariantProps } from 'styled-system/recipes';

const StyledLink = styled(Link, button);

function ButtonLink({
  children,
  ...props
}: ButtonVariantProps &
  ComponentProps<'a'> &
  LinkProps & { className?: string }) {
  return (
    <StyledLink {...(props as ComponentProps<typeof StyledLink>)}>
      {children}
    </StyledLink>
  );
}

export { ButtonLink };
