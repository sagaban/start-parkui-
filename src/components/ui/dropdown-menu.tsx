// Re-export Menu as DropdownMenu for compatibility
export {
  Root as DropdownMenu,
  Trigger as DropdownMenuTrigger,
  Content as DropdownMenuContent,
  Item as DropdownMenuItem,
  ItemGroup as DropdownMenuGroup,
  ItemGroupLabel as DropdownMenuLabel,
  Separator as DropdownMenuSeparator,
  RadioItemGroup as DropdownMenuRadioGroup,
  RadioItem as DropdownMenuRadioItem,
  CheckboxItem as DropdownMenuCheckboxItem,
  ItemIndicator as DropdownMenuItemIndicator,
  Positioner as DropdownMenuPositioner,
  Arrow as DropdownMenuArrow,
  ArrowTip as DropdownMenuArrowTip,
  TriggerItem as DropdownMenuSubTrigger,
  Context as DropdownMenuContext,
} from '~/components/ui/menu';

export type { RootProps as DropdownMenuProps } from '~/components/ui/menu';
