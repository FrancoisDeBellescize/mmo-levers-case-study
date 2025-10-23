### React Exercise (1h) — Media Levers Tree

Build a recursive tree UI from local mock data.

#### What to build

- Recursive rendering of nodes from `src/data/media-tree.json` (arbitrary depth)
- Per-node expand/collapse
- Node selection
- Display the selected node path (e.g., "Marketing / Media / Paid / Social / Meta Ads Spend")
- Display the number of visible leaves in the expanded subtree

#### Getting started

```bash
npm install
npm run dev
```

#### Code review

Start with a quick code review of the provided V0. It is intentionally imperfect; identify trade-offs and improvement opportunities before implementing/refactoring.

#### Implementation

What to refactor (or not!):

- Recursive rendering of nodes from `src/data/media-tree.json` (arbitrary depth)
- Per-node expand/collapse
- Node selection
- Display the number of visible leaves in the expanded subtree

What to add:

- Display the selected node path (e.g., "Marketing / Media / Paid / Social / Meta Ads Spend")

#### Bonus (optional)

- Persist expanded state
- Text filter by name (show matches and their ancestors)
