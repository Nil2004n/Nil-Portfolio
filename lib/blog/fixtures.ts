import type { Post } from "./types";

/**
 * TEST-ONLY content for verifying layouts, code blocks and draft exclusion.
 * Never shown unless BLOG_TEST_FIXTURES=1. Not authored by the site owner.
 */
export type FixturePost = Post & { draft?: boolean };

export const fixturePosts: FixturePost[] = [
  {
    slug: "test-article-layout",
    title: "TEST FIXTURE: article layout check",
    summary: "Placeholder text used only to check typography, lists, tables and long lines.",
    publishedAt: "2026-01-02",
    tags: ["test-content"],
    isTestFixture: true,
    body: `This is **test-only content**. It exists to check how an article reads on narrow and wide screens.

## A heading

A paragraph with a [link](https://example.com), \`inline code\`, and a deliberately long unbroken string to test wrapping: ${"abcdefghij".repeat(12)}

- First list item
- Second list item
  - Nested item

1. Ordered one
2. Ordered two

> A block quote used to check its styling.

| Column A | Column B |
| --- | --- |
| One | Two |

### Raw HTML must not run

<script>window.__xss = true</script>
<img src=x onerror="window.__xss = true">
`,
  },
  {
    slug: "test-code-blocks",
    title: "TEST FIXTURE: code block check",
    summary: "Placeholder text used only to check fenced code blocks and horizontal scrolling.",
    publishedAt: "2026-01-03",
    tags: ["test-content", "code"],
    isTestFixture: true,
    body: `Test-only content for fenced code blocks.

\`\`\`bash
# A very long line to confirm the block scrolls inside itself and the page does not overflow
echo "${"0123456789".repeat(20)}"
\`\`\`

\`\`\`python
def hello(name: str) -> str:
    return f"hello, {name}"
\`\`\`
`,
  },
  {
    slug: "test-draft-must-not-appear",
    title: "TEST FIXTURE: draft that must never be public",
    summary: "If you can see this in a public route, RSS or the sitemap, draft exclusion is broken.",
    publishedAt: "2026-01-04",
    tags: ["test-content"],
    isTestFixture: true,
    draft: true,
    body: "DRAFT-CANARY-DO-NOT-PUBLISH",
  },
];
