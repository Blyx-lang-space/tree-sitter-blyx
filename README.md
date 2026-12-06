# Tree-sitter for Blyx

Parse Blyx source incrementally and highlight `.blyx` files in editors and technical documentation. The grammar includes control flow, nested block comments, typed functions, modules, arrays, calls and macros. The compiler remains the authority for name resolution, types and execution. [Blyx Programming Language](https://www.blyx-lang.space/) · [Compiler source](https://github.com/Rahulchaube1/blyxxxx)

## Parse a file

With Tree-sitter CLI 0.27.2 and a C toolchain installed, these commands build and exercise the parser from this checkout. The generated C parser and scanner are included for downstream editors.

```sh
tree-sitter generate
tree-sitter test
tree-sitter parse -p . program.blyx
tree-sitter query -p . queries/tags.scm program.blyx
```

Use `queries/highlights.scm` for tokens and `queries/tags.scm` for definitions and references. Neovim can load a locally compiled parser as `parser/blyx` with your platform’s shared-library extension. Put the highlights query in `queries/blyx/highlights.scm` on the runtime path, register the extension with `vim.filetype.add({ extension = { blyx = 'blyx' } })`, and call `vim.treesitter.start(0, 'blyx')` in a Blyx buffer. Helix accepts a custom language and grammar in `languages.toml`; name both `blyx`, set `scope = "source.blyx"`, set `file-types = ["blyx"]`, and use this repository as the grammar source. Pin a release commit, then run `hx --grammar fetch` and `hx --grammar build`.

## Highlight source on the web

The `highlighters` directory provides adapters for Highlight.js, Prism and Shiki. Load the relevant adapter when a renderer supports custom languages.

```js
const hljs = require("highlight.js/lib/core");
hljs.registerLanguage("blyx", require("./highlighters/highlightjs.cjs"));
const html = hljs.highlight("fn main() { println!(42); }", { language: "blyx" }).value;
```

For Prism, call `require("./highlighters/prism.cjs")(Prism)`, then use a `language-blyx` fence. For Shiki, load `highlighters/blyx.tmLanguage.json`, set its registration name to `blyx`, and pass it into `createHighlighter({ langs: [grammar], themes: ["github-dark"] })`. The TextMate grammar comes from the official Blyx compiler repository. Run the adapter tests using Node.js 22 or later.

```sh
npm ci
npm run test:highlighters
```

The corpus exercises a nested comment, a function with a typed argument, integer ranges, and vector expressions. The parser was also checked against the compiler's portable examples, conformance programs, and self-hosting source.
