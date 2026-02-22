import { ArrowLeftIcon } from 'lucide-react';
import { ComponentProps } from 'react';
import { useTranslation } from 'react-i18next';
import { css } from 'styled-system/css';

import { useNavigateBack } from '~/hooks/use-navigate-back';

import { ButtonLink } from '~/components/ui/button-link';

export const BackButton = ({
  children,
  to = '..',
  ...props
}: ComponentProps<typeof ButtonLink>) => {
  const { t } = useTranslation(['components']);
  const { canGoBack, navigateBack } = useNavigateBack();

  return (
    <ButtonLink
      variant="plain"
      size="xs"
      onClick={(e) => {
        if (canGoBack) {
          e.preventDefault();
          navigateBack();
        }
      }}
      to={to}
      {...props}
    >
      {children ?? (
        <>
          <ArrowLeftIcon className={css({ _rtl: { rotate: '180deg' } })} />
          <span className={css({ srOnly: true })}>
            {t('components:backButton.label')}
          </span>
        </>
      )}
    </ButtonLink>
  );
};
