/** Installs Prism.languages.blyx in the supplied Prism instance. */
module.exports = function registerBlyx(Prism) {
  // Hold offsets plus token text so comments nest at arbitrary depth while quoted
  // argument strings continue to belong to the language grammar.
  const grammar = {
    string: { pattern: /"(?:\\[\s\S]|[^"\\])*"|'(?:\\[\s\S]|[^'\\])'/, greedy: true },
    keyword: /\b(?:fn|let|pub|mut|const|use|mod|struct|enum|impl|trait|type|return|if|else|match|loop|while|for|in|break|continue|actor|async|await|spawn|task)\b/,
    builtin: /\b(?:i8|i16|i32|i64|i128|u8|u16|u32|u64|u128|f32|f64|bool|str|string|char|vector)\b/,
    boolean: /\b(?:true|false|null)\b/,
    number: /\b(?:0[xX][a-fA-F0-9_]+|0[bB][01_]+|0[oO][0-7_]+|\d[\d_]*(?:\.\d[\d_]*)?(?:[eE][+-]?[\d_]+)?)\b/,
    function: /\b[A-Za-z_]\w*!?(?=\s*\()/,
    operator: /::|=>|->|\.\.=?|<<=?|>>=?|&&|\|\||[+\-*/%=!<>&|^]=?/,
    punctuation: /[()[\]{},;:.]/
  };
  Prism.languages.blyx = grammar;
  Prism.hooks.add("before-tokenize", env => {
    if (env.language !== "blyx") return;
    const pieces = [];
    const text = env.code;
    let at = 0, start = 0;
    while (at < text.length) {
      const ch = text[at];
      if (ch === '"' || ch === "'") {
        for (at++; at < text.length;) {
          if (text[at] === "\\") at = Math.min(text.length, at + 2);
          else if (text[at++] === ch) break;
        }
        continue;
      }
      const line = text.startsWith("//", at);
      if (!line && !text.startsWith("/*", at)) { at++; continue; }
      if (at > start) pieces.push([false, text.slice(start, at)]);
      start = at; at += 2;
      if (line) {
        while (at < text.length && text[at] !== "\n") at++;
      } else {
        let depth = 1;
        while (at < text.length && depth) {
          if (text.startsWith("/*", at)) { depth++; at += 2; }
          else if (text.startsWith("*/", at)) { depth--; at += 2; }
          else at++;
        }
      }
      pieces.push([true, text.slice(start, at)]); start = at;
    }
    if (pieces.length) {
      pieces.push([false, text.slice(start)]);
      env.blyxSegments = pieces;
    }
  });
  Prism.hooks.add("after-tokenize", env => {
    if (env.blyxSegments) {
      env.tokens = env.blyxSegments.flatMap(([comment, value]) =>
        comment ? new Prism.Token("comment", value) : Prism.tokenize(value, grammar));
      delete env.blyxSegments;
    }
  });
  return grammar;
};
