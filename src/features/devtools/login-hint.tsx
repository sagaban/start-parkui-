import { useFormContext } from 'react-hook-form';

import { css } from 'styled-system/css';

import * as Alert from '~/components/ui/alert';

import { envClient } from '~/env/client';
import { AUTH_EMAIL_OTP_MOCKED } from '~/features/auth/config';

export const LoginEmailHint = () => {
  const form = useFormContext();
  const mockedEmail = 'admin@admin.com';

  if (import.meta.env.PROD && !envClient.VITE_IS_DEMO) {
    return null;
  }

  return (
    <Alert.Root dir="ltr">
      <Alert.Indicator />
      <Alert.Content>
        <Alert.Title>
          {envClient.VITE_IS_DEMO ? 'Demo mode' : 'Dev mode'}
        </Alert.Title>
        <Alert.Description
          className={css({
            display: 'flex',
            flexWrap: 'wrap',
            textStyle: 'sm',
            lineHeight: '4',
          })}
        >
          You can login with{' '}
          <button
            type="button"
            className={css({
              cursor: 'pointer',
              fontWeight: 'medium',
              color: 'neutral.900',
              textDecoration: 'underline',
              textUnderlineOffset: '4px',
              _hover: { textDecoration: 'none' },
              _dark: { color: 'white' },
            })}
            onClick={() =>
              form.setValue('email', mockedEmail, {
                shouldValidate: true,
              })
            }
          >
            {mockedEmail}
          </button>
        </Alert.Description>
      </Alert.Content>
    </Alert.Root>
  );
};

export const LoginEmailOtpHint = () => {
  const form = useFormContext();

  if (import.meta.env.PROD && !envClient.VITE_IS_DEMO) {
    return null;
  }

  return (
    <Alert.Root dir="ltr">
      <Alert.Indicator />
      <Alert.Content>
        <Alert.Title>
          {envClient.VITE_IS_DEMO ? 'Demo mode' : 'Dev mode'}
        </Alert.Title>
        <Alert.Description
          className={css({ display: 'flex', textStyle: 'sm', lineHeight: '4' })}
        >
          Use the code{' '}
          <button
            type="button"
            className={css({
              cursor: 'pointer',
              fontWeight: 'medium',
              color: 'neutral.900',
              textDecoration: 'underline',
              textUnderlineOffset: '4px',
              _hover: { textDecoration: 'none' },
              _dark: { color: 'white' },
            })}
            onClick={() =>
              form.setValue('otp', AUTH_EMAIL_OTP_MOCKED, {
                shouldValidate: true,
              })
            }
          >
            {AUTH_EMAIL_OTP_MOCKED}
          </button>
        </Alert.Description>
      </Alert.Content>
    </Alert.Root>
  );
};
