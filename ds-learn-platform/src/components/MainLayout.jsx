import React, { useRef } from 'react';
import { Panel, Group as PanelGroup, Separator as PanelResizeHandle } from 'react-resizable-panels';
import { Sidebar } from './Sidebar';
import { MarkdownViewer } from './MarkdownViewer';
import { PythonEditor } from './PythonEditor';
import { PanelLeft, PanelBottom, LayoutTemplate } from 'lucide-react';
import './MainLayout.css';

export const MainLayout = ({ fileTree, selectedFileContent, onSelectFile }) => {
    const sidebarRef = useRef(null);
    const bottomRef = useRef(null);

    const toggleSidebar = () => {
        const sidebar = sidebarRef.current;
        if (sidebar) {
            if (sidebar.isCollapsed()) {
                sidebar.expand();
            } else {
                sidebar.collapse();
            }
        }
    };

    const toggleBottom = () => {
        const bottom = bottomRef.current;
        if (bottom) {
            if (bottom.isCollapsed()) {
                bottom.expand();
            } else {
                bottom.collapse();
            }
        }
    };

    return (
        <div className="main-layout">
            <div className="top-bar">
                <div className="app-branding">
                    <h1>DS Learn</h1>
                </div>
                <div className="view-toggles">
                    <button onClick={toggleSidebar} title="Toggle Sidebar">
                        <PanelLeft size={18} />
                    </button>
                    <button onClick={toggleBottom} title="Toggle Code View">
                        <PanelBottom size={18} />
                    </button>
                </div>
            </div>

            <div className="panels-container">
                {/* Horizontal Group for Sidebar | [Content | Editor] */}
                <PanelGroup orientation="horizontal">
                    {/* Sidebar Panel (Left) */}
                    <Panel
                        panelRef={sidebarRef}
                        defaultSize={20}
                        minSize={5}
                        collapsible={true}
                        onResize={(size) => console.log('Sidebar resize:', size)}
                    >
                        <Sidebar fileTree={fileTree} onSelectFile={onSelectFile} />
                    </Panel>

                    <PanelResizeHandle className="resize-handle-vertical" />

                    {/* Content Area Panel (Center + Right) */}
                    <Panel>
                        {/* Nested Group for Content | Editor */}
                        <PanelGroup orientation="horizontal">
                            {/* Markdown Viewer (Center) */}
                            <Panel defaultSize={50} minSize={30}>
                                <MarkdownViewer content={selectedFileContent} />
                            </Panel>

                            <PanelResizeHandle className="resize-handle-vertical" />

                            {/* Python Editor (Right) */}
                            <Panel
                                panelRef={bottomRef}
                                defaultSize={30}
                                minSize={20}
                                collapsible={true}
                            >
                                <PythonEditor />
                            </Panel>
                        </PanelGroup>
                    </Panel>
                </PanelGroup>
            </div>
        </div>
    );
};
