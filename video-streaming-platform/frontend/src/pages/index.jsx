import { useState, useEffect } from "react";
import axios from "axios";

export default function Home() {
  const [videos, setVideos] = useState([]);
  const [title, setTitle] = useState("");
  const [url, setUrl] = useState("");
  const [description, setDescription] = useState("");

  const API_URL = process.env.NEXT_PUBLIC_API_URL;


  const fetchVideos = async () => {
    try {
      const res = await axios.get(`${API_URL}/videos`);
      setVideos(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchVideos();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post(`${API_URL}/videos`, {
        title,
        url,
        description,
      });
      setTitle("");
      setUrl("");
      setDescription("");
      fetchVideos();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Video Streaming Platform</h1>

      <form onSubmit={handleSubmit}>
        <input
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />
        <input
          placeholder="Video URL"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          required
        />
        <textarea
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
        <button type="submit">Add Video</button>
      </form>

      <h2>All Videos</h2>
      <ul>
        {videos.map((video) => (
          <li key={video.id}>
            <strong>{video.title}</strong> -{" "}
            <a href={video.url} target="_blank" rel="noreferrer">
              Watch
            </a>
            <p>{video.description}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}