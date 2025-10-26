# Contributing Guide

## Development Setup

1. **Install dependencies:**

   ```bash
   pnpm install
   ```

2. **Start development server:**
   ```bash
   pnpm dev
   ```
   This starts Vite dev server at http://localhost:5173

## Pre-Commit Hooks

This project uses **Husky** and **lint-staged** to ensure code quality. Every commit automatically runs:

### What Runs on Pre-Commit

For **TypeScript/TSX files** (`*.ts`, `*.tsx`):

1. ✨ **Prettier** - Auto-formats code and sorts imports
2. 🔧 **ESLint** - Auto-fixes linting issues
3. 🔍 **TypeScript** - Type checks (`tsc --noEmit`)

For **CSS/JSON/Markdown** (`*.css`, `*.json`, `*.md`):

1. ✨ **Prettier** - Auto-formats

### Import Sorting

Imports are automatically organized in this order:

1. `react` / `react-dom`
2. `@rjsf/*` packages
3. `@dnd-kit/*` packages
4. `zustand`
5. `@rjsf-builder/*` (our internal path aliases)
6. Local imports (`./` or `../`)

Example:

```typescript
import { useState } from 'react';
import { RJSFSchema } from '@rjsf/utils';
import { useSortable } from '@dnd-kit/sortable';
import { create } from 'zustand';
import { useBuilderStore } from '@rjsf-builder/store/builder-store';
import type { FormField } from '@rjsf-builder/types';
import { MyComponent } from './MyComponent';
```

## How It Works

When you run `git commit`:

1. **Husky** intercepts the commit
2. **lint-staged** runs on only staged files (fast!)
3. If fixes are applied, they're automatically added to the commit
4. If type errors exist, the commit is blocked
5. Fix errors, stage changes, commit again

## Manual Commands

You can also run these manually:

```bash
# Format all files
pnpm format

# Check formatting without changes
pnpm format:check

# Lint all files
pnpm lint

# Type check all files
pnpm typecheck

# Build for production
pnpm build
```

## Bypassing Pre-Commit (Not Recommended)

In rare cases where you need to bypass:

```bash
git commit --no-verify -m "your message"
```

⚠️ Use sparingly! CI/CD should still catch issues.

## Troubleshooting

### Pre-commit hook not running?

```bash
# Reinstall husky
pnpm prepare
```

### Type errors blocking commit?

```bash
# Check what's failing
pnpm typecheck

# Fix errors, then commit
```

### Import sorting looks wrong?

Check `.prettierrc` for the `importOrder` configuration.

## Making Changes

1. Create a feature branch
2. Make your changes
3. Commit (pre-commit hooks run automatically)
4. Push and create PR

That's it! The hooks ensure consistency automatically. 🎉
