'use client';
import {
  Checkbox as ArkCheckbox,
  useCheckboxContext,
} from '@ark-ui/react/checkbox';
import { type ComponentProps } from 'react';
import { createStyleContext, styled } from 'styled-system/jsx';
import { checkbox } from 'styled-system/recipes';
import type { HTMLStyledProps } from 'styled-system/types';

const { withProvider, withContext } = createStyleContext(checkbox);

export type RootProps = ComponentProps<typeof Root>;
export type HiddenInputProps = ComponentProps<typeof HiddenInput>;

export const Root = withProvider(ArkCheckbox.Root, 'root');
export const RootProvider = withProvider(ArkCheckbox.RootProvider, 'root');
export const Control = withContext(ArkCheckbox.Control, 'control');
export const Group = withProvider(ArkCheckbox.Group, 'group');
export const Label = withContext(ArkCheckbox.Label, 'label');
export const HiddenInput = ArkCheckbox.HiddenInput;

export {
  type CheckboxCheckedState as CheckedState,
  CheckboxGroupProvider as GroupProvider,
} from '@ark-ui/react/checkbox';

export const Indicator = function Indicator({
  ref,
  ...props
}: HTMLStyledProps<'svg'> & { ref?: React.RefObject<SVGSVGElement | null> }) {
  const { indeterminate, checked } = useCheckboxContext();

  let checkPath: React.ReactNode;
  if (indeterminate) {
    checkPath = <path d="M5 12h14" />;
  } else if (checked) {
    checkPath = <path d="M20 6 9 17l-5-5" />;
  } else {
    checkPath = null;
  }

  return (
    <ArkCheckbox.Indicator indeterminate={indeterminate} asChild>
      <styled.svg
        ref={ref}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="3px"
        strokeLinecap="round"
        strokeLinejoin="round"
        {...props}
      >
        <title>Checkmark</title>
        {checkPath}
      </styled.svg>
    </ArkCheckbox.Indicator>
  );
};

/** Single namespace for form and other consumers: Checkbox.Root, Checkbox.Group, etc. */
export const Checkbox = {
  Root,
  RootProvider,
  Control,
  Group,
  Label,
  HiddenInput,
  Indicator,
} as const;
