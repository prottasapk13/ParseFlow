
# ParseFlow — Mini Programming Language Compiler
## Compiler Construction Lab Project Report

---

## Project Information

- **Project Name:** ParseFlow
- **Course:** Compiler Construction Lab
- **Implementation Language:** C
- **Lexer Generator:** Flex
- **Parser Generator:** GNU Bison
- **Compiler:** GCC
- **Build Tool:** GNU Make
- **Frontend:** React and Vite
- **Code Editor:** Monaco Editor
- **Backend:** Node.js and Express.js
- **Development Environment:** Windows PowerShell with MinGW GCC, GNU Make, Flex, and GNU Bison
- **Student Name:** Prottasa Chanda
- **Student ID:** 232-115-084
- **Institution:** Metropolitan University, Sylhet
- **Submission Date:** 08 December 2026

---

## 1. Introduction

ParseFlow is a mini programming language compiler developed as a Compiler Construction Lab project.

The project demonstrates the major phases of compiler construction, including lexical analysis, syntax analysis, Abstract Syntax Tree (AST) construction, symbol table management, semantic analysis, and intermediate code generation.

The compiler is implemented in C. Flex is used to generate the lexical analyzer, while GNU Bison is used to generate the parser.

ParseFlow accepts a small C-like programming language that supports variable declarations, assignments, arithmetic and logical expressions, conditional statements, loops, and print statements.

In addition to the command-line compiler, the project includes a browser-based coding interface developed using React and Vite. A Node.js and Express.js backend connects the frontend to the compiler and provides compilation functionality.

---

## 2. Objectives

The main objectives of ParseFlow are:

- Implement lexical analysis using Flex.
- Implement syntax analysis using GNU Bison.
- Construct and display an Abstract Syntax Tree.
- Maintain a symbol table with nested scope support.
- Perform semantic analysis and type checking.
- Detect lexical, syntax, and semantic errors.
- Generate Three Address Code (TAC).
- Implement conditional statements and loops.
- Develop a browser-based coding interface.
- Integrate the compiler with a backend API.
- Test the compiler using valid and invalid programs.

---

## 3. Language Specification

### 3.1 Data Types

ParseFlow supports the following data types:

| Data Type | Description |
|---|---|
| `int` | Integer values |
| `float` | Decimal floating-point values |
| `bool` | Boolean values (`true` and `false`) |

### 3.2 Supported Statements

- Variable declarations.
- Variable assignments.
- Print statements.
- If statements.
- If-else statements.
- While loops.
- Nested block statements.

### 3.3 Operators

| Category | Operators |
|---|---|
| Arithmetic | `+`, `-`, `*`, `/`, `%` |
| Relational | `<`, `>`, `<=`, `>=` |
| Equality | `==`, `!=` |
| Logical | `&&`, `||`, `!` |
| Assignment | `=` |

### 3.4 Comments

The lexer supports:

- Single-line comments beginning with `//`.
- Block comments enclosed by `/*` and `*/`.

Comments are recognized and ignored during lexical analysis.

### 3.5 Identifiers and Literals

Identifiers begin with a letter or underscore and may contain letters, digits, and underscores.

The lexer recognizes:

- Integer literals.
- Floating-point literals.
- Boolean literals.
- Identifiers.
- Reserved keywords.
- Operators and delimiters.

---

## 4. Context-Free Grammar

The following grammar represents the main statement structure supported by ParseFlow.

Expression precedence and associativity are handled through Bison declarations.

```text
program
    -> optional_statements

optional_statements
    -> statements
    | epsilon

statements
    -> statement
    | statements statement

statement
    -> declaration ;
    | assignment ;
    | print_statement ;
    | if_statement
    | while_statement
    | block

declaration
    -> type IDENTIFIER
    | type IDENTIFIER = expression

type
    -> int
    | float
    | bool

assignment
    -> IDENTIFIER = expression

print_statement
    -> print ( expression )
    | print IDENTIFIER

if_statement
    -> if ( expression ) statement
    | if ( expression ) statement else statement

while_statement
    -> while ( expression ) statement

block
    -> { optional_statements }
```

Expressions support:

- Integer, floating-point, and Boolean literals.
- Identifiers.
- Parenthesized expressions.
- Unary expressions.
- Arithmetic expressions.
- Relational expressions.
- Equality expressions.
- Logical expressions.

The parser uses precedence and associativity declarations to resolve expression evaluation order and the dangling-else ambiguity.

---

## 5. Compiler Architecture

ParseFlow consists of six major compiler modules:

1. Lexical Analyzer (Flex)
2. Syntax Analyzer (Bison)
3. Abstract Syntax Tree (AST)
4. Symbol Table
5. Semantic Analyzer
6. Three Address Code Generator

### 5.1 Processing Flow

```text
              Source Code
                   |
                   v
          Lexical Analyzer
                (Flex)
                   |
                   v
          Syntax Analyzer
               (Bison)
                   |
                   v
        Abstract Syntax Tree
                 (AST)
                   |
                   v
             Symbol Table
                   |
                   v
           Semantic Analysis
                   |
                   v
          Three Address Code
              Generation
                   |
                   v
             Generated TAC
```

Lexical and syntax errors prevent the compiler from proceeding to the later phases.

Semantic analysis checks the AST and symbol table. If semantic errors are detected, TAC generation is skipped.

### 5.2 Project Modules

| Module | Responsibility |
|---|---|
| `src/lexer/` | Token recognition |
| `src/parser/` | Grammar and syntax analysis |
| `src/ast/` | AST node creation and representation |
| `src/symbol_table/` | Variable and scope management |
| `src/semantic/` | Semantic validation and type checking |
| `src/tac/` | Intermediate code generation |

---

## 6. Lexical Analyzer

The lexical analyzer is implemented using Flex.

It reads the source program and converts character sequences into tokens for the parser.

It recognizes:

- Keywords such as `int`, `float`, `bool`, `if`, `else`, `while`, and `print`.
- Identifiers.
- Integer and floating-point literals.
- Boolean literals.
- Arithmetic operators.
- Relational and equality operators.
- Logical operators.
- Assignment operators.
- Parentheses, braces, and delimiters.
- Single-line and block comments.

The lexer also tracks source line numbers to support error reporting.

Invalid characters are reported as lexical errors.

---

## 7. Syntax Analyzer

The syntax analyzer is implemented using GNU Bison.

It checks whether the token sequence follows the grammar rules of the ParseFlow language.

The parser supports:

- Variable declarations.
- Variable assignments.
- Print statements.
- If statements.
- If-else statements.
- While loops.
- Nested blocks.
- Arithmetic expressions.
- Relational expressions.
- Equality expressions.
- Logical expressions.

Operator precedence and associativity are defined using Bison declarations.

Basic syntax error recovery is implemented at statement boundaries.

The parser constructs the Abstract Syntax Tree when the input is successfully parsed.

---

## 8. Abstract Syntax Tree

The Abstract Syntax Tree represents the meaningful structure of the source program.

ParseFlow uses AST nodes for:

- Program.
- Declaration.
- Assignment.
- Print statement.
- If statement.
- While loop.
- Block.
- Binary expression.
- Unary expression.
- Identifier.
- Integer literal.
- Floating-point literal.
- Boolean literal.

The AST removes unnecessary grammatical details and provides a structured representation of the program.

It is displayed after successful parsing and is used by semantic analysis and TAC generation.

---

## 9. Symbol Table

The symbol table stores information about declared variables.

Each symbol contains information such as:

| Field | Description |
|---|---|
| Name | Variable identifier |
| Type | Variable data type |
| Scope Level | Scope in which the variable is declared |
| Line Number | Source line of declaration |

### 9.1 Scope Management

ParseFlow supports nested scopes using a scope hierarchy.

The symbol table provides:

- Variable insertion.
- Variable lookup.
- Scope entry.
- Scope exit.
- Redeclaration checking.
- Variable shadowing.

Variables declared inside an inner block belong to that block's scope.

An inner scope can contain a variable with the same name as an outer-scope variable. The inner declaration shadows the outer declaration within that scope.

The symbol table also retains declaration information for final symbol table reporting after nested scope processing.

---

## 10. Semantic Analysis

The semantic analyzer checks whether the parsed program follows the semantic rules of the language.

It uses the AST and symbol table to validate variable declarations, assignments, expressions, and conditions.

### 10.1 Implemented Semantic Checks

- Use of undeclared variables.
- Variable redeclaration in the same scope.
- Scope violations.
- Type mismatches.
- Invalid assignments.
- Invalid arithmetic expressions.
- Invalid logical expressions.
- Invalid modulo operations.
- Invalid relational operations.
- Invalid equality operations.
- Invalid unary operations.
- Invalid conditional expressions.

### 10.2 Type Checking Rules

The compiler supports numeric operations involving compatible numeric types.

Important type-checking rules include:

- Integer values can be assigned to floating-point variables.
- Floating-point values cannot be assigned to integer variables without an explicit conversion mechanism.
- Arithmetic operations require numeric operands.
- Modulo operations require integer operands.
- Logical operations require Boolean operands.
- If and while conditions must evaluate to Boolean values.
- Relational operations require numeric operands.
- Equality operations require compatible operand types.

Semantic errors are reported with source line numbers.

If semantic errors are detected, TAC generation is skipped.

---

## 11. Three Address Code Generation

Three Address Code is an intermediate representation generated by the compiler.

ParseFlow uses TAC to represent expressions and control-flow operations in a simplified form.

### 11.1 Supported TAC Operations

- Arithmetic operations.
- Relational operations.
- Logical expressions.
- Temporary variable generation.
- Variable assignments.
- Print statements.
- Conditional jumps.
- Unconditional jumps.
- Labels.
- If-else control flow.
- While loop control flow.

### 11.2 Example Source Program

```c
int a = 10;
int b = 20;
int c = a + b;

print(c);
```

### 11.3 Generated Three Address Code

```text
a = 10
b = 20
t1 = a + b
c = t1
print c
```

Temporary variables such as `t1` are used to store intermediate expression results.

Labels and conditional jumps are used to represent control-flow statements.

TAC is generated only when lexical, syntax, and semantic analysis complete without errors.

---

## 12. Web-Based IDE

In addition to the command-line compiler, ParseFlow includes a browser-based coding interface.

The frontend is developed using React and Vite, with Monaco Editor providing the code editing interface.

### 12.1 Frontend Technologies

- React.
- Vite.
- Monaco Editor.
- Lucide React.
- JavaScript and CSS.

### 12.2 Web IDE Features

- Browser-based code editor.
- Monaco Editor integration.
- ParseFlow language mode.
- C language mode.
- C++ language mode.
- Java language mode.
- Language selection.
- Compilation output display.
- Error reporting.

The frontend communicates with the backend through HTTP requests.

The development frontend runs at:

```text
http://localhost:5173
```

---

## 13. Backend and API Integration

The backend is developed using Node.js and Express.js.

It connects the frontend to the compiler and handles compilation requests.

### 13.1 Backend Responsibilities

- Receive source code from the frontend.
- Receive the selected programming language.
- Execute the appropriate compiler process.
- Capture compilation output and errors.
- Return the result to the frontend.

The backend supports the following language modes:

- ParseFlow.
- C.
- C++.
- Java.

### 13.2 API Endpoint

The backend provides the following endpoint:

```text
POST http://localhost:5000/api/compile
```

The API accepts source code and a selected language.

Example request body:

```json
{
  "code": "int a = 10; print(a);",
  "language": "ParseFlow"
}
```

The backend processes the request and returns the compilation result.

### 13.3 Application Architecture

```text
             User
              |
              v
       React Web IDE
              |
              v
        HTTP Request
              |
              v
      Node.js / Express
              |
              v
       Compiler Process
              |
              v
     Compilation Output
              |
              v
       Backend Response
              |
              v
        React Web IDE
```

The frontend and backend run separately during development.

- Frontend: `http://localhost:5173`
- Backend: `http://localhost:5000`

---

## 14. Challenges and Solutions

### 14.1 Lexer and Parser Integration

**Challenge:** Connecting Flex-generated tokens with the Bison parser.

**Solution:** The lexer uses the generated Bison parser header to share token definitions and communicate with the parser.

### 14.2 Operator Precedence

**Challenge:** Parsing expressions with multiple operators and different precedence levels.

**Solution:** Bison precedence and associativity declarations are used to establish the correct parsing order.

### 14.3 Nested Scope Management

**Challenge:** Managing variables declared in nested blocks and handling variable shadowing.

**Solution:** A hierarchical scope structure and symbol lookup mechanism are implemented.

### 14.4 Semantic Validation

**Challenge:** Detecting invalid variable usage, type mismatches, and invalid expressions.

**Solution:** The semantic analyzer traverses the AST and uses symbol table information to validate program statements and expressions.

### 14.5 Intermediate Code Generation

**Challenge:** Representing conditional statements, loops, and nested expressions in intermediate code.

**Solution:** Temporary variables, labels, and conditional or unconditional jumps are used to generate TAC.

### 14.6 Frontend and Backend Integration

**Challenge:** Connecting a browser-based editor to the compiler.

**Solution:** A Node.js and Express.js backend provides an API endpoint that receives source code and returns compilation output.

---

## 15. Testing and Results

ParseFlow was tested using valid and invalid source programs.

The tests cover the major compiler phases and different semantic conditions.

### 15.1 Test Categories

| Test Category | Purpose |
|---|---|
| Valid program | Verify successful compilation |
| Arithmetic expressions | Verify arithmetic operations |
| Lexical errors | Verify invalid character detection |
| Syntax errors | Verify parser error reporting |
| Undeclared variables | Verify symbol lookup |
| Redeclaration | Verify same-scope declaration rules |
| Type checking | Verify compatible and incompatible types |
| Logical expressions | Verify Boolean operations |
| Relational expressions | Verify relational type checking |
| Modulo operations | Verify integer-only modulo rules |
| Nested scopes | Verify scope management |
| Variable shadowing | Verify inner-scope declarations |
| TAC generation | Verify intermediate code generation |
| Control flow | Verify if-else and while TAC generation |

### 15.2 Observed Results

The tested compiler scenarios demonstrated:

- Successful parsing of valid programs.
- AST construction for valid source programs.
- Symbol table entries with scope and line information.
- Detection of undeclared variables and redeclarations.
- Detection of invalid type combinations.
- Validation of logical and relational expressions.
- Detection of invalid conditional expressions.
- TAC generation for valid programs.
- Skipping TAC generation when semantic errors are detected.

### 15.3 Test Resources

Test programs and supporting resources are stored in the `tests/` directory.

The project also includes:

- `tests/additional/`
- `tests/outputs/`
- `tests/screenshots/`
- `docs/TEST_RESULTS.md`

Detailed test cases and their results are documented in `docs/TEST_RESULTS.md`.

---

## 16. Security Considerations

The backend executes compiler processes and supports compiling and running user-submitted C, C++, and Java programs.

The current backend does not implement OS-level sandboxing or full process isolation.

Therefore, it is intended for local development, testing, and demonstration.

It should not be exposed to the public internet or deployed as a public code execution service without appropriate security isolation and additional execution controls.

---

## 17. Conclusion

ParseFlow demonstrates the essential phases of compiler construction through a small C-like programming language.

The project integrates Flex and GNU Bison with AST construction, symbol table management, semantic analysis, and Three Address Code generation.

It also demonstrates how a compiler can be integrated with a modern browser-based coding interface using React, Vite, Monaco Editor, and a Node.js backend.

Through this project, practical experience was gained in compiler design, lexical and syntax analysis, grammar specification, semantic validation, scope management, intermediate code generation, and frontend-backend integration.

---

## 18. References

1. Flex Manual: https://westes.github.io/flex/manual/
2. GNU Bison Manual: https://www.gnu.org/software/bison/manual/
3. GCC Documentation: https://gcc.gnu.org/onlinedocs/
4. React Documentation: https://react.dev/
5. Vite Documentation: https://vite.dev/guide/
6. Monaco Editor: https://microsoft.github.io/monaco-editor/
7. Node.js Documentation: https://nodejs.org/docs/
8. Express.js Documentation: https://expressjs.com/
9. Compiler Construction Lab Project Manual.
