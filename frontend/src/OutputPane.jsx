import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { vscDarkPlus } from "react-syntax-highlighter/dist/esm/styles/prism";

const OutputPane = ({ documentation, uiState }) => {
  if (uiState === "idle") {
    return (
      <div className="flex justify-center">
        Click generate to start generating documentation!
      </div>
    );
  } else if (uiState === "loading") {
    return <div className="flex justify-center">Loading...</div>;
  } else if (uiState === "success") {
    return (
      <div className="border-b-2 lg:border-b-0 p-3 m-0 overflow-scroll">
        <div  className="border-2 border-green-500">
        <ReactMarkdown
          remarkPlugins={[remarkGfm]}
          components={{
            code({ node, inline, className, children, ...props }) {
              const match = /language-(\w+)/.exec(className || "");
              return !inline && match ? (
                <SyntaxHighlighter language={match[1]} style={vscDarkPlus}>
                  {String(children)}
                </SyntaxHighlighter>
              ) : (
                <code className={className} {...props}>
                  {children}
                </code>
              );
            },
          }}
        >
          {documentation}
        </ReactMarkdown>
        </div>
      </div>
    );
  } else if (uiState === "error") {
    return <div className="flex justify-center">Error: </div>;
  }
};
export default OutputPane;
