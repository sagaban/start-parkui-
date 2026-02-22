import type { ComponentProps } from 'react';
import { Box } from 'styled-system/jsx';

import { useFormField } from '~/components/form/form-field';

type FormFieldLabelProps = Omit<
  ComponentProps<typeof Box>,
  'id' | 'htmlFor' | 'as'
>;

export const FormFieldLabel = (props: FormFieldLabelProps) => {
  const ctx = useFormField();
  return (
    <Box
      as="label"
      id={ctx.labelId}
      textStyle="label"
      {...(typeof ctx.id === 'string' ? { htmlFor: ctx.id } : {})}
      {...props}
    />
  );
};
