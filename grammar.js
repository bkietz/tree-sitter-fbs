/**
 * @file flatbuffer schema grammar for tree-sitter
 * @author Benjamin Kietzman <bengilgit@gmail.com>
 * @license MIT
 */

/// <reference types="tree-sitter-cli/dsl" />
// @ts-check

module.exports = grammar({
  name: "fbs",
  word: $ => $.identifier,
  extras: $ => [/\s/, $.comment, $.block_comment],
  supertypes: $ => [$._declaration, $._type],

  rules: {
    schema: $ => seq(
      repeat($.include),
      repeat($._declaration),
    ),

    include: $ => seq('include', $.string, ';'),

    _declaration: $ => choice(
      $.namespace,
      $.table,
      $.struct,
      $.enumeration,
      $.root,
      $.union,
      $.attribute_declaration,
      $.service,
      $.file_extension,
      $.file_identifier,
    ),

    namespace: $ => seq('namespace', $._qualified_name, ';'),
    root: $ => seq('root_type', $.identifier, ';'),
    attribute_declaration: $ => seq('attribute', choice($.identifier, $.string), ';'),
    file_extension: $ => seq('file_extension', $.string, ';'),
    file_identifier: $ => seq('file_identifier', $.string, ';'),

    table: $ => seq(
      "table",
      $.identifier,
      optional($._metadata),
      '{',
      repeat($.field),
      '}',
    ),
    struct: $ => seq(
      "struct",
      $.identifier,
      optional($._metadata),
      '{',
      repeat($.field),
      '}',
    ),
    field: $ => seq(
      field("name", $.identifier),
      ':',
      $._type,
      optional(seq("=", choice($.boolean, $.integer, $.float, $.identifier))),
      optional($._metadata),
      ';',
    ),

    enumeration: $ => seq(
      "enum",
      $.identifier,
      ':',
      field("integer_type", $._integer_type),
      optional($._metadata),
      '{',
      comma_separated($.enumerator),
      '}',
    ),
    enumerator: $ => seq(
      field("name", $.identifier),
      optional(seq('=', choice($.integer, $.identifier))),
      optional($._metadata),
    ),

    union: $ => seq(
      "union",
      $.identifier,
      optional($._metadata),
      '{',
      comma_separated($.union_member),
      '}',
    ),
    union_member: $ => seq(
      optional(seq($.identifier, ":")),
      field("type", $.declared_type),
      optional($._metadata),
    ),

    service: $ => seq(
      choice('service', 'rpc_service'),
      $.identifier,
      optional($._metadata),
      '{',
      repeat($.method),
      '}',
    ),
    method: $ => seq(
      $.identifier,
      '(',
      field("argument", $.declared_type),
      '):',
      field("return", $.declared_type),
      optional($._metadata),
      ';',
    ),

    _metadata: $ => seq('(', comma_separated($.attribute), ')'),
    attribute: $ => seq(
      field("name", $.identifier),
      optional(seq(
        ":", choice($.boolean, $.integer, $.float, $.string)
      )),
    ),

    _type: $ => choice(
      $.builtin_type,
      $.declared_type,
      $.array_type,
      $.vector_type,
    ),

    builtin_type: $ => choice(
      'bool',
      $._integer_type,
      'float',
      'double',
      'float32',
      'float64',
      'string',
    ),

    _integer_type: _ => choice(
      'byte',
      'ubyte',
      'short',
      'ushort',
      'int',
      'uint',
      'long',
      'ulong',
      'int8',
      'uint8',
      'int16',
      'uint16',
      'int32',
      'uint32',
      'int64',
      'uint64',
    ),

    declared_type: $ => $._qualified_name,

    array_type: $ => seq('[', $._type, ":", $.integer, ']'),

    vector_type: $ => seq('[', $._type, ']'),

    identifier: _ => /[a-zA-Z_][a-zA-Z0-9_]*/,
    _qualified_name: $ => seq(
      repeat(seq($.identifier, ".")),
      field("name", $.identifier),
    ),

    boolean: _ => choice('true', 'false'),
    integer: _ => /[+-]?([0-9]+|0[xX][0-9a-fA-F]+)/,
    float: _ => choice(
      /[-+]?[0-9]*[.][0-9]*([eE][-+]?[0-9]+)?/,
      // NO hex floats
      /[-+]?(nan|inf|infinity)/,
    ),
    string: _ => choice(
      /".*"/,
      /'.*'/,
    ),

    comment: _ => /[/]{2,}.*/,
    block_comment: _ => /[/][*][\s\S]*[*][/]/,
  },
});

function comma_separated(rule) {
  return seq(
    repeat(seq(rule, ',')),
    optional(rule)
  );
}
