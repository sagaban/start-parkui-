import { SearchIcon } from 'lucide-react';
import { ComponentProps, ReactNode, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { css } from 'styled-system/css';

import { Button } from '~/components/ui/button';
import * as Drawer from '~/components/ui/drawer';
import { SearchInput } from '~/components/ui/search-input';
import { Spinner } from '~/components/ui/spinner';

type Props = Omit<ComponentProps<typeof Button>, 'children' | 'onChange'> &
  Pick<ComponentProps<typeof SearchInput>, 'value' | 'onChange'> & {
    loading?: boolean;
    inputProps?: Omit<ComponentProps<typeof SearchInput>, 'value' | 'onChange'>;
  } & { label?: ReactNode };

const SearchButtonComponent = ({
  value,
  onChange,
  loading,
  inputProps,
  label,
  ...props
}: Props) => {
  const { t } = useTranslation(['components']);
  const [open, setOpen] = useState(false);
  const [internalValue, setInternalValue] = useState(value);

  return (
    <Drawer.Root
      open={open}
      onOpenChange={(details) => {
        onChange?.(internalValue ?? '');
        setOpen(details.open);
      }}
    >
      <Drawer.Trigger asChild>
        <Button size="xs" variant="plain" {...props}>
          {loading ? <Spinner /> : <SearchIcon />}
          <span className={css({ srOnly: true })}>
            {label || t('components:searchButton.label')}
          </span>
        </Button>
      </Drawer.Trigger>
      <Drawer.Backdrop />
      <Drawer.Positioner>
        <Drawer.Content>
          <Drawer.Header className={css({ srOnly: true })}>
            <Drawer.Title>
              {label || t('components:searchButton.label')}
            </Drawer.Title>
            <Drawer.Description />
          </Drawer.Header>
          <Drawer.Body className={css({ py: '4' })}>
            <SearchInput
              value={internalValue}
              delay={0}
              onChange={setInternalValue}
              size="lg"
              {...inputProps}
              onKeyDown={(event) => {
                if (event.key === 'Enter') {
                  setOpen(false);
                  onChange?.(internalValue ?? '');
                }
                inputProps?.onKeyDown?.(event);
              }}
            />
          </Drawer.Body>
        </Drawer.Content>
      </Drawer.Positioner>
    </Drawer.Root>
  );
};

export const SearchButton = (props: Props) => {
  return <SearchButtonComponent key={props.value} {...props} />;
};
