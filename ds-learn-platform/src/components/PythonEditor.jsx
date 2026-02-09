import React, { useState } from 'react';
import Editor from '@monaco-editor/react';
import { Play, Terminal as TerminalIcon, ChevronDown, ChevronUp } from 'lucide-react';
import { runPython } from '../utils/pythonRunner';
import './PythonEditor.css';

export const PythonEditor = () => {
    const [code, setCode] = useState("# Write your Python code here\nprint('Hello, Data Science!')");
    const [output, setOutput] = useState("");
    const [isRunning, setIsRunning] = useState(false);
    const [isTerminalOpen, setIsTerminalOpen] = useState(true);

    const handleRun = async () => {
        setIsRunning(true);
        setOutput("Running...");
        if (!isTerminalOpen) setIsTerminalOpen(true);

        const result = await runPython(code);
        setOutput(result || "(No output)");
        setIsRunning(false);
    };

    return (
        <div className="python-editor-container">
            <div className="editor-toolbar">
                <span className="editor-title">Python Playground</span>
                <button
                    className="run-button icon-only"
                    onClick={handleRun}
                    disabled={isRunning}
                    title="Run Code"
                >
                    <Play size={18} fill="currentColor" />
                </button>
            </div>

            <div className="monaco-wrapper">
                <Editor
                    height="100%"
                    defaultLanguage="python"
                    theme="vs-dark"
                    value={code}
                    onChange={(value) => setCode(value)}
                    options={{
                        minimap: { enabled: false },
                        fontSize: 14,
                        scrollBeyondLastLine: false,
                    }}
                />
            </div>

            <div className={`terminal-pane ${isTerminalOpen ? 'open' : 'closed'}`}>
                <div
                    className="terminal-header"
                    onClick={() => setIsTerminalOpen(!isTerminalOpen)}
                >
                    <div className="flex items-center gap-2">
                        <TerminalIcon size={16} />
                        <span>Terminal</span>
                    </div>
                    {isTerminalOpen ? <ChevronDown size={16} /> : <ChevronUp size={16} />}
                </div>
                {isTerminalOpen && (
                    <pre className="terminal-output">
                        {output}
                    </pre>
                )}
            </div>
        </div>
    );
};
