import { useEffect, useState } from "react";

// The health check from Lecture 01, now in its own small component.
function ServerStatus() {
  const [text, setText] = useState("checking server...");

  useEffect(() => {
    fetch("/api/health")
      .then((response) => response.json())
      .then((data) => setText(`server: ${data.status}, database: ${data.database}`))
      .catch(() => setText("server: not reachable"));
  }, []);

  return <small className="status">{text}</small>;
}

export default ServerStatus;
