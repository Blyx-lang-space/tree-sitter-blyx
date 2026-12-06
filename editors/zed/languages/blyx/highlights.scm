[(line_comment) (block_comment)] @comment
(string) @string
(character) @string.special
(number) @number
(boolean) @constant.builtin
["fn" "pub" "use" "let" "mut" "return" "if" "else" "while" "loop" "for" "in" "match" "break" "continue" "struct" "enum" "actor" "trait" "impl" "type" "const" "mod" "async" "await" "spawn" "task"] @keyword
(type) @type
(function_item name: (identifier) @function)
(call function: (identifier) @function)
(macro name: (identifier) @function.macro)
(parameter name: (identifier) @variable.parameter)
(field name: (identifier) @property)
[(struct_item name: (identifier) @type) (enum_item name: (identifier) @type)]
(binary operator: _ @operator)
["(" ")" "{" "}" "[" "]"] @punctuation.bracket
