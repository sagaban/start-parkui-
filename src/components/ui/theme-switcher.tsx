import {
  MenuContent,
  MenuItem,
  MenuItemIndicator,
  MenuPositioner,
  MenuRoot,
  MenuTrigger,
} from '@ark-ui/react/menu';
import type { TFunction } from 'i18next';
import {
  CheckIcon,
  ChevronsUpDownIcon,
  MoonIcon,
  SunIcon,
  SunMoonIcon,
} from 'lucide-react';
import { useTheme } from 'next-themes';
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { css } from 'styled-system/css';
import { Box, VisuallyHidden } from 'styled-system/jsx';
import { match } from 'ts-pattern';

import { Button } from './button';

export const themes = ['system', 'light', 'dark'] as const;

const menuContentClass = css({
  minW: '8rem',
  overflow: 'hidden',
  rounded: 'l2',
  bg: 'gray.2',
  p: '1',
  shadow: 'lg',
  borderWidth: '1px',
  borderColor: 'border',
  zIndex: 'dropdown',
});

const menuItemClass = css({
  display: 'flex',
  alignItems: 'center',
  gap: '2',
  cursor: 'pointer',
  rounded: 'l1',
  px: '2',
  py: '1.5',
  fontSize: 'sm',
  outline: 'none',
  _hover: { bg: 'fg.subtle/10' },
  _focus: { bg: 'fg.subtle/10' },
});

function ThemeIcon({ theme }: { theme: (typeof themes)[number] }) {
  return (
    <Box as="span" opacity="0.5" display="inline-flex" alignItems="center">
      {match(theme)
        .with('system', () => <SunMoonIcon />)
        .with('light', () => <SunIcon />)
        .with('dark', () => <MoonIcon />)
        .exhaustive()}
    </Box>
  );
}

function themeLabel(
  theme: (typeof themes)[number],
  t: TFunction<readonly ['common']>
): string {
  return match(theme)
    .with('system', () => t('common:themes.values.system'))
    .with('light', () => t('common:themes.values.light'))
    .with('dark', () => t('common:themes.values.dark'))
    .exhaustive();
}

export const ThemeSwitcher = (props: { iconOnly?: boolean }) => {
  const { t } = useTranslation(['common']);
  const { theme, setTheme } = useTheme();
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    // Hydration guard for next-themes (avoids mismatch before client mount)
    /* eslint-disable @eslint-react/hooks-extra/no-direct-set-state-in-use-effect, react-hooks/set-state-in-effect */
    setHydrated(true);
    /* eslint-enable @eslint-react/hooks-extra/no-direct-set-state-in-use-effect, react-hooks/set-state-in-effect */
  }, []);

  if (!hydrated) {
    return <Box w="9" h="9" flexShrink={0} />;
  }

  const currentTheme = (theme ?? 'system') as (typeof themes)[number];
  const safeTheme = themes.includes(currentTheme) ? currentTheme : 'system';

  return (
    <MenuRoot>
      <MenuTrigger asChild>
        <Button
          variant="plain"
          color="fg.muted"
          size={props.iconOnly ? 'sm' : 'md'}
        >
          <ThemeIcon theme={safeTheme} />
          {props.iconOnly ? (
            <VisuallyHidden>{themeLabel(safeTheme, t)}</VisuallyHidden>
          ) : (
            <>
              <Box as="span">{themeLabel(safeTheme, t)}</Box>
              <Box
                as="span"
                opacity="0.5"
                display="inline-flex"
                alignItems="center"
              >
                <ChevronsUpDownIcon />
              </Box>
            </>
          )}
        </Button>
      </MenuTrigger>
      <MenuPositioner>
        <MenuContent className={menuContentClass}>
          {themes.map((item) => (
            <MenuItem
              key={item}
              value={item}
              className={menuItemClass}
              onSelect={() => {
                setTheme(item);
              }}
            >
              <MenuItemIndicator>
                <Box
                  as="span"
                  mt="0.5"
                  display="inline-flex"
                  opacity={safeTheme === item ? 1 : 0}
                >
                  <CheckIcon />
                </Box>
              </MenuItemIndicator>
              {t(`common:themes.values.${item}`)}
            </MenuItem>
          ))}
        </MenuContent>
      </MenuPositioner>
    </MenuRoot>
  );
};
