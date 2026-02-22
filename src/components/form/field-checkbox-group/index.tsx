import type { ComponentProps } from 'react';

import { useFormField } from '~/components/form/form-field';
import { FormFieldContainer } from '~/components/form/form-field-container';
import { useFormFieldController } from '~/components/form/form-field-controller/context';
import { FormFieldError } from '~/components/form/form-field-error';
import type { FieldProps } from '~/components/form/types';
import type { RootProps as CheckboxRootProps } from '~/components/ui/checkbox';
import { Checkbox } from '~/components/ui/checkbox';

type CheckboxOption = Omit<
  CheckboxRootProps,
  'children' | 'checked' | 'onCheckedChange'
> & {
  label: string;
  value: string;
};

type GroupProps = ComponentProps<typeof Checkbox.Group>;

type BaseProps = {
  options: ReadonlyArray<CheckboxOption>;
  containerProps?: ComponentProps<typeof FormFieldContainer>;
  onValueChange?: (value: string[]) => void;
} & Omit<GroupProps, 'value' | 'onValueChange'>;

export const FieldCheckboxGroup = (props: FieldProps<BaseProps>) => {
  const {
    containerProps,
    options,
    onValueChange: onValueChangeProp,
    value: _valueProp,
    ...groupRest
  } = props as BaseProps & { value?: string[] };
  const ctx = useFormField();
  const {
    field: { value, onChange, ...field },
    fieldState,
  } = useFormFieldController();

  const groupValue = Array.isArray(value) ? value : [];

  return (
    <FormFieldContainer {...containerProps}>
      <Checkbox.Group
        {...groupRest}
        id={ctx.id}
        aria-invalid={fieldState.invalid ? true : undefined}
        aria-labelledby={ctx.labelId}
        aria-describedby={ctx.describedBy(fieldState.invalid)}
        value={groupValue}
        onValueChange={(nextValue: string[]) => {
          onChange?.(nextValue);
          onValueChangeProp?.(nextValue);
        }}
      >
        {options.map(
          ({ label, value: optionValue, ...optionRest }: CheckboxOption) => (
            <Checkbox.Root
              key={`${ctx.id}-${optionValue}`}
              aria-invalid={fieldState.invalid ? true : undefined}
              value={optionValue}
              {...field}
              {...optionRest}
            >
              <Checkbox.Control />
              <Checkbox.Indicator />
              <Checkbox.Label>{label}</Checkbox.Label>
            </Checkbox.Root>
          )
        )}
      </Checkbox.Group>
      <FormFieldError />
    </FormFieldContainer>
  );
};
