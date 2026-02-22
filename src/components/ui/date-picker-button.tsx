import { CalendarIcon } from 'lucide-react';
import { ComponentProps } from 'react';
import { useTranslation } from 'react-i18next';
import { css, cx } from 'styled-system/css';

import { Button } from '~/components/ui/button';

export type DatePickerButtonProps = ComponentProps<typeof Button>;

export const DatePickerButton = ({
  className,
  children,
  ...props
}: DatePickerButtonProps) => {
  const { t } = useTranslation(['components']);
  return (
    <Button
      variant="outline"
      className={cx(
        css({
          w: 'full',
          maxW: '60',
          justifyContent: 'flex-start',
          textAlign: 'left',
          fontWeight: 'normal',
          ...(!children ? { color: 'fg.muted' } : {}),
        }),
        className
      )}
      {...props}
    >
      <CalendarIcon />
      {children ?? t('components:datePickerButton.pickADate')}
    </Button>
  );
};
