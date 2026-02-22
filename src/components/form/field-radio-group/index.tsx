import { Fragment } from 'react';

import { useFormField } from '~/components/form/form-field';
import { FormFieldContainer } from '~/components/form/form-field-container';
import { useFormFieldController } from '~/components/form/form-field-controller/context';
import { FormFieldError } from '~/components/form/form-field-error';
import type { FieldProps } from '~/components/form/types';
import {
  type ItemProps as RadioItemProps,
  RadioGroup,
} from '~/components/ui/radio-group';

type RadioOption = Omit<RadioItemProps, 'children' | 'render'> & {
  label: string;
};

type RenderOptionProps = RadioOption & {
  'aria-invalid'?: boolean;
  size?: string;
  [key: string]: unknown;
};

export const FieldRadioGroup = (
  props: FieldProps<
    {
      options: Array<RadioOption>;
      renderOption?: (props: RenderOptionProps) => React.JSX.Element;
      containerProps?: React.ComponentProps<typeof FormFieldContainer>;
    } & React.ComponentProps<typeof RadioGroup.Root>
  >
) => {
  const { containerProps, options, renderOption, ...rest } = props;
  const ctx = useFormField();
  const {
    field: { value, onChange, ...field },
    fieldState,
  } = useFormFieldController();

  return (
    <FormFieldContainer {...containerProps}>
      <RadioGroup.Root
        id={ctx.id}
        aria-invalid={fieldState.invalid ? true : undefined}
        aria-labelledby={ctx.labelId}
        aria-describedby={ctx.describedBy(fieldState.invalid)}
        value={value}
        onValueChange={(e) => {
          onChange(e);
          rest.onValueChange?.(e);
        }}
        {...rest}
      >
        {options.map(({ label, value: optionValue, ...optionRest }) => {
          const radioId = `${ctx.id}-${optionValue}`;

          if (renderOption) {
            return (
              <Fragment key={radioId}>
                {renderOption({
                  label,
                  value: optionValue,
                  size: ctx.size,
                  ...field,
                  ...optionRest,
                  'aria-invalid': fieldState.invalid ? true : undefined,
                } as RenderOptionProps)}
              </Fragment>
            );
          }

          return (
            <RadioGroup.Item
              key={radioId}
              aria-invalid={fieldState.invalid ? true : undefined}
              value={optionValue}
              {...field}
              {...optionRest}
            >
              <RadioGroup.ItemControl />
              <RadioGroup.ItemText>{label}</RadioGroup.ItemText>
            </RadioGroup.Item>
          );
        })}
      </RadioGroup.Root>
      <FormFieldError />
    </FormFieldContainer>
  );
};
