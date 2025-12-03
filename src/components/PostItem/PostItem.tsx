import type { Post } from "../PostList/PostList";

export interface PropsItem {
  item: Post;
  arrayDel: (id: number) => void;
}

export default function PostItem({ item, arrayDel }: PropsItem) {
  const deletePost = (id: number) => {
    arrayDel(id);
  };

  return (
    <li>
      <p>{item.id}</p>
      <p>{item.title}</p>
      <p>{item.body}</p>
      <button type="button" onClick={() => deletePost(item.id)}>
        delete
      </button>
    </li>
  );
}
