
const express = require("express");
const cors = require("cors");
const { spawn } = require("child_process");
const fs = require("fs");
const os = require("os");
const path = require("path");

const app = express();

app.use(cors({ origin: "http://localhost:5173" }));
app.use(express.json({ limit: "100kb" }));

const compilerPath = path.resolve(__dirname, "../ParseFlow.exe");

function runProcess(command, args, options = {}) {
    return new Promise((resolve) => {
        const child = spawn(command, args, {
            cwd: options.cwd,
            windowsHide: true,
            shell: false
        });

        let stdout = "";
        let stderr = "";
        let settled = false;
        let timedOut = false;

        const finish = (result) => {
            if (settled) return;
            settled = true;
            clearTimeout(timer);
            resolve(result);
        };

        const timer = setTimeout(() => {
            timedOut = true;
            child.kill();
        }, options.timeout || 10000);

        child.stdout.on("data", data => {
            stdout += data.toString();

            if (stdout.length + stderr.length > 1024 * 1024) {
                child.kill();
            }
        });

        child.stderr.on("data", data => {
            stderr += data.toString();

            if (stdout.length + stderr.length > 1024 * 1024) {
                child.kill();
            }
        });

        child.on("error", error => {
            finish({
                code: -1,
                stdout,
                stderr: error.message,
                timedOut
            });
        });

        child.on("close", code => {
            finish({
                code,
                stdout,
                stderr,
                timedOut
            });
        });

        if (options.input !== undefined) {
            child.stdin.end(options.input);
        } else {
            child.stdin.end();
        }
    });
}

app.post("/api/compile", async (req, res) => {
    const { code, language = "ParseFlow" } = req.body;

    if (typeof code !== "string" || !code.trim()) {
        return res.status(400).json({
            success: false,
            error: "Please provide source code."
        });
    }

    const supportedLanguages = ["C", "C++", "Java", "ParseFlow"];

    if (!supportedLanguages.includes(language)) {
        return res.status(400).json({
            success: false,
            error: "Unsupported programming language."
        });
    }

    const tempDir = fs.mkdtempSync(
        path.join(os.tmpdir(), "parseflow-")
    );

    try {
        // Existing Flex/Bison compiler
        if (language === "ParseFlow") {
            const result = await runProcess(
                compilerPath,
                [],
                {
                    cwd: path.dirname(compilerPath),
                    input: code,
                    timeout: 5000
                }
            );

            return res.json({
                success: result.code === 0 && !result.timedOut,
                output: result.stdout,
                errors: result.stderr,
                timedOut: result.timedOut
            });
        }

        let sourceFile;
        let executable;
        let compileCommand;
        let compileArgs;
        let runCommand;
        let runArgs;

        if (language === "C") {
            sourceFile = path.join(tempDir, "main.c");
            executable = path.join(tempDir, "program.exe");

            compileCommand = "gcc";
            compileArgs = [sourceFile, "-o", executable];

            runCommand = executable;
            runArgs = [];
        }

        if (language === "C++") {
            sourceFile = path.join(tempDir, "main.cpp");
            executable = path.join(tempDir, "program.exe");

            compileCommand = "g++";
            compileArgs = [sourceFile, "-o", executable];

            runCommand = executable;
            runArgs = [];
        }

        if (language === "Java") {
            sourceFile = path.join(tempDir, "Main.java");

            compileCommand = "javac";
            compileArgs = [sourceFile];

            runCommand = "java";
            runArgs = ["Main"];
        }

        fs.writeFileSync(sourceFile, code, "utf8");

        // Compilation
        const compilation = await runProcess(
            compileCommand,
            compileArgs,
            {
                cwd: tempDir,
                timeout: 15000
            }
        );

        if (compilation.code !== 0 || compilation.timedOut) {
            return res.json({
                success: false,
                output: compilation.stdout,
                errors: compilation.timedOut
                    ? "Compilation timed out."
                    : compilation.stderr,
                phase: "compilation"
            });
        }

        // Execution
        const execution = await runProcess(
            runCommand,
            runArgs,
            {
                cwd: tempDir,
                timeout: 3000
            }
        );

        return res.json({
            success: execution.code === 0 && !execution.timedOut,
            output: compilation.stdout + execution.stdout,
            errors: execution.timedOut
                ? "Execution timed out."
                : execution.stderr,
            phase: "execution"
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            error: error.message
        });

    } finally {
        fs.rmSync(tempDir, { recursive: true, force: true });
    }
});

app.listen(5000, "127.0.0.1", () => {
    console.log("ParseFlow backend running on http://localhost:5000");
});
