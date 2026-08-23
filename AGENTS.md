# Next.js Project Guide

This is a Next.js App Router portfolio built with TypeScript, React, and Tailwind CSS v4.

## Working rules

- Apply SOLID principles pragmatically: keep components and modules focused on one responsibility; extend stable code through composition and typed props; use small purpose-built prop interfaces; and keep data or configuration separate from presentation where practical. Avoid abstractions until they solve a real reuse or complexity problem.
- Keep route components server-rendered by default. Add `'use client'` only when a component needs browser APIs, event handlers, or React client hooks.
- Use `next/image` for static and remote images. Supply meaningful `alt` text, `sizes` for responsive `fill` images, and `priority` only for the above-the-fold LCP image.
- Use `next/font` or the existing local `@font-face` declaration for fonts; do not add render-blocking external font stylesheets.
- Define page-level SEO data through the Metadata API in `app/layout.tsx` or the applicable route segment.
- Keep components focused and colocated under `app/components/`. Prefer typed props and avoid `any`.
- Preserve the existing responsive Tailwind design. Prefer semantic HTML and keyboard-accessible native elements.
- Never expose secrets in client components or commit environment values. Use server-only environment access when needed.

## Next.js guidance

For implementation work, read `skills/next-best-practices/SKILL.md`. It is intentionally concise and routes to the version-matched Next.js documentation when it is available.

## Change boundaries

- Do not modify generated output such as `.next/`.
- Do not add dependencies unless they materially support the requested feature.
- Update this file and the relevant skill when project conventions change.
- Do not run yarn build and yarn lint after every prompt, I will do it manually.

## Behavioural guidelines
Behavioral guidelines to reduce common LLM coding mistakes. Merge with project-specific instructions as needed.

Tradeoff: These guidelines bias toward caution over speed. For trivial tasks, use judgment.

1. Think Before Coding

Don't assume. Don't hide confusion. Surface tradeoffs.

Before implementing:

State your assumptions explicitly. If uncertain, ask.
If multiple interpretations exist, present them - don't pick silently.
If a simpler approach exists, say so. Push back when warranted.
If something is unclear, stop. Name what's confusing. Ask.
2. Simplicity First

Minimum code that solves the problem. Nothing speculative.

No features beyond what was asked.
No abstractions for single-use code.
No "flexibility" or "configurability" that wasn't requested.
No error handling for impossible scenarios.
If you write 200 lines and it could be 50, rewrite it.
Ask yourself: "Would a senior engineer say this is overcomplicated?" If yes, simplify.

3. Surgical Changes

Touch only what you must. Clean up only your own mess.

When editing existing code:

Don't "improve" adjacent code, comments, or formatting.
Don't refactor things that aren't broken.
Match existing style, even if you'd do it differently.
If you notice unrelated dead code, mention it - don't delete it.
When your changes create orphans:

Remove imports/variables/functions that YOUR changes made unused.
Don't remove pre-existing dead code unless asked.
The test: Every changed line should trace directly to the user's request.

4. Goal-Driven Execution

Define success criteria. Loop until verified.

Transform tasks into verifiable goals:

"Add validation" → "Write tests for invalid inputs, then make them pass"
"Fix the bug" → "Write a test that reproduces it, then make it pass"
"Refactor X" → "Ensure tests pass before and after"
For multi-step tasks, state a brief plan:

1. [Step] → verify: [check]
2. [Step] → verify: [check]
3. [Step] → verify: [check]
Strong success criteria let you loop independently. Weak criteria ("make it work") require constant clarification.

These guidelines are working if: fewer unnecessary changes in diffs, fewer rewrites due to overcomplication, and clarifying questions come before implementation rather than after mistakes.