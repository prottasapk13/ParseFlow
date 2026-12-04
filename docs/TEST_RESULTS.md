
# ParseFlow Test Results

## 1. Testing Environment

| Component | Technology |
|---|---|
| Programming Language | C |
| Compiler | GCC |
| Lexer Generator | Flex |
| Parser Generator | GNU Bison |
| Build Tool | GNU Make |
| Platform | Windows |
| Development Shell | PowerShell |

## 2. Test Cases and Observed Results

The ParseFlow compiler was tested using valid and invalid programs to verify lexical analysis, syntax analysis, semantic checking, scope management, and intermediate code generation.

| Test Output File | Purpose | Observed Result |
|---|---|---|
| lexical_error_test_output.txt | Invalid token detection | Lexical error detected; semantic analysis and TAC generation skipped |
| syntax_error_test_output.txt | Syntax error handling | Syntax error recovered; semantic analysis and TAC generation skipped |
| semantic_test_output.txt | Multiple semantic errors | Five semantic errors reported |
| arithmetic_error_test_output.txt | Invalid arithmetic operands | Arithmetic semantic error reported |
| logical_error_test_output.txt | Invalid logical operands | Logical semantic error reported |
| scope_test_output.txt | Accessing an out-of-scope variable | Undeclared variable reported |
| scope_violation_test_output.txt | Accessing a variable outside its block | Undeclared variable reported |
| nested_scope_test_output.txt | Nested scope handling | No semantic errors; scoped TAC generated |
| shadow_test_output.txt | Variable shadowing | No semantic errors; inner and outer variables handled separately |
| valid_sample_test_output.txt | Complete sample program | No semantic errors; TAC generated successfully |

## 3. Additional Validation

The following features were also tested:

- Boolean equality operations
- While-loop TAC generation
- If-else TAC generation
- Print statement TAC generation
- Makefile-based compiler rebuild

The valid sample program also demonstrated arithmetic operations, loop handling, conditional branching, and three-address code generation.

## 4. Test Output Directory

The actual compiler outputs are stored in:

`tests/outputs/`

These output files provide evidence of lexical errors, syntax errors, semantic errors, symbol table information, and three-address code generation.

## 5. Conclusion

The testing process verified the major components of the ParseFlow compiler.

The compiler successfully detects lexical, syntax, and semantic errors. It also supports nested scopes, variable shadowing, and three-address code generation for valid programs.

The test results demonstrate that ParseFlow performs the expected compiler operations and prevents TAC generation when compilation errors are detected.
