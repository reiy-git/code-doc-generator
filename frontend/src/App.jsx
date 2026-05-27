import { useState } from "react";
import Navbar from "./Navbar";
import InputPane from "./InputPane";
import OutputPane from "./OutputPane";
import Toolbar from "./Toolbar";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { vscDarkPlus } from "react-syntax-highlighter/dist/esm/styles/prism";

function App() {
  const [code, setCode] = useState("No Code Yet");
  const [language, setLanguage] = useState("Invalid");
  const [documentation, setDocumentation] = useState("");
  const [uiState, setUiState] = useState("idle");
  const [file, setFile] = useState("No file selected");
  const [hasFile, setHasFile] = useState(false);

  return (
    <>
      <Navbar></Navbar>
      <Toolbar
        language={language}
        setLanguage={setLanguage}
        file={file}
        setFile={setFile}
        hasFile={hasFile}
        setHasFile={setHasFile}
        uiState={uiState}
        setUiState={setUiState}
        code={code}
        setCode={setCode}
        setDocumentation={setDocumentation}
      ></Toolbar>
      <div className="grid lg:grid-cols-2 lg:divide-x-2 border-b-2  ">
        <InputPane code={code} language={language}></InputPane>
        <OutputPane documentation={documentation} uiState={uiState}></OutputPane>
      </div>
    </>
  );
}

export default App;
