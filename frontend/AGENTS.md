# AGENTS.md (frontend)

Frontend conventions and the skill index for this app. The backend (`../backend/`, FastAPI) follows `../backend/AGENTS.md` — do not infer frontend rules onto it, or vice versa.

Read these at the start of every session, before you touch `frontend/` code:

- `DESIGN.md` — the visual source of truth: colors, typography, spacing, elevation, shapes, motion, and voice.
- `AGENTS.md` (this file) — frontend rules (layers, naming, placement, theme, verification).

`DESIGN.md` wins on visual design and motion. This file wins on code structure, naming, layers, and theme-token usage. Where a skill and these files disagree, these files win.


## Styling authority

Stitch and `DESIGN.md` lead all styling and visual decisions: colors, typography, spacing, elevation, shapes, motion, and voice. `AGENTS.md` governs code only (structure, naming, layers, theme-token usage). When a Stitch design or `DESIGN.md` and `AGENTS.md` differ on styling, Stitch and `DESIGN.md` win. Code rules implement those visuals but never override them.

Where a skill, Stitch, and the repo docs disagree on styling: Stitch and `DESIGN.md` win. Where they disagree on code structure, naming, layers, or theme-token usage: this file wins. Code rules implement the visuals but never override them.

`expo-animation` is the only motion skill. It covers implementation mechanics only (Reanimated, gestures, haptics). `DESIGN.md` and `theme.motion` win on what moves and its values; do not add springs, bounce, loops, or extra motion unless `DESIGN.md` or the Stitch design asks for it.

## Conventions

### `src/api/` structure

```
src/api/
├── server/                 # Django REST via axios — only HTTP calls
│   ├── client.ts           # createAxiosInstance (the axios factory)
│   ├── summary.ts          # filename = Django route segment (singular)
│   └── quiz.ts
├── services/               # one file per Supabase TABLE, filename = singular of table name
│   ├── summary.ts          # only functions that call supabase.from("...")
│   ├── quiz.ts
│   ├── profile.ts
│   ├── paging.ts           # shared page reader (fetchPage) — exception, not a table
│   └── auth.ts             # session helper (getUserIdAsync) — exception, not a table
├── mappers/                # pure row → view-model functions, one file per table (summary.ts, quiz.ts)
├── storage/                # one file per Supabase STORAGE BUCKET
│   └── summary-bucket.ts   # only functions that call supabase.storage
├── queries/                # react-query hooks — the layer screens/components should call; filenames also singular (summary.ts, quiz.ts, profile.ts)
├── cache/                  # cache edits + realtime link; filenames singular (summary.ts, quiz.ts), plus keys.ts
├── hooks/  types/
```

- **Table names are authoritative** (plural, as in the DB). Confirm from `supabase/migrations/` or `supabase/types/supabase.data.types.ts` before naming a file (tables: `profiles`, `summaries`, `quizzes`; bucket: `summary_bucket`). **Filenames take the singular** of the table across `api/` (`summaries` → `services/summary.ts`, `queries/summary.ts`), consistent with `server/` and `types/`.
- **Layer dependencies** (no cycles):
  - `queries` → `services` | `storage` | `server`
  - `services` → `mappers` (to turn a row into its view model)
  - `cache` → `mappers` | `hooks` (the realtime channel hook)
  - `mappers` → `types` only (✗ `services`, ✗ supabase, ✗ React)
  - `server` → `services` only, for the error-status fallback (`markSummaryError`)
  - `services` ✗ `storage` ✗ `server` ✗ `queries` ✗ `cache`
- **Named exports only** in `src/api/` — no default exports.
- **Types hold shapes, mappers hold conversions.** `src/api/types/` declares the table shapes: the raw `*Row`, the joined select shapes (`*RowWithQuiz`, `*RowWithSummary`, …) and the view models (`Summary`, `Quiz`, `QuizListItem`). `src/api/mappers/` turns a row into its view model. `services/` only calls supabase: no type declarations and no mapper functions inside it. `cache/` declares no types.
- **Cache edits go through `cache/`**: screens and components call `useSummaryCache` / `useQuizCache` / `useSummaryRealtimeSync` / `useQuizRealtimeSync`; raw `queryClient.setQueryData` stays inside `cache/`. `cache/keys.ts` owns the query keys. A cross-list rule (a summary and its quiz move together) lives in the cache hook that owns the delete, with a comment saying so. Both realtime sync hooks mount once in `src/app/_layout.tsx` (`RealtimeSync`), so a list screen that unmounts does not drop events.
- Supabase fallback writes belong in `services/` (`markSummaryError(id)`), never inline in `server/` request functions.

### Naming

Casing tells you what a thing is before you open it.

- **Folders:** `lowercase` / kebab-case are containers and namespaces — `features/`, `screens/`, `list/`, `pdf-view/`, `hooks/`, `ui/`, `navigation/`, `app/`. **PascalCase is a component unit**: one component split across files, whose `index.tsx` is the component — `Actions/`, `FloatingTabBar/`. No PascalCase folder inside a PascalCase folder; subcomponents are sibling files (`List/index.tsx` + `ListItem.tsx`).
- **Files:** PascalCase **iff** the module's primary export is a React component (`Countdown.tsx`); kebab-case for everything else (`use-quiz-tracking.ts`, `types.ts`, `sound-provider.tsx`). Extension follows content: `.tsx` only when the file contains JSX.
- **`index.ts` vs `index.tsx`:** a barrel / public surface uses `index.ts`; a screen or component unit uses `index.tsx`.
- **Feature-owned screens:** `features/<feature>/screens/<screen>/` with short role names only — no feature prefix, no `screen` suffix (`list/`, `creation/`, `play/`, `result/`, `sign-in/`, `pdf-view/`, `account/`).
- **Component names inside a feature:** use role names only — never repeat the owning feature (`features/quiz/screens/list/Card.tsx` → `Card`, not `QuizCard`; `Actions/`, `List/`, `Header.tsx`, `FinishView.tsx`). Keep a qualifier only when it names a different domain object (`SummaryPicker`, `QuestionForm`) or marks a cross-feature public export (`SummaryBase`). Screen orchestrator functions keep feature-qualified names (`QuizListScreen`) for DevTools; hooks are named exports and keep descriptive domain names (`useQuizTracking`).
- **Route files** in `src/app/` follow Expo Router naming (`_layout.tsx`, `index.tsx`, `[id].tsx`, `(tabs)/`, `auth/`). Screen routes are the composition layer (see below); layout files own navigator config.
- **List components** whose primary render is a list still carry a `List` role: `List/`, `List.tsx`, `ListSection.tsx` — without a feature prefix.
- **Exceptions:** feature public-surface barrels. (`App.tsx` is gone — `package.json` points `main` at `./index.js`, which configures Unistyles then loads `expo-router/entry`.)
- Case-sensitive filesystems (Linux CI, Android builds): imports must match path casing exactly. Case-only renames need two-step `git mv` (`git mv Quiz tmp && git mv tmp quiz`) so macOS checkouts stay safe.

### Feature structure and routing

```
src/
├── api/                              # unchanged — see above
├── theme/  constants/  utils/        # cross-cutting
├── components/
│   ├── ui/                           # shared presentational primitives
│   └── navigation/                   # AppHeader, MainHeader, UserBadge, FloatingTabBar/
├── features/
│   └── <feature>/
│       ├── index.ts                  # public surface — only when consumed outside the feature
│       ├── components/               # shared by 2+ screens of this feature
│       ├── hooks/  utils/  constants/   # non-component units shared by 2+ screens
│       └── screens/<screen>/
│           ├── index.tsx             # orchestrator + state
│           └── <Section>.tsx         # sections directly here, never in a components/ folder
└── app/                              # file-based routes — composition layer around feature screens
    ├── _layout.tsx                   # providers, realtime sync, root Stack + Stack.Protected
    ├── index.tsx                     # boot screen: fonts, nav bar, loader, session redirect
    ├── auth/{_layout,sign-in,sign-up}.tsx
    ├── (tabs)/                       # exactly three files
    │   ├── _layout.tsx               # Tabs + FloatingTabBar + MainHeader
    │   ├── summary.tsx               # /summary
    │   └── quiz.tsx                  # /quiz
    ├── summary/                      # sibling of (tabs), own Stack
    │   ├── _layout.tsx
    │   └── create.tsx  [id].tsx  pdf-preview/[summaryId].tsx
    ├── quiz/                         # sibling of (tabs), own Stack
    │   ├── _layout.tsx
    │   └── play/[id].tsx  result/[id].tsx
    ├── quiz-create.tsx               # /quiz-create — root screen, card presentation, fade
    ├── profile/index.tsx
    └── creation-success/[kind].tsx
```

- **Every screen** lives at `features/<feature>/screens/<screen>/` — no exceptions and no `src/screens/`.
- **Expo Router owns navigation.** There are no hand-written navigators, param-list types, or `linking.ts`. Screen route files export a named route component that renders `<ScreenBoundary><Screen /></ScreenBoundary>` — bare `export { default } from` is not detected by the router's scanner. There is no `(app)` group: the root layout lists `index`, `auth`, and the protected screens (`(tabs)`, `summary`, `quiz`, `quiz-create`, `profile/index`, `creation-success/[kind]`) directly in its `Stack`. Quiz creation is `/quiz-create`, a root-stack screen (`presentation: "transparentModal"`, `animation: "fade"`, transparent scene) that presents its expandable `BottomSheetModal`; the nested `quiz/` stack keeps its standard card navigation for play/result. The bottom sheet uses `BottomSheetFlatList` so summary scrolling coordinates with sheet gestures. `(tabs)` has exactly three files — a flat tab file and a same-named feature folder are different URLs (`summary.tsx` → `/summary`, `summary/create.tsx` → `/summary/create`), not a conflict. A directory with `_layout.tsx` registers under its folder name (`summary`, `quiz`, `auth`); one without registers as `folder/index` (`profile/index`). Use the exact name in `<Stack.Screen>`/`<Tabs.Screen>` and keyed maps, or the layout warns and lookups return `undefined`. Navigation uses `useRouter`, `useLocalSearchParams`, `<Link>`, and typed hrefs. Deep links come from file paths — the one legacy URL `/summarize` is redirected to `/summary/create` by the `expo-router` plugin in `app.json`. `experiments.typedRoutes` is on; `web.output` stays `single`.
- **Route files are the composition layer.** Every screen route renders `<ScreenBoundary>` (error boundary + Suspense with a `LoadingScreen` fallback) around the feature screen. A screen-local context the route must mount is a named export of that screen folder's `index.tsx` — e.g. `QuizSoundProvider` — and is wrapped there, not in the screen. Screen files own only UI and state: no Suspense, no providers, no boundaries. `ThemedScreen` is a plain themed `View`.
- **Boot screen owns startup; root layout owns the shell.** `index.js` only configures Unistyles before `expo-router/entry` (Expo Router evaluates route modules before layouts). `src/app/index.tsx` calls `SplashScreen.preventAutoHideAsync()` at module scope, loads fonts, hides the Android nav bar, renders `LoadingScreen` until fonts and session resolve, then redirects to `/auth/sign-in` or `/summary` using `useSession()`. `src/app/_layout.tsx` wraps the navigator in `SafeAreaProvider`, `QueryClientProvider`, `GestureHandlerRootView`, `BottomSheetModalProvider`, and `Toast`, mounts `RealtimeSync` once, and drives `Stack.Protected` from the same `useSession()` hook.
- Pick the deepest tier covering **all** consumers; consumers count transitively. One screen → inside that screen folder. 2+ screens of one feature → that feature's `components/`, `hooks/`, `utils/`, or `constants/`. Across features → the owning feature's `index.ts`. Generic UI → `components/ui/`; navigator chrome → `components/navigation/`; domain-agnostic helpers → `src/utils/` or `src/hooks/`. `src/api/` is the only layer that stays outside features.
- **Shared across features:** the component stays in the owning feature and is re-exported from that feature's `index.ts`. Consumers import `@/src/features/<owner>` — never `@/src/features/<owner>/components/...` or `/screens/...`. Today the only such export is `SummaryBase` (shared by the summary list and quiz creation). The ESLint deep-import pattern is scoped to `src/features/**`, so `src/app/` route files can import screens.
- **No cycles.** A feature may import another feature's public surface; two features must not import each other. `import/no-cycle` and the deep-import pattern in `eslint.config.js` enforce this. If two features need each other, extract the shared concept upward (`components/ui/` or `src/utils/`).
- **Promotion trigger:** when a domain component is used by 3+ features and no longer has a clear owner, move it to a top-level shared domain folder. That is a deliberate decision, not an automatic consequence of a second consumer.
- `components/navigation/` may import from `ui/`, never the reverse.

### Screen orchestrator rule

- `<screen>/index.tsx` is only the orchestrator + state holder: it composes section components and passes `onX` props. Sections are sibling files in the same screen folder and own their markup **and** their `StyleSheet` slice. A section with supporting files becomes a PascalCase folder (`Actions/`, `Form/`) whose `index.tsx` is the section.
- Sibling imports within a folder are fine — the screen folder is itself a unit. Intra-feature cross-folder imports are relative (`../../hooks/use-summary-creation-form`); cross-feature imports go through the public surface.
- **Context only at ≥3 levels of prop drilling.** Same-level sections receive props from the screen (or a screen-local hook like `use-summary-creation-form.ts`), not context.
- **`export default` is always the last statement of the file** when other declarations share it (applies repo-wide, except barrels).

### Theme

`src/theme/` is the only place design values exist; `unistyles.ts` registers it. Screens and components read it through `useUnistyles()` or `StyleSheet.create(theme => ...)`.

**Design source of truth — `DESIGN.md`.** It defines the current visual system and the component sheets. Redesigns start in Stitch with the Stitch skills, then `stitch-react-native` brings the design into the app. The rules below still win as code conventions: keep all values in `theme` tokens and add no raw colors or sizes. Move the DESIGN.md values into `src/theme/` before you use them in screens.

- **No raw colors outside `src/theme`** (ESLint enforces: no hex literals, no palette imports). Theme colors follow the Stitch token names in `DESIGN.md`, written in camelCase in `src/theme/colors.ts`: `background` for the app background, `surface` and `surfaceContainerLow`/`surfaceContainerLowest` for inset wells and cards, `primary` for main controls, `secondary` for accents, and `error`/`success`/`warning`/`info` with matching `*Container` backgrounds.
- **One appearance only.** Do not add a light/dark theme split or adaptive theme switching.
- **Semantic colors follow the Stitch component sheets.** Solid fills allowed by the mockups: `primary` for primary/with-icon buttons, `accent` (`secondary` with `onSecondary` text) for the summary "Read Summary" CTA, and `destructive` (`error` with `onError` text) for the failed-summary "Retry" CTA and destructive alerts. Elsewhere semantic colors are icon color, border/ring, container background, or badge text; `destructive-icon` pairs an `error` icon with an `errorContainer` pressed tint, and quiet controls use `ghost` on neutral surfaces.
- **Surface separation is by value, not hue.** Don't tint whole screens; brand is an accent.
- **Typography** comes from the named ramp in `theme.type` (`hero`…`overline`). Use `<ThemedText variant tone>` — no `fontSize`, `fontWeight`, or `color` props, and no ad-hoc sizes in `StyleSheet`.
- **Spacing/size/radius/border/elevation/motion** come from `theme.space`, `theme.size`, `theme.radius`, `theme.border`, `theme.elevation`, `theme.motion`. Use `theme.radius.full` for pills.
- **Press feedback** follows Stitch `ThemedButton` (`src/components/ui/ThemedButton.tsx`, the single button primitive — icon and/or title only, no `children`): a `motion.fast` (120ms) ease-out pressed tint with haptics, no scale. Its variants match `components/button.html` exactly: `primary`, `secondary`, `with-icon`, `accent`, `destructive`, `destructive-icon`, `icon` (40dp), and `ghost`. Composite press surfaces (custom rows, cards, chips, tiles) use `PressableSurface` (`src/components/ui/PressableSurface.tsx`) for the same tint and haptics; `ActionTile` is a vertical tile wrapper over `PressableSurface`. Pass `haptic` (`impact`/`selection`/`none`) for intent and `overlayRadius` on surfaces. `TouchableOpacity`/`TouchableHighlight` are still lint errors outside `src/components/ui`. Unistyles variants are static — never animate through them.
- **Haptics:** impact on primary/destructive actions, selection on rows/options/filters, notification on answer reveal and quiz finish.

### `supabase/types/supabase.data.types.ts`

Generated file. Do not hand-edit; it was once corrupted by capturing TTY output (interactive CLI prompts pasted into the file). If regenerating, redirect CLI output to a file, never through a TTY prompt.

### Verification

```sh
cd frontend
npx tsc --noEmit        # must exit 0
npx eslint src          # baseline: 0 errors / 0 warnings — do not increase
npx expo start -c       # after renames: clear Metro cache
```

- Do **not** use `yarn` for anything: `/usr/bin/yarn` on this machine is an unrelated Python tool. Use `npx expo lint` / `npx eslint` (never `yarn lint`) and `npm install` (never `yarn install` — `npx expo install` also defaults to yarn here when a `yarn.lock` exists). `package-lock.json` is the lockfile.
- npm does not always hoist transitive deps that Metro needs (`expo-asset` ended up nested under `expo/` and unresolvable from `expo-font`). Such packages must be declared as **direct dependencies** in `package.json` so they land top-level. Keep `@babel/runtime` on 7.x — a Babel 8 peer install breaks dev bundles with `Unable to resolve "@babel/runtime/regenerator"`.
- `npx eslint src` also enforces the feature-boundary rules (no deep imports into another feature, no import cycles). Both `eslint-plugin-import` and `eslint-import-resolver-typescript` are declared as direct devDependencies for that reason.

### Known gap: no app test suite

There are no automated app tests. Verification is `npx tsc --noEmit`, `npx eslint src`, then `npx expo start -c` and a manual navigation smoke test. Adding tests (`jest-expo` + `@testing-library/react-native`, starting with pure mapper/util tests that need no mocks) is a separate follow-up — do not bundle a test framework into a structural refactor.

### Layer note: summary creation orchestration

Upload (storage) + insert (services) for summary creation is orchestrated in the screen-local hook `features/summary/screens/creation/hooks/use-submit-summary.ts`, not in `api/` — single consumer, and `queries/` stays read-only. `services/` remains records-only (`insertSummary`).
