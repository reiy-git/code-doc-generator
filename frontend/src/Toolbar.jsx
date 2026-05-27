import { useState, useRef } from "react";

const Toolbar = ({
  language,
  setLanguage,
  file,
  setFile,
  hasFile,
  setHasFile,
  uiState,
  setUiState,
  code,
  setCode,
  setDocumentation
}) => {
  const fileInputRef = useRef(null);

  const handleChange = (e) => {
    const reader = new FileReader();
    const files = e.target.files;

    if (files.length === 0) {
      setFile("No file selected");
      setHasFile(false);
      setCode("No Code Yet");
      return;
    }
    reader.onload = (event) => setCode(event.target.result);
    reader.readAsText(files[0]);
    const extension = files[0].name.split(".").pop();

    if (extension === "py") {
      setLanguage("python");
    } else if (extension === "java") {
      setLanguage("java");
    } else {
      setFile(files[0].name);
      setHasFile(true);
      setLanguage("Invalid");
      return;
    }

    if (files.length === 1) {
      setFile(files[0].name);
      setHasFile(true);
    } else {
      setFile(`${files.length} files selected`);
      setHasFile(true);
    }
  };

  const handleClear = () => {
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
    setFile("No file selected");
    setHasFile(false);
    setCode("No Code Yet");
    setUiState("idle");
    setLanguage("Invalid");
  };

  const handleGenerate = async () => {
    if (code === "No Code Yet" || code === "" || language === "Invalid") return;

    setUiState("loading");

    try {
        // Step 3 — Call Spring Boot
        const response = await fetch("http://domain/api/generate", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ code, language })
        });

        // Check if response is ok
        if (!response.ok) {
            throw new Error("Server error: " + response.status);
        }

        // Step 4 — Extract documentation
        const data = await response.json();
        setDocumentation(data.documentation);
        setUiState("success");

    } catch (error) {
        // Step 5 — Handle error
        setUiState("error");
        console.error(error);
    }
  };

  return (
    <div className="grid lg:grid-cols-10  grid-cols-2 justify-center">
      <div className="lg:col-span-8 p-5 col-span-2 border-b-2 border-r-2 border-black">
        <select
          className=" rounded-sm w-full justify-center"
          name="Java"
          id=""
          value={language}
          onChange={(e) => setLanguage(e.target.value)}
        >
          <option value="java">Java</option>
          <option value="python">Python</option>
        </select>
      </div>
      <div className="grid p-1  border-b-2 border-r-2 justify-center items-center content-center ">
        <input
          id="upload"
          type="file"
          ref={fileInputRef}
          className="hidden"
          onChange={handleChange}
        />
        <label
          htmlFor="upload"
          className="flex border-2 p-3 rounded-sm hover:bg-gray-200 hadow-lg shadow-neutral-500/20 transition active:scale-95 justify-center"
        >
          Upload
        </label>
        <span
          className={`text-sm ${hasFile ? "flex text-green-600 justify-center" : "flex text-gray-500  justify-center"}`}
        >
          {file}
        </span>
      </div>
      <div className="flex p-1  border-b-2 border-r-2 justify-center items-center content-center  ">
        <button
          className="border-2 p-1 m-3 rounded-sm  hover:bg-gray-200 shadow-lg shadow-neutral-500/20 transition active:scale-95"
          onClick={handleGenerate}
        >
          Generate
        </button>
      </div>
      <button
        onClick={handleClear}
        className="col-span-2 lg:col-span-10 border-b-2 p-3 rounded-sm  hover:bg-gray-200 shadow-lg shadow-neutral-500/20 transition active:scale-97"
      >
        Clear
      </button>
    </div>
  );
};

export default Toolbar;
