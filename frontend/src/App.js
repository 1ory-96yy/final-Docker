import React, { useEffect, useState } from "react";

function App() {
  const [data, setData] = useState("");

  useEffect(() => {
    fetch("http://backend:5000")
      .then(res => res.text())
      .then(t => setData(t));
  }, []);

  return (
    <div>
      <h1>Frontend працює!</h1>
      <p>Відповідь backend: {data}</p>
    </div>
  );
}

export default App;
