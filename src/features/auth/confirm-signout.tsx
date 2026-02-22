import { useNavigate } from '@tanstack/react-router';
import { LogOutIcon } from 'lucide-react';
import { cloneElement, ReactElement, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { css } from 'styled-system/css';

import { useDisclosure } from '~/hooks/use-disclosure';

import { Button } from '~/components/ui/button';
import {
  ResponsiveDrawer,
  ResponsiveDrawerContent,
  ResponsiveDrawerDescription,
  ResponsiveDrawerFooter,
  ResponsiveDrawerHeader,
  ResponsiveDrawerTitle,
} from '~/components/ui/responsive-drawer';

export const ConfirmSignOut = (props: {
  children?: ReactElement<{ onClick: () => unknown }>;
  open?: boolean;
  onClose?: () => void;
}) => {
  const { t } = useTranslation(['auth', 'common']);
  const navigate = useNavigate();
  const [isPending, setIsPending] = useState(false);
  const internal = useDisclosure();

  const isControlled = props.open !== undefined;
  const isOpen = isControlled ? props.open : internal.isOpen;
  const close = isControlled ? (props.onClose ?? (() => {})) : internal.close;

  // eslint-disable-next-line @eslint-react/no-clone-element
  const trigger =
    props.children && !isControlled
      ? cloneElement(props.children, { onClick: internal.open })
      : null;

  const handleConfirm = async () => {
    setIsPending(true);
    await navigate({ to: '/logout' });
    setIsPending(false);
    close();
  };

  return (
    <>
      {trigger}
      <ResponsiveDrawer
        open={isOpen}
        onOpenChange={(details) => {
          if (!details.open) {
            setIsPending(false);
            close();
          }
        }}
        size="xs"
      >
        <ResponsiveDrawerContent
          hideCloseButton
          className={css({ maxW: 'sm' })}
          onKeyDown={(e: React.KeyboardEvent) => {
            if (e.key === 'Enter') {
              e.preventDefault();
              handleConfirm();
            }
          }}
        >
          <ResponsiveDrawerHeader>
            <ResponsiveDrawerTitle>
              {t('auth:signOut.confirm.title')}
            </ResponsiveDrawerTitle>
            <ResponsiveDrawerDescription>
              {t('auth:signOut.confirm.description')}
            </ResponsiveDrawerDescription>
          </ResponsiveDrawerHeader>
          <ResponsiveDrawerFooter>
            <Button
              size="lg"
              variant="subtle"
              w={{ base: 'full', sm: 'auto' }}
              onClick={() => {
                setIsPending(false);
                close();
              }}
            >
              {t('common:actions.cancel')}
            </Button>
            <Button
              size="lg"
              variant="solid"
              w={{ base: 'full', sm: 'auto' }}
              loading={isPending}
              onClick={handleConfirm}
            >
              <LogOutIcon />
              {t('auth:signOut.action')}
            </Button>
          </ResponsiveDrawerFooter>
        </ResponsiveDrawerContent>
      </ResponsiveDrawer>
    </>
  );
};
