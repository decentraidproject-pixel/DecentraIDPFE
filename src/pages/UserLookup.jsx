import { useState } from "react";
import axios from "axios";

function UserLookup() {
  const [email, setEmail] = useState("");
  const [posts, setPosts] = useState([]);
  const [user, setUser] = useState(null);
  const [score, setScore] = useState(0);
  const [searched, setSearched] = useState(false);

  const handleSearch = async () => {
    if (!email) {
      alert("Enter email");
      return;
    }

    try {
      const res = await axios.get(
        `https://decentraid-4-4y2v.onrender.com/api/posts/userByEmail/${email}`
      );

      const dataPosts = res.data.posts || [];

      console.log("POSTS:", dataPosts);

      setUser(res.data.user);
      setPosts([...dataPosts]); // 🔥 force re-render

      const total = dataPosts.reduce((acc, p) => {
        if (p.status === "approved") return acc + 10;
        if (p.status === "rejected") return acc - 5;
        return acc;
      }, 50);

      setScore(total);
      setSearched(true); // 🔥 important
    } catch (err) {
      console.log(err.response?.data || err.message);
      setUser(null);
      setPosts([]);
      setSearched(true);
    }
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>User Lookup</h2>

      <input
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Enter email"
        style={{ padding: 8, marginRight: 10 }}
      />

      <button onClick={handleSearch}>Search</button>

      {/* USER INFO */}
      {user && (
        <div style={{ marginTop: 20 }}>
          <h3>{user.name || "No Name"}</h3>
          <p>{user.email}</p>
          <h2>Score: {score}</h2>
        </div>
      )}

     
      {searched && (
        <div style={{ marginTop: 20 }}>
          <h3>Posts ({posts.length})</h3>

          {posts.length === 0 && <p>No posts found</p>}

          {posts.map((post) => (
            <div
              key={post._id}
              style={{
                border: "1px solid #000",
                margin: 10,
                padding: 10,
                borderRadius: 8
              }}
            >
              <h3>{post.title}</h3>
              <p>{post.description}</p>

             
              <p>
                <b>Status:</b> {post.status || "pending"}
              </p>

              <p>
                <b>Verifiers:</b>{" "}
                {Array.isArray(post.verifiers)
                  ? post.verifiers.join(", ")
                  : post.verifiers || "N/A"}
              </p>

             
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default UserLookup;