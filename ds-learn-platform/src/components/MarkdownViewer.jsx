import React from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
import rehypeRaw from 'rehype-raw';
import Plot from 'react-plotly.js';
import 'katex/dist/katex.min.css';
import './MarkdownViewer.css';

export const MarkdownViewer = ({ content }) => {
    if (!content) {
        return (
            <div className="markdown-viewer empty">
                <p>Select a topic from the sidebar to start learning.</p>
            </div>
        );
    }

    return (
        <div className="markdown-viewer">
            <div className="markdown-content">
                <ReactMarkdown
                    remarkPlugins={[remarkGfm, remarkMath]}
                    rehypePlugins={[rehypeKatex, rehypeRaw]}
                    components={{
                        code({ node, inline, className, children, ...props }) {
                            const match = /language-(\w+)/.exec(className || '');
                            if (!inline && match && match[1] === 'plotly') {
                                try {
                                    const plotData = JSON.parse(String(children).replace(/\n$/, ''));
                                    return (
                                        <div className="plotly-container">
                                            <Plot
                                                data={plotData.data}
                                                layout={{
                                                    ...plotData.layout,
                                                    autosize: true,
                                                    margin: { t: 40, r: 40, b: 40, l: 40 },
                                                    paper_bgcolor: 'transparent',
                                                    plot_bgcolor: 'transparent',
                                                    font: { color: '#e2e8f0' }
                                                }}
                                                useResizeHandler={true}
                                                style={{ width: "100%", height: "400px" }}
                                                config={{ responsive: true, displayModeBar: false }}
                                            />
                                        </div>
                                    );
                                } catch (e) {
                                    console.error("Error parsing plotly JSON:", e);
                                    return <pre {...props} className={className}>{children}</pre>;
                                }
                            }
                            return <code className={className} {...props}>{children}</code>;
                        }
                    }}
                >
                    {content}
                </ReactMarkdown>
            </div>
        </div>
    );
};
