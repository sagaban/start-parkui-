import type { ComponentProps } from 'react';
import { forwardRef } from 'react';
import { Flex } from 'styled-system/jsx';

export const FormFieldContainer = function FormFieldContainer({
  ref,
  ...props
}: ComponentProps<typeof Flex> & {
  ref?: React.RefObject<HTMLDivElement | null>;
}) {
  return <Flex ref={ref} flex="1" direction="column" gap="1" {...props} />;
};
