/* eslint-disable no-restricted-globals */
import React, { useEffect, useState, useCallback } from "react";
import { listComments, createComment, updateComment, deleteComment } from "../../api/comments";
import CommentForm from "./CommentForm";

export default function CommentsList({ taskId }) 
console.log("CommentsList mounted, taskId =", taskId);
{
  const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingId, setEditingId] = useState(null);
  const [editingText, setEditingText] = useState("");

  // useCallback ensures stable identity so effect deps are satisfied
  const load = useCallback(async () => {
    setLoading(true);
    try {
      const data = await listComments(taskId);
      setComments(data || []);
    } catch (err) {
      console.error(err);
      alert("Failed to load comments (see console).");
    } finally {
      setLoading(false);
    }
  }, [taskId]);

  useEffect(() => {
    if (taskId) load();
  }, [taskId, load]);

  const handleCreate = async (payload) => {
    const newC = await createComment(payload);
    setComments(prev => [newC, ...prev]);
  };

  const startEdit = (c) => {
    setEditingId(c.id);
    setEditingText(c.message);
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditingText("");
  };

  const saveEdit = async (id) => {
    if (!editingText.trim()) return;
    const updated = await updateComment(id, { message: editingText.trim() });
    setComments(prev => prev.map(c => (c.id === id ? updated : c)));
    cancelEdit();
  };

  const handleDelete = async (id) => {
    // file-level eslint disable above handles this rule reliably
    if (!window.confirm("Delete this comment?")) return;

    try {
      setComments(prev => prev.filter(c => c.id !== id)); // optimistic
      await deleteComment(id);
    } catch (err) {
      console.error("Delete failed", err);
      alert("Failed to delete comment. Reloading list.");
      load();
    }
  };

  return (
    <div>
      <h3>Comments</h3>
      <CommentForm taskId={taskId} onSaved={handleCreate} />
      {loading ? (
        <div>Loading...</div>
      ) : comments.length === 0 ? (
        <div>No comments yet.</div>
      ) : (
        <ul style={{ listStyle: "none", padding: 0 }}>
          {comments.map((c) => (
            <li key={c.id} style={{ borderBottom: "1px solid #ddd", padding: 8 }}>
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <div style={{ whiteSpace: "pre-wrap", flex: 1 }}>
                  {editingId === c.id ? (
                    <textarea
                      value={editingText}
                      onChange={(e) => setEditingText(e.target.value)}
                      rows={3}
                      style={{ width: "100%" }}
                    />
                  ) : (
                    <div>{c.message}</div>
                  )}
                  <div style={{ fontSize: 12, color: "#666", marginTop: 6 }}>
                    {c.created_at ? new Date(c.created_at).toLocaleString() : ""}
                  </div>
                </div>
                <div style={{ marginLeft: 12 }}>
                  {editingId === c.id ? (
                    <>
                      <button onClick={() => saveEdit(c.id)} style={{ display: "block", marginBottom: 6 }}>
                        Save
                      </button>
                      <button onClick={cancelEdit}>Cancel</button>
                    </>
                  ) : (
                    <>
                      <button onClick={() => startEdit(c)} style={{ display: "block", marginBottom: 6 }}>
                        Edit
                      </button>
                      <button onClick={() => handleDelete(c.id)}>Delete</button>
                    </>
                  )}
                </div>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
