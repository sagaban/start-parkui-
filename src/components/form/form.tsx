import type { FormHTMLAttributes } from 'react';
import {
  type FieldValues,
  FormProvider,
  type FormProviderProps,
  type SubmitHandler,
} from 'react-hook-form';
import type { FlexProps } from 'styled-system/jsx';
import { Flex } from 'styled-system/jsx';

type FormProps<
  TFieldValues extends FieldValues = FieldValues,
  TContext = ExplicitAny,
  TTransformedValues = TFieldValues,
> = StrictUnion<
  | (FormProviderProps<TFieldValues, TContext, TTransformedValues> & {
      noHtmlForm?: false;
      onSubmit?: SubmitHandler<TTransformedValues>;
      className?: string;
    })
  | (FormProviderProps<TFieldValues, TContext, TTransformedValues> & {
      noHtmlForm: true;
    })
>;

export const Form = <TFieldValues extends FieldValues>({
  noHtmlForm = false,
  className,
  ...props
}: FormProps<TFieldValues>) => {
  if (noHtmlForm) {
    return <FormProvider {...props} />;
  }

  const formProps: FlexProps & FormHTMLAttributes<HTMLFormElement> = {
    as: 'form',
    flex: '1',
    direction: 'column',
    className,
    noValidate: true,
    onSubmit(e) {
      e.preventDefault();
      e.stopPropagation();
      if (props.onSubmit) {
        props.handleSubmit(props.onSubmit)(e);
      } else {
        console.warn('Missing onSubmit method on <Form>');
      }
    },
  };

  return (
    <FormProvider {...props}>
      <Flex {...formProps}>{props.children}</Flex>
    </FormProvider>
  );
};
