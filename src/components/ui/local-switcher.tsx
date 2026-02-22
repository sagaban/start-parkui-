import {
  MenuContent,
  MenuItem,
  MenuItemIndicator,
  MenuPositioner,
  MenuRoot,
  MenuTrigger,
} from '@ark-ui/react/menu';
import { CheckIcon, ChevronsUpDownIcon, LanguagesIcon } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { css } from 'styled-system/css';
import { Box, Flex, VisuallyHidden } from 'styled-system/jsx';

import { AVAILABLE_LANGUAGES, type LanguageKey } from '~/lib/i18n/constants';

import { Button } from './button';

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
  alignItems: 'flex-start',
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

export const LocalSwitcher = (props: { iconOnly?: boolean }) => {
  const { i18n, t } = useTranslation(['common']);

  return (
    <MenuRoot>
      <MenuTrigger asChild>
        <Button
          variant="plain"
          color="fg.muted"
          size={props.iconOnly ? 'sm' : 'md'}
        >
          <Box
            as="span"
            opacity="0.5"
            display="inline-flex"
            alignItems="center"
          >
            <LanguagesIcon />
          </Box>
          {props.iconOnly ? (
            <VisuallyHidden>
              {t(`common:languages.values.${i18n.language as LanguageKey}`)}
            </VisuallyHidden>
          ) : (
            <>
              <Box as="span">
                {t(`common:languages.values.${i18n.language as LanguageKey}`)}
              </Box>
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
          {AVAILABLE_LANGUAGES.map((language) => (
            <MenuItem
              key={language.key}
              value={language.key}
              className={menuItemClass}
              onSelect={() => {
                i18n.changeLanguage(language.key);
              }}
            >
              <MenuItemIndicator>
                <Box
                  as="span"
                  mt="0.5"
                  display="inline-flex"
                  opacity={i18n.language === language.key ? 1 : 0}
                >
                  <CheckIcon />
                </Box>
              </MenuItemIndicator>
              <Flex flexDirection="column" gap="0">
                <Box as="span">
                  {t(`common:languages.values.${language.key}`)}
                </Box>
                {language.key !== i18n.language && (
                  <Box as="span" fontSize="xs" opacity="0.6">
                    {t(`common:languages.values.${language.key}`, {
                      lng: language.key,
                    })}
                  </Box>
                )}
              </Flex>
            </MenuItem>
          ))}
        </MenuContent>
      </MenuPositioner>
    </MenuRoot>
  );
};
