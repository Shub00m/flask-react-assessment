import React from "react";
import CommentsList from "./components/comments/CommentsList";

export default function App() {
  return (
    <div style={{ padding: 24 }}>
      <h1>Task Comments Demo</h1>

      {/* Important: pass a static taskId (same as backend used) */}
      <CommentsList taskId={1} />
    </div>
  );
}
