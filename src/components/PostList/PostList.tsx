import { useEffect, useState } from "react";
import PostItem from "../PostItem/PostItem";
import { fetchPosts } from "../../services/api";

export interface Post {
  id: number;
  title: string;
  body: string;
}

export default function PostList() {
  const [posts, setPosts] = useState([]);
  const [id, setId] = useState("");
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");

  const rerenderList = (id) => {
    const newArray = posts.filter((item) => item.id !== id);
    console.log(newArray);
    setPosts(newArray);
  };

  useEffect(() => {
    (async () => {
      try {
        const data = await fetchPosts();
        setPosts(data);
      } catch {
        throw new Error();
      }
    })();
  }, []);

  const createPost = () => {
    setPosts((prev) => [...prev, { id: id, title: title, body: body }]);
  };

  const handleChangeID = (e: React.ChangeEvent<HTMLInputElement>) => {
    const id = e.target.value;
    setId(id);
  };
  const handleChangeTitle = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setTitle(value);
  };
  const handleChangeBody = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setBody(value);
  };

  return (
    <>
      <input type="text" onChange={handleChangeID} />
      <input type="text" onChange={handleChangeTitle} />
      <input type="text" onChange={handleChangeBody} />

      <button type="button" onClick={() => createPost()}>
        create
      </button>

      <ul>
        {posts.map((item) => {
          return <PostItem item={item} key={item.id} arrayDel={rerenderList} />;
        })}
      </ul>
    </>
  );
}
