import { useEffect, useState } from "react";
import axios from "axios";

function App() {

  const [notes, setNotes] = useState([]);
  const [text, setText] = useState("");

  const fetchNotes = async () => {
    const res = await axios.get("/api/notes");
    setNotes(res.data);
  };

  useEffect(() => {
    fetchNotes();
  }, []);

  return (
    <div>
      <h1>Smart Notes App</h1>
    </div>
  );
}

export default App;
