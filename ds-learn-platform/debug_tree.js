const buildFileTree = (files) => {
    const root = {};

    Object.keys(files).forEach((path) => {
        // path is like "../../learning_material/1. Statistics.../1.1 .../topic.md"
        // We want to strip "../../learning_material/"
        const relativePath = path.replace('../../learning_material/', '');
        const parts = relativePath.split('/');

        let current = root;
        parts.forEach((part, index) => {
            if (!current[part]) {
                if (index === parts.length - 1) {
                    // It's a file
                    current[part] = {
                        type: 'file',
                        name: part,
                        path: path,
                        loader: files[path]
                    };
                } else {
                    // It's a folder
                    current[part] = {
                        type: 'folder',
                        name: part,
                        children: {}
                    };
                }
            }

            if (index < parts.length - 1) {
                // Validation to prevent crash
                if (!current[part].children) {
                    console.error(`Error: Expected folder at ${part} but found ${current[part].type}`);
                    return;
                }
                current = current[part].children;
            }
        });
    });

    return root;
};

// Mock data based on real structure
const mockFiles = {
    '../../learning_material/1. Statistics (Foundations)/1.1 Basics of Probability/Cumulative Distribution Function (CDF).md': () => { },
    '../../learning_material/1. Statistics (Foundations)/1.1 Basics of Probability/Probability Density Function (PDF).md': () => { },
    '../../learning_material/1. Statistics (Foundations)/1.2 Descriptive Statistics/Mean, median, mode.md': () => { },
};

try {
    const tree = buildFileTree(mockFiles);
    console.log("Tree built successfully:", JSON.stringify(tree, null, 2));
} catch (e) {
    console.error("Crash:", e);
}
