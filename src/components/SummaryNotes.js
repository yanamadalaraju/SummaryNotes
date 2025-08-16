import React, { useState, useEffect } from "react";
import ReactQuill from "react-quill";
import "react-quill/dist/quill.snow.css";
import axios from "axios";

const SummerNote = () => {
  const [content, setContent] = useState("");

  useEffect(() => {
    axios.get("http://localhost:5000/get-content")
      .then((response) => setContent(response.data.content || ""))
      .catch((error) => console.error("Error fetching content:", error));
  }, []);

  const handleSave = () => {
    axios.post("http://localhost:5000/save-content", { content })
      .then(() => alert("Content saved successfully"))
      .catch((error) => console.error("Error saving content:", error));
  };

  return (
    <div style={{ width: "80%", margin: "auto", padding: "20px" }}>
      <h2>Summernote Editor</h2>
      <ReactQuill value={content} onChange={setContent} />
      <button onClick={handleSave} style={{ marginTop: "10px", padding: "10px", cursor: "pointer" }}>
        Save
      </button>
      <h3>Stored Content:</h3>
      <div dangerouslySetInnerHTML={{ __html: content }} style={{ border: "1px solid #ddd", padding: "10px", marginTop: "10px" }} />
    </div>
  );
};

export default SummerNote;
