import { ArrowLeftIcon } from 'lucide-react';
import { ReactNode } from 'react';
import { css } from 'styled-system/css';
import { useTranslation } from 'react-i18next';

import * as Alert from '~/components/ui/alert';
import { ButtonLink } from '~/components/ui/button-link';

import { useMascot } from '~/features/auth/mascot';

export default function PageLoginError({
  search,
}: {
  search: { error?: string };
}) {
  useMascot({ initialState: 'error' });
  const { t } = useTranslation(['auth']);
  if (search.error === 'signup_disabled') {
    return (
      <Wrapper>
        <Alert.Root>
          <Alert.Indicator />
          <Alert.Content>
            <Alert.Title>
              {t('auth:pageLoginError.signup_disabled.title')}
            </Alert.Title>
            <Alert.Description>
              {t('auth:pageLoginError.signup_disabled.description')}
            </Alert.Description>
          </Alert.Content>
        </Alert.Root>
      </Wrapper>
    );
  }
  if (search.error === 'access_denied') {
    return (
      <Wrapper>
        <Alert.Root>
          <Alert.Indicator />
          <Alert.Content>
            <Alert.Title>
              {t('auth:pageLoginError.access_denied.title')}
            </Alert.Title>
            <Alert.Description>
              {t('auth:pageLoginError.access_denied.description')}
            </Alert.Description>
          </Alert.Content>
        </Alert.Root>
      </Wrapper>
    );
  }
  return (
    <Wrapper>
      <Alert.Root status="error">
        <Alert.Indicator />
        <Alert.Content>
          <Alert.Title>
            {t('auth:pageLoginError.unknown_error.title')}
          </Alert.Title>
          <Alert.Description>
            {t('auth:pageLoginError.unknown_error.description')}
          </Alert.Description>
        </Alert.Content>
      </Alert.Root>
    </Wrapper>
  );
}

const Wrapper = ({ children }: { children?: ReactNode }) => {
  const { t } = useTranslation(['auth']);
  return (
    <div
      className={css({
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '4',
      })}
    >
      {children}
      <ButtonLink variant="plain" to="/login">
        <ArrowLeftIcon />
        {t('auth:pageLoginError.backToLogin')}
      </ButtonLink>
    </div>
  );
};
