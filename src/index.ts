/**
 * paper-ui — public API.
 *
 * Consumers import components from here and the stylesheet once:
 *   import { Button, ThemeProvider } from "paper-ui";
 *   import "paper-ui/styles.css";
 */

// Theme
export { ThemeProvider, useTheme, ThemeToggle } from "./theme";
export type { Theme, ThemeProviderProps } from "./theme";

// Utilities
export { cx, initials } from "./utils";

// Icons (handy for leftIcon / menu items, etc.)
export * as Icons from "./icons";

// Form
export { Button } from "./components/Button";
export type { ButtonProps, ButtonVariant, ButtonSize } from "./components/Button";
export {
  Field,
  Input,
  SearchInput,
  Textarea,
  Select,
  Checkbox,
  Switch,
  RadioGroup,
  Slider,
} from "./components/Form";
export type {
  FieldProps,
  InputProps,
  TextareaProps,
  SelectProps,
  CheckboxProps,
  SwitchProps,
  RadioGroupProps,
  RadioOption,
  SliderProps,
} from "./components/Form";

// Display
export {
  Badge,
  Tag,
  Avatar,
  AvatarGroup,
  Card,
  StatCard,
  Progress,
  Spinner,
  Skeleton,
  EmptyState,
} from "./components/Display";
export type {
  Tone,
  BadgeProps,
  TagProps,
  AvatarProps,
  AvatarGroupProps,
  AvatarSize,
  CardProps,
  StatCardProps,
  ProgressProps,
  EmptyStateProps,
} from "./components/Display";

// Disclosure & navigation
export { Accordion, AccordionItem } from "./components/Accordion";
export type { AccordionProps, AccordionItemProps } from "./components/Accordion";
export { Tabs, TabList, Tab, TabPanel } from "./components/Tabs";
export type { TabsProps } from "./components/Tabs";
export { Breadcrumbs, Pagination, Segmented } from "./components/Navigation";
export type { Crumb, PaginationProps, SegmentedProps } from "./components/Navigation";

// Data
export { Table } from "./components/Table";
export type { Column, TableProps } from "./components/Table";

// Feedback
export { Alert } from "./components/Alert";
export type { AlertProps, AlertTone } from "./components/Alert";
export { ToastProvider, useToast } from "./components/Toast";
export type { ToastOptions, ToastTone } from "./components/Toast";

// Overlay
export { Tooltip, DropdownMenu, MenuSeparator, Modal } from "./components/Overlay";
export type {
  TooltipProps,
  DropdownMenuProps,
  MenuItem,
  ModalProps,
} from "./components/Overlay";
export { Popover, Drawer } from "./components/Extras";
export type { PopoverProps, DrawerProps } from "./components/Extras";

// Utilities
export {
  Separator,
  Kbd,
  Link,
  ToggleGroup,
  Stepper,
  CodeBlock,
  List,
  ListItem,
} from "./components/Extras";
export type {
  SeparatorProps,
  LinkProps,
  ToggleOption,
  ToggleGroupProps,
  Step,
  StepperProps,
  CodeBlockProps,
} from "./components/Extras";
