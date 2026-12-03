
# ParseFlow – Mini Programming Language Compiler

ParseFlow is a mini programming language compiler with a browser-based coding interface, developed as a Compiler Construction Lab project.

It is built using C, Flex, and Bison and demonstrates the fundamental phases of compiler construction. The project also includes a React-based web IDE and a Node.js backend that connects the frontend to the compiler.

## 1. Project Overview

ParseFlow demonstrates the major phases of a compiler:

- Lexical Analysis
- Syntax Analysis
- Abstract Syntax Tree (AST) Construction
- Symbol Table Management
- Semantic Analysis
- Three Address Code (TAC) Generation

The compiler detects lexical, syntax, and semantic errors and skips TAC generation when semantic errors are found.

The web IDE provides a browser-based coding interface with support for ParseFlow, C, C++, and Java editor modes.

## 2. Features

### Compiler Features

- Lexical Analysis using Flex
- Syntax Analysis using Bison
- Abstract Syntax Tree (AST) construction
- Symbol Table Management
- Nested Scope Management
- Variable Declaration and Assignment
- Semantic Error Detection
- Type Checking
- Three Address Code (TAC) Generation
- Conditional Statements (`if-else`)
- Loop Statements (`while`)
- Arithmetic and Logical Expressions
- Error Reporting with Line Numbers

### Web IDE Features

- Browser-based coding interface
- Monaco code editor
- ParseFlow language support
- C, C++, and Java editor modes
- Language selection
- Compilation output display
- Error reporting

## 3. Technologies Used

### Compiler

- C Programming Language
- Flex
- Bison
- GCC
- GNU Make

### Frontend

- React
- Vite
- Monaco Editor
- Lucide React

### Backend

- Node.js
- Express.js
- CORS

### Development Tools

- Git
- GitHub
- Windows PowerShell

## 4. Project Structure

```text
ParseFlow/
│
├── backend/
│   ├── package.json
│   ├── package-lock.json
│   └── server.js
│
├── docs/
│   ├── PROJECT_REPORT.md
│   └── TEST_RESULTS.md
│
├── examples/
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── index.css
│   │   └── main.jsx
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
│
├── src/
│   ├── ast/
│   ├── lexer/
│   ├── parser/
│   ├── semantic/
│   ├── symbol_table/
│   └── tac/
│
├── tests/
│   ├── additional/
│   ├── outputs/
│   ├── screenshots/
│   ├── arithmetic_error_test.txt
│   ├── lexical_error_test.txt
│   ├── logical_error_test.txt
│   ├── nested_scope_test.txt
│   ├── scope_test.txt
│   ├── semantic_test.txt
│   ├── syntax_error_test.txt
│   └── valid_sample_test.txt
│
├── Makefile
├── README.md
└── ParseFlow.exe
```

Generated parser and lexer files are created automatically during the build process and are excluded from version control.

Dependency folders and build output directories are also excluded from the repository.

## 5. Supported Language Features

### Data Types

- `int`
- `float`
- `bool`

### Statements

- Variable declaration
- Variable assignment
- Print statement
- If-else statement
- While loop
- Block statements

### Operators

- Arithmetic: `+`, `-`, `*`, `/`, `%`
- Relational: `<`, `>`, `<=`, `>=`
- Equality: `==`, `!=`
- Logical: `&&`, `||`, `!`

## 6. Requirements

Install and configure the following tools before building the project.

### Compiler Requirements

- GCC compiler
- GNU Make (`mingw32-make`)
- Flex
- Bison

GCC, GNU Make, and Flex must be available in the system PATH.

Bison must also be available in PATH. If Bison is installed in a custom location, its executable path can be provided when running Make.

### Web IDE Requirements

- Node.js
- npm

### Additional Language Requirements

To compile and execute programs in the web IDE:

- C: GCC
- C++: G++
- Java: JDK (including `javac` and `java`)

Make sure the required tools are available in PATH.

## 7. Build Instructions

Run all commands from the project root directory using Windows PowerShell.

### Build Using Makefile

If Bison and Flex are available in PATH:

```powershell
mingw32-make
```

If Bison is installed in a custom location:

```powershell
mingw32-make BISON="C:/path/to/bison.exe"
```

To force a complete rebuild:

```powershell
mingw32-make -B
```

To clean generated files and the executable:

```powershell
mingw32-make clean
```

The Makefile automatically:

1. Generates the parser using Bison.
2. Generates the lexer using Flex.
3. Compiles the compiler source files using GCC.
4. Creates `ParseFlow.exe`.

## 8. Run the Compiler

After a successful build, run:

```powershell
.\ParseFlow.exe
```

Enter a ParseFlow program through the terminal.

To finish input on Windows, press `Ctrl + Z`, then `Enter`.

### Example Program

```c
int a = 10;
int b = 20;
int c = a + b;

if (c > 20) {
    print(c);
} else {
    print(0);
}
```

## 9. Backend Setup

Make sure the compiler has been built and `ParseFlow.exe` exists in the project root.

Open a new terminal in the project root directory.

```powershell
cd backend
npm install
npm start
```

The backend server runs at:

```text
http://localhost:5000
```

### API Endpoint

The backend provides the following compilation endpoint:

```text
POST http://localhost:5000/api/compile
```

The request accepts source code and a programming language.

Supported languages:

- ParseFlow
- C
- C++
- Java

Example request body:

```json
{
  "code": "int a = 10; print(a);",
  "language": "ParseFlow"
}
```

The backend communicates with the compiler and returns compilation output and errors to the frontend.

## 10. Frontend Setup

Open another terminal in the project root directory.

```powershell
cd frontend
npm install
npm run dev
```

The Vite development server runs at:

```text
http://localhost:5173
```

Open this URL in your browser to access the ParseFlow web IDE.

Make sure the backend server is running before using the compilation feature.

### Production Build

To generate a production frontend build:

```powershell
npm run build
```

To run the production preview:

```powershell
npm run preview
```

## 11. Sample Three Address Code

For the example program:

```c
int a = 10;
int b = 20;
int c = a + b;

if (c > 20) {
    print(c);
} else {
    print(0);
}
```

The generated Three Address Code is:

```text
a = 10
b = 20
t1 = a + b
c = t1
t2 = c > 20
ifFalse t2 goto L1
print c
goto L2
L1:
print 0
L2:
```

## 12. Error Handling

ParseFlow detects different types of errors:

- Lexical errors
- Syntax errors
- Undeclared variables
- Variable redeclaration
- Type mismatches
- Invalid expressions
- Invalid conditions

When semantic errors are detected, TAC generation is skipped.

## 13. Testing

The project includes test programs and test-related resources in the `tests/` directory.

These cover different compiler features and error conditions, including:

- Arithmetic expressions
- Lexical errors
- Syntax errors
- Semantic errors
- Nested scopes
- Variable shadowing
- Logical expressions

Additional test cases and their results are documented in:

- `docs/TEST_RESULTS.md`

## 14. Security Note

The backend executes compiler processes and supports compiling and running user-submitted C, C++, and Java programs.

It does not implement OS-level sandboxing or full process isolation.

Therefore, the backend is intended for local development and demonstration only. Do not expose it to the public internet or deploy it as a public code execution service without implementing appropriate security isolation.

## 15. Project Objective

The objective of ParseFlow is to understand and implement the fundamental phases of compiler construction through a small programming language developed using C, Flex, and Bison.

The project also demonstrates how a compiler can be integrated with a modern web-based coding interface using React, Vite, and Node.js.
