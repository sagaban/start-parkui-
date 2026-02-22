import { AlertCircleIcon } from 'lucide-react';
import { ComponentProps, ReactNode, use } from 'react';
import {
  type ControllerProps,
  type FieldError,
  type FieldErrors,
  type FieldPath,
  type FieldValues,
  get,
  useFormState,
} from 'react-hook-form';
import { Box, Flex } from 'styled-system/jsx';

import { useFormFieldUnsafe } from '~/components/form/form-field';
import {
  FormFieldControllerContext,
  type FormFieldControllerContextValue,
} from '~/components/form/form-field-controller/context';

type FormFieldErrorProps<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
> = Omit<ComponentProps<'div'>, 'children'> & {
  children?: (params: { error?: FieldError }) => ReactNode;
} & (
    | Required<Pick<ControllerProps<TFieldValues, TName>, 'control' | 'name'>>
    // eslint-disable-next-line @typescript-eslint/no-empty-object-type
    | {}
  );

export const FormFieldError = <
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
>({
  className,
  children,
  ...props
}: FormFieldErrorProps<TFieldValues, TName>) => {
  const fieldCtx = useFormFieldUnsafe();
  const controllerCtx =
    use<FormFieldControllerContextValue<TFieldValues> | null>(
      FormFieldControllerContext as ExplicitAny
    );
  const { errors } = useFormState<TFieldValues>();
  const control = 'control' in props ? props.control : null;
  const name = 'name' in props ? props.name : null;
  const controlled = !!(control && name);

  if (!controlled && !controllerCtx) {
    throw new Error(
      'Missing <FormFieldController /> parent component or "control" and "name" props on <FormFieldError />'
    );
  }

  const error = controlled
    ? get<FieldErrors<TFieldValues>>(errors, name)
    : controllerCtx?.fieldState.error;
  const errorMessage = error?.root?.message ?? error?.message;

  if (!errorMessage) {
    return null;
  }

  if (controllerCtx?.displayError === false) {
    return null;
  }

  if (children) {
    return children({ error });
  }

  const {
    control: _,
    name: __,
    ...rest
  } = 'control' in props
    ? props
    : { ...props, control: undefined, name: undefined };

  return (
    <Flex
      id={fieldCtx?.errorId}
      align="flex-start"
      gap="1"
      fontSize="sm"
      color="error"
      className={className}
      {...rest}
    >
      <Box as="span" mt="0.5" flexShrink={0} display="inline-flex">
        <AlertCircleIcon size="1em" />
      </Box>
      {errorMessage}
    </Flex>
  );
};
