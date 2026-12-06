/** Register with hljs.registerLanguage("blyx", require("./highlightjs.cjs")). */
module.exports = function blyx(hljs) {
  const blockComment = hljs.COMMENT(/\/\*/, /\*\//, { contains: ["self"] });
  return {
    name: "Blyx",
    keywords: {
      keyword: "fn let pub mut const use mod struct enum impl trait type return if else match loop while for in break continue actor async await spawn task",
      literal: "true false null",
      type: "i8 i16 i32 i64 i128 u8 u16 u32 u64 u128 f32 f64 bool str string char vector"
    },
    contains: [
      hljs.C_LINE_COMMENT_MODE, blockComment, hljs.QUOTE_STRING_MODE, hljs.APOS_STRING_MODE,
      { scope: "number", match: /\b(?:0[xX][a-fA-F0-9_]+|0[bB][01_]+|0[oO][0-7_]+|\d[\d_]*(?:\.\d[\d_]*)?(?:[eE][+-]?[\d_]+)?)\b/ },
      { match: [/\bfn/, /\s+/, /[A-Za-z_]\w*/], scope: { 1: "keyword", 3: "title.function" } },
      { scope: "built_in", match: /\b[A-Za-z_]\w*!(?=\s*\()/ }
    ]
  };
};
