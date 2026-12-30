# Architecture

## Layers

Imports go downwards only. ESLint refuses an import that goes the other way.

```text
pages/               one component per address; puts components together
components/<area>/   about, cv, case, home, work, game, layout, media
components/ui/       small pieces any area can use
app/  hooks/  lib/   addresses and boot, React hooks, plain functions
content/             texts, project data and their types; imports no code from above
styles/              design tokens, mixins, base styles
```

`prerender/` sits beside the app: it renders the same pages to static HTML at build time.

## Where to change what

| I want to change            | Go to                                                   |
| --------------------------- | ------------------------------------------------------- |
| a colour, size, duration    | `src/styles/tokens.scss`                                |
| a breakpoint or a mixin     | `src/styles/_media.scss`                                |
| the text of a case study    | `src/content/projects/<project>.ts`                     |
| the order of the projects   | `projectOrder` in `src/content/site.ts`                 |
| the CV                      | `src/content/cv.ts`, `src/components/cv/`               |
| the About page              | `src/content/about.ts`, `src/components/about/`         |
| how a block of a case looks | `src/components/case/blocks/`                           |
| the game                    | `src/components/game/`, its data in `src/content/game/` |

## Splitting work

A page only composes sections. Each section is its own component with its own stylesheet and reads its text from
`content/`, so two people can work on two sections without touching the same file.

State and effects that are more than a few lines live in a hook next to their only user (`components/game/hooks/`,
`components/case/hero/usePrototype.ts`); a hook used in several places lives in `src/hooks/`, and the app-wide ones in
`src/app/`.

## Adding a project

1. Add `src/content/projects/<name>.ts` exporting a `Project`.
2. Register it in `projects/index.ts`, add its tile to `projects/listings.ts` and its id to `projectOrder`.
3. Put its media in `src/assets/projects/<id>/` and run `npm run media`.

## Adding a kind of block

1. Add the type to the block union in `src/content/types.ts`.
2. Write the component in `components/case/blocks/` with its stylesheet beside it.
3. Handle it in `CaseBlock.tsx`, and in `prerender/markdown.ts` so the text version has it too.

The type checker points at every place that still needs the new type.

## Rules for components

- A component and its stylesheet sit side by side and share a name.
- Class names follow BEM: `block__element--modifier`; state classes start with `is-`.
- Text comes from `content/`, design values from tokens. A stylesheet may keep a layout measure that belongs only to
  that component; colours, timing, layers and type always go through a token.
