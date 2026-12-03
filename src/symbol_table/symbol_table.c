
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include "symbol_table.h"

static Scope *currentScope = NULL;
static Symbol *allSymbols = NULL;

void initSymbolTable(void)
{
    currentScope = malloc(sizeof(Scope));

    if (currentScope == NULL) {
        printf("Memory allocation failed!\n");
        exit(1);
    }

    currentScope->level = 0;
    currentScope->symbols = NULL;
    currentScope->parent = NULL;

    allSymbols = NULL;
}

void enterScope(void)
{
    if (currentScope == NULL)
        return;

    Scope *newScope = malloc(sizeof(Scope));

    if (newScope == NULL) {
        printf("Memory allocation failed!\n");
        exit(1);
    }

    newScope->level = currentScope->level + 1;
    newScope->symbols = NULL;
    newScope->parent = currentScope;

    currentScope = newScope;
}

void exitScope(void)
{
    if (currentScope == NULL || currentScope->parent == NULL)
        return;

    Scope *oldScope = currentScope;

    /*
       Do not free symbols here.
       They are preserved in allSymbols
       for the final Symbol Table report.
    */

    currentScope = oldScope->parent;
    free(oldScope);
}

int insertSymbol(const char *name, const char *type, int line)
{
    if (currentScope == NULL)
        return 0;

    /* Check duplicate declaration in current scope */
    Symbol *existing = currentScope->symbols;

    while (existing != NULL) {
        if (strcmp(existing->name, name) == 0)
            return 0;

        existing = existing->next;
    }

    Symbol *newSymbol = malloc(sizeof(Symbol));

    if (newSymbol == NULL) {
        printf("Memory allocation failed!\n");
        exit(1);
    }

    newSymbol->name = strdup(name);
    newSymbol->type = strdup(type);

    if (newSymbol->name == NULL || newSymbol->type == NULL) {
        free(newSymbol->name);
        free(newSymbol->type);
        free(newSymbol);

        printf("Memory allocation failed!\n");
        exit(1);
    }

    newSymbol->scope_level = currentScope->level;
    newSymbol->line_number = line;

    /* Link to the current scope */
    newSymbol->next = currentScope->symbols;
    currentScope->symbols = newSymbol;

    /* Link to the complete symbol history */
    newSymbol->all_next = allSymbols;
    allSymbols = newSymbol;

    return 1;
}

Symbol *lookupSymbol(const char *name)
{
    /*
       Search only active scopes.
       Symbols from exited scopes are not accessible.
    */

    Scope *scope = currentScope;

    while (scope != NULL) {
        Symbol *symbol = scope->symbols;

        while (symbol != NULL) {
            if (strcmp(symbol->name, name) == 0)
                return symbol;

            symbol = symbol->next;
        }

        scope = scope->parent;
    }

    return NULL;
}

void printSymbolTable(void)
{
    printf("\nSymbol Table\n");
    printf("------------------------------------------------\n");
    printf("%-15s %-10s %-10s %-10s\n",
           "Name", "Type", "Scope", "Line");
    printf("------------------------------------------------\n");

    /*
       Print every declared symbol,
       including symbols from exited scopes.
    */

    Symbol *symbol = allSymbols;

    while (symbol != NULL) {
        printf("%-15s %-10s %-10d %-10d\n",
               symbol->name,
               symbol->type,
               symbol->scope_level,
               symbol->line_number);

        symbol = symbol->all_next;
    }

    printf("------------------------------------------------\n");
}

void freeSymbolTable(void)
{
    /* Free all active scope structures */
    while (currentScope != NULL) {
        Scope *parent = currentScope->parent;
        free(currentScope);
        currentScope = parent;
    }

    /* Free every symbol exactly once */
    Symbol *symbol = allSymbols;

    while (symbol != NULL) {
        Symbol *next = symbol->all_next;

        free(symbol->name);
        free(symbol->type);
        free(symbol);

        symbol = next;
    }

    allSymbols = NULL;
}
