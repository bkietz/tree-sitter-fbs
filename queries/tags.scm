(table (identifier) @name) @definition.class
(struct (identifier) @name) @definition.class
(enumeration (identifier) @name) @definition.class
(union (identifier) @name) @definition.class

(declared_type name: (identifier) @name) @reference.class

(
  (attribute_declaration (identifier) @name) @definition.class
  (#strip! @name "\"")
)
(attribute name: (identifier) @name) @reference.class
