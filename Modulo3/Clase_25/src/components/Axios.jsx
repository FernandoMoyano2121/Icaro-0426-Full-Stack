import { useEffect, useState } from "react";
import axios from "axios";

export const Axios = () => {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    axios
      .get("https://jsonplaceholder.typicode.com/posts")
      .then((res) => setPosts(res.data))
      .catch((error) => console.error(error));
  }, []);

  return (
    <div>
      <ul>
        {posts.map((p) => (
          <li
            style={{
              backgroundColor: "tomato",
              margin: "1rem",
              padding: "10px",
              color: "white",
              fontWeight: "bold",
            }}
            key={p.id}
          >
            {p.title}
            <p
              style={{
                backgroundColor: "coral",
                margin: "1rem",
                padding: "10px",
                color: "black",
                fontWeight: "lighter",
              }}
            >
              {p.body}
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
};
