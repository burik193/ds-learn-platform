import React, { useState, useEffect } from 'react';
import { MainLayout } from './components/MainLayout';
import { buildFileTree } from './utils/fileSystem';
import './App.css';

function App() {
  const [fileTree, setFileTree] = useState({});
  const [selectedFileContent, setSelectedFileContent] = useState(null);

  useEffect(() => {
    // Glob all markdown files from learning_material
    const modules = import.meta.glob('../../learning_material/**/*.md', { query: '?raw', import: 'default' });
    console.log("Loaded modules:", Object.keys(modules));
    const tree = buildFileTree(modules);
    console.log("Built tree:", tree);
    setFileTree(tree);
  }, []);

  const handleSelectFile = async (item) => {
    try {
      if (item.loader) {
        const content = await item.loader();
        setSelectedFileContent(content); // raw string because of { as: 'raw' }
      }
    } catch (error) {
      console.error("Error loading file:", error);
      setSelectedFileContent("# Error\nCould not load file content.");
    }
  };

  return (
    <div className="App">
      <MainLayout
        fileTree={fileTree}
        selectedFileContent={selectedFileContent}
        onSelectFile={handleSelectFile}
      />
    </div>
  );
}

export default App;
