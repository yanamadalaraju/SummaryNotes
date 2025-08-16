import React, { useState } from "react";
import axios from "axios";

const FileUpload = () => {
  const [file, setFile] = useState(null);
  const [fileContent, setFileContent] = useState("");

  const handleFileChange = (event) => {
    setFile(event.target.files[0]);
  };

  const handleUpload = async () => {
    if (!file) {
      alert("Please select a file first!");
      return;
    }

    const formData = new FormData();
    formData.append("databaseFile", file);

    try {
      const response = await axios.post("http://localhost:5000/upload", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      setFileContent(response.data.content);
    } catch (error) {
      console.error("Error uploading file:", error);
    }
  };

  return (
    <div>
      <h2>Upload Database File</h2>
      <input type="file" accept=".sql,.txt,.csv" onChange={handleFileChange} />
      <button onClick={handleUpload}>Upload</button>

      <h3>File Content:</h3>
      <pre>{fileContent}</pre>
    </div>
  );
};

export default FileUpload;
