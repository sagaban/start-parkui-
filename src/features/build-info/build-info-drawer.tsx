import { CheckCircle2Icon, CopyIcon } from 'lucide-react';
import { cloneElement, ReactElement } from 'react';
import { useTranslation } from 'react-i18next';
import { css } from 'styled-system/css';

import { useClipboard } from '~/hooks/use-clipboard';
import { useDisclosure } from '~/hooks/use-disclosure';

import { Button } from '~/components/ui/button';
import {
  ResponsiveDrawer,
  ResponsiveDrawerBody,
  ResponsiveDrawerContent,
  ResponsiveDrawerDescription,
  ResponsiveDrawerHeader,
  ResponsiveDrawerTitle,
} from '~/components/ui/responsive-drawer';

import { BuildInfoVersion } from '~/features/build-info/build-info-version';

import buildInfo from './build-info.gen.json';

export const BuildInfoDrawer = (props: {
  children?: ReactElement;
  open?: boolean;
  onClose?: () => void;
}) => {
  const { t } = useTranslation(['buildInfo']);
  const { copyToClipboard, isCopied } = useClipboard();
  const internal = useDisclosure();

  const isControlled = props.open !== undefined;
  const isOpen = isControlled ? props.open : internal.isOpen;
  const close = isControlled ? (props.onClose ?? (() => {})) : internal.close;

  // eslint-disable-next-line @eslint-react/no-clone-element
  const trigger =
    props.children && !isControlled
      ? cloneElement(props.children, { onClick: internal.open })
      : null;

  return (
    <>
      {trigger}
      <ResponsiveDrawer
        open={isOpen}
        onOpenChange={(details) => {
          if (!details.open) close();
        }}
      >
        <ResponsiveDrawerContent>
          <ResponsiveDrawerHeader
            className={css({ gap: '2', textAlign: 'center' })}
          >
            <ResponsiveDrawerTitle>
              <BuildInfoVersion />
            </ResponsiveDrawerTitle>
            <ResponsiveDrawerDescription
              className={css({
                display: 'flex',
                minH: '6',
                alignItems: 'center',
              })}
            >
              {isCopied ? (
                <span
                  className={css({
                    display: 'flex',
                    alignItems: 'center',
                    gap: '1',
                    borderRadius: 'md',
                    bg: 'green.3',
                    px: '1.5',
                    py: '1',
                    textStyle: 'xs',
                    fontWeight: 'medium',
                    color: 'green.11',
                    smDown: { mx: 'auto' },
                    _dark: { bg: 'green.a3', color: 'green.3' },
                  })}
                >
                  <CheckCircle2Icon className={css({ w: '3', h: '3' })} />{' '}
                  {t('buildInfo:copiedToClipboard')}
                </span>
              ) : (
                <Button
                  size="xs"
                  variant="outline"
                  className={css({ smDown: { mx: 'auto' } })}
                  onClick={() =>
                    copyToClipboard(JSON.stringify(buildInfo, null, 2))
                  }
                >
                  <CopyIcon />
                  {t('buildInfo:copyToClipboard')}
                </Button>
              )}
            </ResponsiveDrawerDescription>
          </ResponsiveDrawerHeader>
          <ResponsiveDrawerBody className={css({ minW: '0', pb: '8' })}>
            <div className={css({ display: 'flex', flexDirection: 'column' })}>
              {Object.entries(buildInfo).map(([key, value]) => {
                if (key === 'display') return null;
                return (
                  <div
                    key={key}
                    className={css({
                      display: 'flex',
                      borderBottomWidth: '1px',
                      py: '2',
                      textStyle: 'sm',
                      _first: { borderTopWidth: '1px' },
                    })}
                  >
                    <div
                      className={css({
                        w: '24',
                        fontWeight: 'medium',
                        color: 'fg.muted',
                        textTransform: 'capitalize',
                      })}
                    >
                      {key}
                    </div>
                    <div
                      className={css({
                        minW: '0',
                        flex: '1',
                        fontFamily: 'mono',
                        wordBreak: 'break-word',
                      })}
                    >
                      {value}
                    </div>
                  </div>
                );
              })}
            </div>
          </ResponsiveDrawerBody>
        </ResponsiveDrawerContent>
      </ResponsiveDrawer>
    </>
  );
};
