'use client';

import type { ComponentProps } from 'react';
import { css } from 'styled-system/css';
import { Box, Flex } from 'styled-system/jsx';

const slotClass = css({
  w: '10',
  h: '10',
  textAlign: 'center',
  fontSize: 'lg',
  fontWeight: 'semibold',
  rounded: 'l2',
  borderWidth: '1px',
  borderColor: 'border',
  bg: 'transparent',
  _focus: { outline: 'none', ringWidth: '2', ringColor: 'focusRing' },
});

/**
 * Minimal OTP input (single hidden input for form value).
 * Replace with Park UI Pin Input for per-digit UX: https://park-ui.com
 */
export function InputOTP({
  value,
  onChange,
  onBlur,
  onComplete,
  maxLength = 6,
  id,
  'aria-invalid': ariaInvalid,
  'aria-describedby': ariaDescribedby,
  children,
  ...props
}: ComponentProps<'div'> & {
  value?: string;
  onChange?: (value: string) => void;
  onBlur?: (e: React.FocusEvent) => void;
  onComplete?: (value: string) => void;
  maxLength?: number;
}) {
  return (
    <Flex gap="2" align="center" {...props}>
      <input
        id={id}
        type="text"
        inputMode="numeric"
        autoComplete="one-time-code"
        maxLength={maxLength}
        value={value ?? ''}
        onChange={(e) => {
          const v = e.target.value.replace(/\D/g, '').slice(0, maxLength);
          onChange?.(v);
          if (v.length === maxLength) onComplete?.(v);
        }}
        onBlur={onBlur}
        aria-invalid={ariaInvalid}
        aria-describedby={ariaDescribedby}
        className={slotClass}
        style={{ width: '100%', maxWidth: '12rem' }}
      />
      {children}
    </Flex>
  );
}

export function InputOTPGroup({ children }: { children: React.ReactNode }) {
  return <Flex gap="2">{children}</Flex>;
}

export function InputOTPSlot({
  index,
  ...props
}: { index: number } & ComponentProps<'input'>) {
  return <Box as="input" className={slotClass} {...props} />;
}
