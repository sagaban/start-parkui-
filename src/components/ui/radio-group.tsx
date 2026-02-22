'use client';
import { RadioGroup as ArkRadioGroup } from '@ark-ui/react/radio-group';
import type { ComponentProps } from 'react';
import { createStyleContext } from 'styled-system/jsx';
import { radioGroup } from 'styled-system/recipes';

const { withProvider, withContext } = createStyleContext(radioGroup);

export type RootProps = ComponentProps<typeof Root>;
export type ItemProps = ComponentProps<typeof Item>;

export const Root = withProvider(ArkRadioGroup.Root, 'root');
export const RootProvider = withProvider(ArkRadioGroup.RootProvider, 'root');
export const Indicator = withContext(ArkRadioGroup.Indicator, 'indicator');
export const Item = withContext(ArkRadioGroup.Item, 'item');
export const ItemControl = withContext(
  ArkRadioGroup.ItemControl,
  'itemControl'
);
export const ItemText = withContext(ArkRadioGroup.ItemText, 'itemText');
export const Label = withContext(ArkRadioGroup.Label, 'label');
export const ItemHiddenInput = ArkRadioGroup.ItemHiddenInput;

export { RadioGroupContext as Context } from '@ark-ui/react/radio-group';

export const RadioGroup = {
  Root,
  RootProvider,
  Indicator,
  Item,
  ItemControl,
  ItemText,
  Label,
  ItemHiddenInput,
} as const;
