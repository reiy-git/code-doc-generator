import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { vscDarkPlus } from "react-syntax-highlighter/dist/esm/styles/prism";

const InputPane = ({ code, language }) => {
  if (code === "No Code Yet") {
    return (
      <div className="flex  justify-center border-b-2 lg:border-b-0">Upload your code first!</div>
    );
  } else if (language === "Invalid") {
    return (
      <div className=" flex justify-center border-b-2 lg:border-b-0">Wrong code file extension!</div>
    );
  } else {
    return (
      <div className="border-b-2 lg:border-b-0 p-3 m-0 overflow-scroll">
        <div>
            <h1>Your Code:</h1>
        </div>
        <SyntaxHighlighter className="border-2 border-green-500" language={language} style={vscDarkPlus}>
          {code}
        </SyntaxHighlighter>
      </div>
    );
  }
};
export default InputPane;
