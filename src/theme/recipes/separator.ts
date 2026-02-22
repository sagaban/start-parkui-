import { defineRecipe } from '@pandacss/dev';

export const separator = defineRecipe({
  className: 'separator',
  base: {
    shrink: 0,
    bg: 'border',
  },
  defaultVariants: {
    orientation: 'horizontal',
  },
  variants: {
    orientation: {
      horizontal: {
        height: '1px',
        width: '100%',
      },
      vertical: {
        width: '1px',
        height: 'auto',
        alignSelf: 'stretch',
      },
    },
  },
});
