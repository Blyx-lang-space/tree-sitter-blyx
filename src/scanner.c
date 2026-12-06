#include "tree_sitter/parser.h"
#include <stdbool.h>
#include <stdint.h>
#include <stddef.h>

void *tree_sitter_blyx_external_scanner_create(void) { return NULL; }
void tree_sitter_blyx_external_scanner_destroy(void *p) { (void)p; }
unsigned tree_sitter_blyx_external_scanner_serialize(void *p, char *b) { (void)p; (void)b; return 0; }
void tree_sitter_blyx_external_scanner_deserialize(void *p, const char *b, unsigned n) { (void)p; (void)b; (void)n; }

bool tree_sitter_blyx_external_scanner_scan(void *p, TSLexer *l, const bool *valid) {
    (void)p;
    if (!valid[0]) return false;
    while (l->lookahead == ' ' || l->lookahead == '\t' || l->lookahead == '\r' || l->lookahead == '\n') l->advance(l,true);
    if (l->lookahead != '/') return false;
    l->advance(l,false);
    if (l->lookahead != '*') return false;
    l->advance(l,false);
    unsigned depth = 1;
    while (depth) {
        if (l->eof(l)) return false;
        int32_t ch = l->lookahead;
        l->advance(l,false);
        if (ch == '/' && l->lookahead == '*') { l->advance(l,false); depth++; }
        else if (ch == '*' && l->lookahead == '/') { l->advance(l,false); depth--; }
    }
    l->result_symbol = 0;
    l->mark_end(l);
    return true;
}
