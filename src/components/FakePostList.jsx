import { useEffect, useState } from "react";
import axios from "axios";

const FakePostList = () => {
  const [posts, setPosts] = useState([]);
  const [filteredPosts, setFilteredPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [userId, setUserId] = useState("all");

  // Fetch data
  const fetchPosts = () => {
    setLoading(true);
    axios
      .get("https://dummyjson.com/posts")
      .then((res) => {
        setPosts(res.data.posts);
        setFilteredPosts(res.data.posts);
        setLoading(false);
      })
      .catch(() => {
        setError("Error fetching posts");
        setLoading(false);
      });
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  // Filter logic
  const handleFilter = (value) => {
    setUserId(value);

    if (value === "all") {
      setFilteredPosts(posts);
    } else {
      const filtered = posts.filter(
        (post) => post.userId === Number(value)
      );
      setFilteredPosts(filtered);
    }
  };

  if (loading) return <p>Loading posts...</p>;
  if (error) return <p>{error}</p>;

  return (
    <div>
      <h2>Fake API Posts</h2>

      {/* Filter Dropdown */}
      <select value={userId} onChange={(e) => handleFilter(e.target.value)}>
        <option value="all">All Users</option>
        <option value="1">User 1</option>
        <option value="2">User 2</option>
        <option value="3">User 3</option>
      </select>

      {/* Refresh Button */}
      <button onClick={fetchPosts}>Refresh</button>

      <ul>
        {filteredPosts.map((post) => (
          <li key={post.id}>
            <strong>{post.title}</strong>
            <p>{post.body}</p>
            <small>User ID: {post.userId}</small>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default FakePostList;