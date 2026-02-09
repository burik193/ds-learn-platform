import React, { useState } from 'react';
import { Folder, File, ChevronRight, ChevronDown } from 'lucide-react';
import './Sidebar.css';

const FileTreeItem = ({ item, onSelect }) => {
    const [isOpen, setIsOpen] = useState(false);

    const handleClick = (e) => {
        e.stopPropagation();
        if (item.type === 'folder') {
            setIsOpen(!isOpen);
        } else {
            onSelect(item);
        }
    };

    return (
        <div className="file-tree-node">
            <div
                className={`file-tree-label ${item.type}`}
                onClick={handleClick}
            >
                <span className="icon">
                    {item.type === 'folder' ? (
                        isOpen ? <ChevronDown size={16} /> : <ChevronRight size={16} />
                    ) : <span className="spacer" />}
                </span>
                <span className="type-icon">
                    {item.type === 'folder' ? <Folder size={16} /> : <File size={16} />}
                </span>
                <span className="name">{item.name.replace('.md', '')}</span>
            </div>

            {item.type === 'folder' && isOpen && (
                <div className="file-tree-children">
                    {Object.values(item.children).map((child) => (
                        <FileTreeItem key={child.name} item={child} onSelect={onSelect} />
                    ))}
                </div>
            )}
        </div>
    );
};

export const Sidebar = ({ fileTree, onSelectFile }) => {
    return (
        <div className="sidebar">
            <div className="sidebar-header">
                <h2>Explorer</h2>
            </div>
            <div className="sidebar-content">
                {Object.values(fileTree).length === 0 ? (
                    <div className="empty-state">No files found</div>
                ) : (
                    Object.values(fileTree).map((item) => (
                        <FileTreeItem key={item.name} item={item} onSelect={onSelectFile} />
                    ))
                )}
            </div>
        </div>
    );
};
