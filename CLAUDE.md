# Project: Meme Designer

## Documentation

All project documentation lives in Obsidian, under:

```
01_Projects/04_Ideas/Project dreams/Memes designer/
```

Key documents:
- `Iteration 1 plan.md` — current iteration task breakdown, architecture, state model, and Definition of Done
- `High level Agile implementation plan.md` — parent plan covering all iterations

When starting a new task or iteration, retrieve the relevant plan from Obsidian before proceeding.

## Stack

- Angular workspace (library + demo app pattern)
- Library: `projects/meme-designer/` — reusable `<meme-designer>` component
- Demo app: `projects/meme-designer-demo/` — development harness
- HTML5 Canvas, TypeScript

## Obsidian file editing

The `obsidian_patch_content` tool fails on headings that contain backticks or special characters (returns `invalid-target`). When you need to replace content in such a file:

1. Read the full file with `obsidian_get_file_contents`.
2. Delete it with `obsidian_delete_file` (set `confirm: true`).
3. Recreate it with `obsidian_append_content` using the full updated content.

Use `obsidian_patch_content` only for headings with plain alphanumeric text. For everything else, use the delete-and-recreate approach above.

## Dev

```bash
ng serve meme-designer-demo   # start dev server
ng build meme-designer-demo   # build demo app
ng build meme-designer        # build library
```
