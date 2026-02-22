// Re-export Menu as DropdownMenu for compatibility
export type { RootProps as DropdownMenuProps } from '~/components/ui/menu';
export {
  Root as DropdownMenu,
  Arrow as DropdownMenuArrow,
  ArrowTip as DropdownMenuArrowTip,
  CheckboxItem as DropdownMenuCheckboxItem,
  Content as DropdownMenuContent,
  Context as DropdownMenuContext,
  ItemGroup as DropdownMenuGroup,
  Item as DropdownMenuItem,
  ItemIndicator as DropdownMenuItemIndicator,
  ItemGroupLabel as DropdownMenuLabel,
  Positioner as DropdownMenuPositioner,
  RadioItemGroup as DropdownMenuRadioGroup,
  RadioItem as DropdownMenuRadioItem,
  Separator as DropdownMenuSeparator,
  TriggerItem as DropdownMenuSubTrigger,
  Trigger as DropdownMenuTrigger,
} from '~/components/ui/menu';
