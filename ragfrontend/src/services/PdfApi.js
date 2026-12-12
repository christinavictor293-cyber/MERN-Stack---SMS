import axios from "axios";

const API = axios.create({
  baseURL: import.meta.env.VITE_RAG_API_URL
});
// Upload PDF
export const uploadPDF = (file) => {

  const formData = new FormData();

  formData.append("file", file);

  return API.post("/upload", formData);

};

// Ask question
export const askQuestion = (question, documentId) => {

  return API.post("/ask", {
    question,
    documentId
  });

};