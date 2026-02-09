export const runPython = async (code) => {
    if (!window.pyodide) {
        try {
            if (!window.loadPyodide) {
                await new Promise((resolve, reject) => {
                    if (document.querySelector('script[src*="pyodide.js"]')) {
                        // Script already exists but not loaded? Wait a bit or assume loading
                        // For simplicity, just resolve if it exists to avoid duplicate
                        resolve();
                        return;
                    }
                    const script = document.createElement('script');
                    script.src = 'https://cdn.jsdelivr.net/pyodide/v0.26.2/full/pyodide.js';
                    script.onload = resolve;
                    script.onerror = reject;
                    document.head.appendChild(script);
                });
            }
            if (!window.pyodide && window.loadPyodide) {
                window.pyodide = await window.loadPyodide();
            }
        } catch (e) {
            return "Failed to load Pyodide: " + e.message;
        }
    }

    let outputList = [];
    try {
        window.pyodide.setStdout({ batched: (msg) => outputList.push(msg) });
        window.pyodide.setStderr({ batched: (msg) => outputList.push("Error: " + msg) });

        await window.pyodide.runPythonAsync(code);
        return outputList.join('\n');
    } catch (err) {
        return outputList.join('\n') + "\nTraceback:\n" + err.toString();
    }
};
