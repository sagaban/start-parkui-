import type { ComponentProps } from 'react';

import { useFormField } from '~/components/form/form-field';
import { FormFieldContainer } from '~/components/form/form-field-container';
import { useFormFieldController } from '~/components/form/form-field-controller/context';
import { FormFieldError } from '~/components/form/form-field-error';
import type { FieldProps } from '~/components/form/types';
import { Checkbox } from '~/components/ui/checkbox';

export const FieldCheckbox = (
  props: FieldProps<
    {
      containerProps?: ComponentProps<typeof FormFieldContainer>;
    } & ComponentProps<typeof Checkbox.Root>
  >
) => {
  const { containerProps, ...rest } = props;

  const ctx = useFormField();
  const {
    field: { value, onChange, ...field },
    fieldState,
  } = useFormFieldController();

  return (
    <FormFieldContainer {...containerProps}>
      <Checkbox.Root
        id={ctx.id}
        aria-invalid={fieldState.invalid ? true : undefined}
        aria-describedby={ctx.describedBy(fieldState.invalid)}
        checked={value}
        onCheckedChange={onChange}
        {...rest}
        {...field}
      >
        <Checkbox.Control />
        <Checkbox.Indicator />
        {rest.children != null && (
          <Checkbox.Label>{rest.children}</Checkbox.Label>
        )}
      </Checkbox.Root>
      <FormFieldError />
    </FormFieldContainer>
  );
};
