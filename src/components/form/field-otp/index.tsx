import { OTPInput, type SlotProps } from 'input-otp';
import { useRef } from 'react';
import { useFormState } from 'react-hook-form';
import { css } from 'styled-system/css';

import { useFormField } from '~/components/form/form-field';
import { FormFieldContainer } from '~/components/form/form-field-container';
import { useFormFieldController } from '~/components/form/form-field-controller/context';
import { FormFieldError } from '~/components/form/form-field-error';
import type { FieldProps } from '~/components/form/types';

const slotClass = css({
  w: '10',
  h: '10',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  textAlign: 'center',
  fontSize: 'lg',
  fontWeight: 'semibold',
  rounded: 'l2',
  borderWidth: '1px',
  borderColor: 'border',
  bg: 'transparent',
  transition: 'colors',
  _focus: { outline: 'none', ringWidth: '2', ringColor: 'focusRing' },
});

const slotActiveClass = css({
  borderColor: 'gray.8',
  ringWidth: '2',
  ringColor: 'gray.8',
  outline: 'none',
});

const containerClass = css({
  display: 'flex',
  gap: '2',
  alignItems: 'center',
});

function OtpSlot(props: SlotProps) {
  return (
    <div
      className={`${slotClass} ${props.isActive ? slotActiveClass : ''}`}
      data-slot
      data-active={props.isActive ? '' : undefined}
    >
      {props.char ?? props.placeholderChar}
    </div>
  );
}

export const FieldOtp = (
  props: FieldProps<
    {
      type: 'otp';
      autoSubmit?: boolean;
      containerProps?: React.ComponentProps<typeof FormFieldContainer>;
    } & {
      maxLength?: number;
      autoFocus?: boolean;
      onComplete?: (value: string) => void;
      onChange?: (value: string) => void;
      onBlur?: (e: React.FocusEvent) => void;
    }
  >
) => {
  const {
    containerProps,
    autoSubmit,
    maxLength = 6,
    autoFocus,
    ...rest
  } = props;

  const containerRef = useRef<HTMLDivElement | null>(null);
  const ctx = useFormField();
  const formState = useFormState();
  const { field, fieldState } = useFormFieldController();

  const { ref: fieldRef, value: fieldValue } = field;

  return (
    <FormFieldContainer {...containerProps} ref={containerRef}>
      <OTPInput
        ref={fieldRef}
        id={ctx.id}
        maxLength={maxLength}
        autoFocus={autoFocus}
        textAlign="center"
        value={fieldValue ?? ''}
        onChange={(value) => {
          field.onChange(value);
          rest.onChange?.(value);
        }}
        onBlur={(e) => {
          field.onBlur();
          rest.onBlur?.(e);
        }}
        onComplete={(value) => {
          rest.onComplete?.(value);
          if (!formState.isSubmitted && autoSubmit) {
            const form = containerRef.current?.closest('form');
            form?.requestSubmit();
          }
        }}
        aria-invalid={fieldState.invalid ? true : undefined}
        aria-describedby={ctx.describedBy(fieldState.invalid)}
        containerClassName={containerClass}
        render={({ slots }) => (
          <>
            {slots.map((slot, idx) => (
              // OTP slots are fixed in order and never reorder
              // eslint-disable-next-line @eslint-react/no-array-index-key
              <OtpSlot key={idx} {...slot} />
            ))}
          </>
        )}
      />
      <FormFieldError />
    </FormFieldContainer>
  );
};
