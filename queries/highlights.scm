[(float) (integer) (boolean)] @number
[(comment) (block_comment)] @comment
(string) @string

(namespace      name: (identifier) @module)
(attribute      name: (identifier) @property)
(enumerator     name: (identifier) @constant)
(declared_type  name: (identifier) @type)

(builtin_type) @type.builtin

[
  "namespace"
  "include"
  "root_type"
  "attribute"
  "file_extension"
  "file_identifier"
  "table"
  "struct"
  "enum"
  "union"
  "service"
  "rpc_service"
] @keyword

[
  "("
  ")"
  "["
  "]"
  "{"
  "}"
] @punctuation.bracket

[
  ":"
  ";"
  ","
] @punctuation.delimiter
