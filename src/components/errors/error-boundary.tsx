import { CheckIcon, CopyIcon } from 'lucide-react';
import { PropsWithChildren, useState } from 'react';
import {
  ErrorBoundary as ReactErrorBoundary,
  FallbackProps,
} from 'react-error-boundary';
import { useTranslation } from 'react-i18next';
import { css } from 'styled-system/css';

import { useClipboard } from '~/hooks/use-clipboard';

import * as Alert from '~/components/ui/alert';
import { Button } from '~/components/ui/button';
import {
  ResponsiveDrawer,
  ResponsiveDrawerBody,
  ResponsiveDrawerContent,
  ResponsiveDrawerDescription,
  ResponsiveDrawerFooter,
  ResponsiveDrawerHeader,
  ResponsiveDrawerTitle,
  ResponsiveDrawerTrigger,
} from '~/components/ui/responsive-drawer';

const ErrorFallback = (props: FallbackProps) => {
  const { t } = useTranslation(['common', 'components']);
  const [open, setOpen] = useState(false);

  const { copyToClipboard, isCopied } = useClipboard();
  const errorMessage =
    !!props.error &&
    typeof props.error === 'object' &&
    'message' in props.error &&
    typeof props.error.message === 'string'
      ? props.error.message
      : null;

  return (
    <ResponsiveDrawer
      open={open}
      onOpenChange={(details) => setOpen(details.open)}
    >
      <Alert.Root
        status="error"
        onClick={() => setOpen(true)}
        className={css({
          containerType: 'inline-size',
          cursor: 'pointer',
          borderStyle: 'none',
          bg: 'red.a2',
        })}
      >
        <Alert.Indicator />
        <Alert.Content>
          <Alert.Title
            className={css({
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              gap: '2',
              '@container (max-width: 20rem)': { opacity: 0 },
            })}
          >
            <span className={css({ lineClamp: 1, flex: '1' })}>
              {t('components:errorBoundary.title')}
            </span>
            <ResponsiveDrawerTrigger asChild>
              <Button variant="outline" size="xs">
                {t('components:errorBoundary.details')}
              </Button>
            </ResponsiveDrawerTrigger>
          </Alert.Title>
          <Alert.Description
            className={css({
              lineClamp: 1,
              fontFamily: 'mono',
              textStyle: 'xs',
              color: 'fg.muted!',
              opacity: 0.8,
              '@container (max-width: 20rem)': { display: 'none' },
            })}
          >
            {errorMessage}
          </Alert.Description>
        </Alert.Content>
      </Alert.Root>
      <ResponsiveDrawerContent>
        <ResponsiveDrawerHeader>
          <ResponsiveDrawerTitle>
            {t('components:errorBoundary.title')}
          </ResponsiveDrawerTitle>
          <ResponsiveDrawerDescription className={css({ textStyle: 'xs' })}>
            {t('components:errorBoundary.description')}
          </ResponsiveDrawerDescription>
        </ResponsiveDrawerHeader>
        <ResponsiveDrawerBody>
          <pre
            className={css({
              w: 'full',
              borderRadius: 'md',
              bg: 'bg.muted',
              p: '4',
              fontFamily: 'mono',
              textStyle: 'xs',
              wordBreak: 'break-word',
              whiteSpace: 'pre-wrap',
              color: 'fg.muted',
            })}
          >
            {errorMessage || t('components:errorBoundary.unknown')}
          </pre>
        </ResponsiveDrawerBody>
        <ResponsiveDrawerFooter>
          <Button
            variant="outline"
            onClick={() =>
              copyToClipboard(
                errorMessage || t('components:errorBoundary.unknown')
              )
            }
          >
            {isCopied ? <CheckIcon /> : <CopyIcon />}
            {isCopied
              ? t('components:errorBoundary.copied')
              : t('components:errorBoundary.copyError')}
          </Button>
        </ResponsiveDrawerFooter>
      </ResponsiveDrawerContent>
    </ResponsiveDrawer>
  );
};

export const ErrorBoundary = (props: PropsWithChildren<unknown>) => {
  return <ReactErrorBoundary FallbackComponent={ErrorFallback} {...props} />;
};
