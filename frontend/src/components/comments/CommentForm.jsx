import React, { useState } from "react";

export default function CommentForm({ taskId, onSaved }) {
  const [message, setMessage] = useState("");
  const [saving, setSaving] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    if (!message.trim()) return;
    setSaving(true);
    try {
      await onSaved({ task_id: taskId, message: message.trim() });
      setMessage("");
    } catch (err) {
      console.error("Save error:", err);
      alert("Failed to save comment. See console.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <form onSubmit={submit} style={{ marginBottom: 12 }}>
      <textarea
        placeholder="Write a comment..."
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        rows={3}
        style={{ width: "100%", padding: 8, resize: "vertical" }}
        disabled={saving}
      />
      <div style={{ marginTop: 6 }}>
        <button type="submit" disabled={saving || !message.trim()}>
          {saving ? "Saving..." : "Add Comment"}
        </button>
      </div>
    </form>
  );
}
