import { isNullish } from 'remeda';

import { useFormField } from '~/components/form/form-field';
import { FormFieldContainer } from '~/components/form/form-field-container';
import { useFormFieldController } from '~/components/form/form-field-controller/context';
import { FormFieldError } from '~/components/form/form-field-error';
import type { FieldProps } from '~/components/form/types';
import { NumberInput } from '~/components/ui/number-input';

export const FieldNumber = (
  props: FieldProps<
    {
      containerProps?: React.ComponentProps<typeof FormFieldContainer>;
      inCents?: boolean;
    } & React.ComponentProps<typeof NumberInput.Root>
  >
) => {
  const { containerProps, inCents, ...rest } = props;

  const ctx = useFormField();
  const { field, fieldState } = useFormFieldController();

  const formatValue = (
    value: number | undefined | null,
    type: 'to-cents' | 'from-cents'
  ) => {
    if (isNullish(value)) return undefined;
    if (inCents !== true) return value ?? undefined;
    if (type === 'to-cents') return Math.round(value * 100);
    if (type === 'from-cents') return value / 100;
    return undefined;
  };

  const { onChange, value, onBlur: _onBlur, ...fieldProps } = field;
  const numValue = formatValue(value, 'from-cents');

  return (
    <FormFieldContainer {...containerProps}>
      <NumberInput.Root
        id={ctx.id}
        aria-invalid={fieldState.invalid ? true : undefined}
        aria-describedby={ctx.describedBy(fieldState.invalid)}
        value={numValue?.toString() ?? undefined}
        onValueChange={(details) => {
          onChange(formatValue(details.valueAsNumber, 'to-cents'));
          rest.onValueChange?.(details);
        }}
        onBlur={(e) => {
          field.onBlur();
          rest.onBlur?.(e);
        }}
        {...rest}
        {...fieldProps}
      >
        <NumberInput.Control>
          <NumberInput.Input />
          <NumberInput.DecrementTrigger />
          <NumberInput.IncrementTrigger />
        </NumberInput.Control>
      </NumberInput.Root>
      <FormFieldError />
    </FormFieldContainer>
  );
};
