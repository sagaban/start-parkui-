import { Portal } from '@ark-ui/react/portal';
import {
  createListCollection,
  type SelectRootProps,
  type SelectValueChangeDetails,
} from '@ark-ui/react/select';
import { useMemo } from 'react';

import { useFormField } from '~/components/form/form-field';
import { FormFieldContainer } from '~/components/form/form-field-container';
import { useFormFieldController } from '~/components/form/form-field-controller/context';
import { FormFieldError } from '~/components/form/form-field-error';
import type { FieldProps } from '~/components/form/types';
import * as Select from '~/components/ui/select';

type SelectItem = { value: string; label: string };
type SelectOption = { id: string; [key: string]: unknown };

type BaseProps = {
  containerProps?: React.ComponentProps<typeof FormFieldContainer>;
  options: Array<SelectOption>;
  placeholder?: string;
  onValueChange?: (details: SelectValueChangeDetails<SelectItem>) => void;
  onBlur?: (e: React.FocusEvent<HTMLSelectElement>) => void;
} & Omit<
  SelectRootProps<SelectItem>,
  'collection' | 'value' | 'onValueChange' | 'onSelect'
>;

export const FieldSelect = (props: FieldProps<BaseProps>) => {
  const {
    containerProps,
    options,
    placeholder,
    onValueChange: onValueChangeProp,
    onBlur: onBlurProp,
    ...rootRest
  } = props;

  const ctx = useFormField();
  const { field, fieldState } = useFormFieldController();

  const collection = useMemo(
    () =>
      createListCollection({
        items: options.map((opt: SelectOption) => ({
          value: opt.id,
          label: (opt as { label?: string }).label ?? opt.id,
        })),
      }),
    [options]
  );

  const selectedValue = field.value ? [field.value] : undefined;

  return (
    <FormFieldContainer {...containerProps}>
      <Select.Root
        collection={collection}
        value={selectedValue}
        onValueChange={(e) => {
          field.onChange(e.value[0] ?? null);
          onValueChangeProp?.(e);
        }}
        invalid={fieldState.invalid}
        aria-invalid={fieldState.invalid ? true : undefined}
        aria-describedby={ctx.describedBy(fieldState.invalid)}
        {...rootRest}
      >
        <Select.Control>
          <Select.Trigger>
            <Select.ValueText placeholder={placeholder} />
            <Select.Indicator />
          </Select.Trigger>
        </Select.Control>
        <Portal>
          <Select.Positioner>
            <Select.Content>
              <Select.List>
                {options.map((opt: SelectOption) => {
                  const label = (opt as { label?: string }).label ?? opt.id;
                  return (
                    <Select.Item key={opt.id} item={{ value: opt.id, label }}>
                      <Select.ItemText>{label}</Select.ItemText>
                      <Select.ItemIndicator />
                    </Select.Item>
                  );
                })}
              </Select.List>
            </Select.Content>
          </Select.Positioner>
        </Portal>
        <Select.HiddenSelect
          id={ctx.id}
          onBlur={(e) => {
            field.onBlur();
            onBlurProp?.(e);
          }}
        />
      </Select.Root>
      <FormFieldError />
    </FormFieldContainer>
  );
};
