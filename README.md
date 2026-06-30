# paper-ui

A warm, accessible React component library inspired by Anthropic's design language — paper-warm surfaces, a confident clay accent, an editorial type system, and a complete set of primitives. Ships a single CSS file with light/dark theming via a `data-theme` attribute.

> **Note on naming & brand:** `paper-ui` is a neutral placeholder name. Anthropic's real typefaces (Styrene, Tiempos) are proprietary — this library uses close free substitutes (Hanken Grotesk, Newsreader). Rename the package and swap fonts/tokens to fit your own brand before publishing.

## Install

```bash
npm install paper-ui
```

Peer dependencies: `react >= 18`, `react-dom >= 18`.

## Setup

Import the stylesheet once at your app root and wrap your tree in the providers you need:

```tsx
import { ThemeProvider, ToastProvider } from "paper-ui";
import "paper-ui/styles.css";

export default function App({ children }) {
  return (
    <ThemeProvider defaultTheme="light">
      <ToastProvider>{children}</ToastProvider>
    </ThemeProvider>
  );
}
```

`ThemeProvider` stamps `data-theme="light|dark"` on `<html>` and persists the choice to `localStorage`. Use the `ThemeToggle` component or `useTheme()` to switch.

## Usage

```tsx
import { Button, Field, Input, Badge, Table, useToast, Icons } from "paper-ui";

function Example() {
  const { toast } = useToast();
  return (
    <>
      <Field label="Workspace name" hint="Visible to all members.">
        <Input defaultValue="Acme AI" />
      </Field>
      <Button leftIcon={<Icons.Plus className="pui-icon" />} onClick={() => toast({ tone: "success", title: "Saved" })}>
        Save
      </Button>
      <Badge tone="green" dot>Active</Badge>
    </>
  );
}
```

## Components

| Group | Exports |
| --- | --- |
| **Actions** | `Button` |
| **Forms** | `Field`, `Input`, `SearchInput`, `Textarea`, `Select`, `Checkbox`, `Switch`, `RadioGroup`, `Slider` |
| **Display** | `Badge`, `Tag`, `Avatar`, `AvatarGroup`, `Card`, `StatCard`, `Progress`, `Spinner`, `Skeleton`, `EmptyState` |
| **Disclosure** | `Accordion` + `AccordionItem`, `Tabs` + `TabList` / `Tab` / `TabPanel` |
| **Data** | `Table` (typed, sortable) |
| **Navigation** | `Breadcrumbs`, `Pagination`, `Segmented` |
| **Feedback** | `Alert`, `ToastProvider` + `useToast` |
| **Overlay** | `Modal`, `Tooltip`, `DropdownMenu` + `MenuSeparator` |
| **Theme** | `ThemeProvider`, `useTheme`, `ThemeToggle` |
| **Icons** | `Icons.*` (stroke icon set) |

Every component is individually tree-shakeable and fully typed.

## Theming

All visual values are CSS custom properties prefixed `--pui-*`, defined for `[data-theme="light"]` and `[data-theme="dark"]` in `styles.css`. Override them anywhere in your own CSS to re-skin:

```css
:root {
  --pui-accent: #4f7a5b;        /* change the brand accent */
  --pui-radius: 12px;           /* rounder corners everywhere */
  --pui-font-sans: "Inter", system-ui, sans-serif;
}
```

Key tokens: `--pui-bg`, `--pui-panel`, `--pui-card`, `--pui-text`, `--pui-muted`, `--pui-border`, `--pui-accent`, `--pui-green / amber / red / blue`, `--pui-radius*`, `--pui-shadow*`, `--pui-font-*`.

## Develop

```bash
npm install
npm run build      # bundle with tsup → dist/ (esm + cjs + d.ts + styles.css)
npm run dev        # watch mode
npm run typecheck
```

## Publish to npm

The `paper-ui` name is already taken on npm (v0.6.0). Before publishing, pick a unique name — typically a scoped package such as `@your-npm-username/paper-ui`:

1. Edit `package.json` and set `"name": "@your-npm-username/paper-ui"`.
2. Optionally add repository metadata:

   ```json
   "repository": {
     "type": "git",
     "url": "https://github.com/your-username/your-repo.git"
   },
   "bugs": "https://github.com/your-username/your-repo/issues",
   "homepage": "https://github.com/your-username/your-repo#readme"
   ```

3. Log in to npm (one-time): `npm login`
4. From this `paper-ui/` folder (or the monorepo root with `-w paper-ui`):

   ```bash
   npm run build
   npm run pack:check   # preview tarball contents
   npm publish --access public   # required for scoped packages
   ```

`prepublishOnly` runs build + typecheck automatically before `npm publish`.

### Test locally before publishing

```bash
npm run build
npm pack                 # creates paper-ui-0.1.0.tgz in this folder
cd ../example            # or any consumer app
npm install ../paper-ui/paper-ui-0.1.0.tgz
```

## License

MIT
