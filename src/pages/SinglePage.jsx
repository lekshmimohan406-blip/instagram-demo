import axios from "axios";
import { useEffect, useState } from "react";
import { useLocation, useParams } from "react-router-dom";

export default function SinglePage() {
  // const [posts, setPosts] = useState([]);
  // const { id } = useParams();

  // const fetchData = async () => {
  //   const res = await axios.get(
  //     `https://jsonplaceholder.typicode.com/posts/${id}`
  //   );
  //   console.log(res.data);
  //   setPosts(res.data);
  // };

  // useEffect(() => {
  //   fetchData();
  // }, []);
  const location = useLocation();
  const posts = location.state;
  return (
    <>
      <p>{posts.id}</p>
      <p>{posts.userId}</p>
      <p>{posts.title}</p>
      <p>{posts.body}</p>
    </>
  );
}
