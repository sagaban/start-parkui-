export const conditions = {
  extend: {
    light: ':root &, .light &',
    dark: '.dark &',
    invalid: '&:is(:user-invalid, [data-invalid], [aria-invalid=true])',
    hover: '&:not(:disabled):hover',
    active: '&:not(:disabled):active',
    checked:
      '&:is(:checked, [data-checked], [data-state=checked], [aria-checked=true], [data-state=indeterminate])',
    on: '&:is([data-state=on])',
    pinned: '&:is([data-pinned])',
    sidebarCollapsibleIcon: '[data-collapsible=icon] &',
    sidebarCollapsibleOffcanvas: '[data-collapsible=offcanvas] &',
    sidebarStateCollapsed: '[data-state=collapsed] &',
    sidebarSideLeft: '[data-side=left] &',
    sidebarSideRight: '[data-side=right] &',
    sidebarVariantFloating: '[data-variant=floating] &',
    sidebarVariantInset: '[data-variant=inset] &',
  },
} as const;
