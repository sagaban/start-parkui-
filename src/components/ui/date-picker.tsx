'use client';

import type { ComponentProps } from 'react';

import { Input } from '~/components/ui/input';

/**
 * Minimal date picker wrapper (native input type="date").
 * Replace with Park UI Date Picker for full UX: https://park-ui.com
 */
export const DatePicker = (props: ComponentProps<typeof Input>) => {
  return <Input type="date" {...props} />;
};
