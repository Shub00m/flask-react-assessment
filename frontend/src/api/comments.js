import axios from "axios";

const API = axios.create({
  baseURL: "http://127.0.0.1:5000/api",
  headers: { "Content-Type": "application/json" },
  timeout: 5000,
});

export const createComment = (payload) => API.post("/comments", payload).then(r => r.data);
export const listComments = (taskId) => API.get(`/comments`, { params: { task_id: taskId } }).then(r => r.data);
export const updateComment = (id, payload) => API.put(`/comments/${id}`, payload).then(r => r.data);
export const deleteComment = (id) => API.delete(`/comments/${id}`).then(r => r.data);
import axios from "axios";

const API = axios.create({
  baseURL: "http://127.0.0.1:5000/api",
  headers: { "Content-Type": "application/json" },
  timeout: 5000,
});

export const createComment = (payload) => API.post("/comments", payload).then(r => r.data);
export const listComments = (taskId) => {
  console.log("API: listComments called with taskId =", taskId);
  if (!taskId && taskId !== 0) return Promise.resolve([]); // don't call backend if no taskId
  return API.get(`/comments`, { params: { task_id: taskId } }).then(r => {
    console.log("API: listComments response", r.data);
    return r.data;
  }).catch(err => {
    console.error("API: listComments error", err);
    throw err;
  });
};
export const updateComment = (id, payload) => API.put(`/comments/${id}`, payload).then(r => r.data);
export const deleteComment = (id) => API.delete(`/comments/${id}`).then(r => r.data);
