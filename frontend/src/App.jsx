
import { useState } from "react";
import Editor from "@monaco-editor/react";
import {
  Play,
  Code2,
  Terminal,
  Loader2,
  ChevronDown,
} from "lucide-react";
import "./App.css";

const languages = {
  C: {
    monaco: "c",
    extension: "c",
    starter: `#include <stdio.h>

int main() {
    printf("Hello from C!");
    return 0;
}`,
  },
  "C++": {
    monaco: "cpp",
    extension: "cpp",
    starter: `#include <iostream>
using namespace std;

int main() {
    cout << "Hello from C++!";
    return 0;
}`,
  },
  Java: {
    monaco: "java",
    extension: "java",
    starter: `public class Main {
    public static void main(String[] args) {
        System.out.println("Hello from Java!");
    }
}`,
  },
  ParseFlow: {
    monaco: "cpp",
    extension: "pf",
    starter: `int a = 10;
int b = 20;

print(a + b);`,
  },
};

function App() {
  const [language, setLanguage] = useState("ParseFlow");
  const [code, setCode] = useState(languages.ParseFlow.starter);
  const [output, setOutput] = useState(
    "Select a language and run your code."
  );
  const [errors, setErrors] = useState("");
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState("output");

  const changeLanguage = (newLanguage) => {
    setLanguage(newLanguage);
    setCode(languages[newLanguage].starter);
    setOutput("Ready to compile " + newLanguage + " code.");
    setErrors("");
  };

  const compileCode = async () => {
    setLoading(true);
    setOutput("Compiling " + language + " code...");
    setErrors("");
    setActiveTab("output");

    try {
      const response = await fetch(
        "http://localhost:5000/api/compile",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            code,
            language,
          }),
        }
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || "Compilation failed");
      }

      setOutput(result.output || "No output produced.");
      setErrors(result.errors || "");

      if (result.errors) {
        setActiveTab("errors");
      }
    } catch (error) {
      setErrors(error.message);
      setActiveTab("errors");
      setOutput("");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app">
      <header className="topbar">
        <div className="brand">
          <Code2 size={25} />
          <span>ParseFlow</span>
          <span className="brand-subtitle">Multi-Language IDE</span>
        </div>

        <div className="header-right">
          <span className="status">
            <span className="status-dot"></span>
            Local Compiler
          </span>
        </div>
      </header>

      <main className="workspace">
        <section className="editor-section">
          <div className="section-header">
            <div className="file-info">
              <Code2 size={17} />
              <span>main.{languages[language].extension}</span>
            </div>

            <div className="editor-actions">
              <div className="language-selector">
                <select
                  value={language}
                  onChange={(e) => changeLanguage(e.target.value)}
                >
                  {Object.keys(languages).map((name) => (
                    <option key={name} value={name}>
                      {name}
                    </option>
                  ))}
                </select>
                <ChevronDown size={14} />
              </div>

              <button
                className="run-button"
                onClick={compileCode}
                disabled={loading}
              >
                {loading ? (
                  <Loader2 size={16} className="spin" />
                ) : (
                  <Play size={16} />
                )}
                {loading ? "Running..." : "Run"}
              </button>
            </div>
          </div>

          <div className="editor-container">
            <Editor
              height="100%"
              language={languages[language].monaco}
              theme="vs-dark"
              value={code}
              onChange={(value) => setCode(value || "")}
              options={{
                minimap: { enabled: false },
                fontSize: 15,
                padding: { top: 20 },
                scrollBeyondLastLine: false,
                automaticLayout: true,
                tabSize: 4,
              }}
            />
          </div>
        </section>

        <section className="output-section">
          <div className="section-header">
            <div className="output-title">
              <Terminal size={18} />
              <span>Console</span>
            </div>

            <div className="output-tabs">
              <button
                className={activeTab === "output" ? "tab active" : "tab"}
                onClick={() => setActiveTab("output")}
              >
                Output
              </button>

              <button
                className={activeTab === "errors" ? "tab active" : "tab"}
                onClick={() => setActiveTab("errors")}
              >
                Errors {errors ? "•" : ""}
              </button>
            </div>
          </div>

          <pre className="output-content">
            {activeTab === "output"
              ? output
              : errors || "No errors found."}
          </pre>

          <div className="console-footer">
            Language: {language}
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;
