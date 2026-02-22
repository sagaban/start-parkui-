import type { ComponentProps } from 'react';
import { Box } from 'styled-system/jsx';

import { useFormField } from '~/components/form/form-field';

export const FormFieldHelper = (props: ComponentProps<typeof Box>) => {
  const ctx = useFormField();
  return (
    <Box id={ctx.descriptionId} fontSize="xs" color="fg.muted" {...props} />
  );
};
