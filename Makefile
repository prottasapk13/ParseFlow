
CC = gcc
BISON ?= bison
FLEX ?= flex

CFLAGS = -Wall -Wextra -Isrc/parser -Isrc/ast

TARGET = ParseFlow.exe

SOURCES = src/parser/parser.tab.c \
          src/lexer/lex.yy.c \
          src/ast/ast.c \
          src/symbol_table/symbol_table.c \
          src/semantic/semantic.c \
          src/tac/tac.c

all: $(TARGET)

src/parser/parser.tab.c src/parser/parser.tab.h: src/parser/parser.y
	cd src/parser && $(BISON) -d -o parser.tab.c parser.y

src/lexer/lex.yy.c: src/lexer/lexer.l src/parser/parser.tab.h
	cd src/lexer && $(FLEX) lexer.l

$(TARGET): $(SOURCES)
	$(CC) $(CFLAGS) $(SOURCES) -o $(TARGET)

clean:
	-del /Q $(TARGET) *.o src\parser\parser.tab.c src\parser\parser.tab.h src\lexer\lex.yy.c 2>NUL

.PHONY: all clean
