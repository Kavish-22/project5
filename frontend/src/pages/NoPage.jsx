import React from "react";

export default function NoPage() {
  return (
    <div style={{ 
      textAlign: "center", 
      marginTop: "100px" 
    }}>
      <h1 style={{ fontSize: "50px", color: "red" }}>404</h1>
      <h2>Page Not Found</h2>
      <p>The page you are looking for does not exist.</p>
    </div>
  );
}
