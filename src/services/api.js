import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:8080"
});

// Get Tasks
export const getTasks = () => {
  return API.get("/api/tasks", {
    headers: {
      Authorization: "Bearer eyJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJwcmF5YXM0QGdtYWlsLmNvbSIsImlhdCI6MTc3MzM5ODM0NSwiZXhwIjoxNzczNDg0NzQ1fQ.cp5aRWkNObXxb5_bWt2mS9Rph2JAgaNjjmI1RggqMes"
    }
  });
};