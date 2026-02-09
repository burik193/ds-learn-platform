export const buildFileTree = (files) => {
    const root = {};

    Object.keys(files).forEach((path) => {
        // Normalize path separators to forward slashes
        const normalizedPath = path.split('\\').join('/');
        // path is like "../../learning_material/1. Statistics.../1.1 .../topic.md"
        const prefix = '../../learning_material/';
        // Strip prefix if present, otherwise keep original (failsafe)
        const relativePath = normalizedPath.startsWith(prefix)
            ? normalizedPath.slice(prefix.length)
            : normalizedPath;

        // Filter out empty parts if any
        const parts = relativePath.split('/').filter(p => p);

        let current = root;

        // Use for loop to allow break/continue
        for (let index = 0; index < parts.length; index++) {
            const part = parts[index];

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
                // Safety check: if we expect a folder but found a file (from previous collision)
                if (!current[part].children) {
                    console.warn(`File system collision: ${part} is a file but treated as folder in path ${path}`);
                    break; // Stop processing this path
                }
                current = current[part].children;
            }
        }
    });

    return root;
};
