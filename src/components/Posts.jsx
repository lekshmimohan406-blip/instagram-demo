/*import { useState } from "react";
import Myposts from "./Myposts";

const posts = [
  "post1" , 
  "post2" ,
  "post3",
  "posts4" ,
  "posts5" 
];
const reels = [
  "reel1" ,
   "reels2",
    "reels3" ,
    "reels4",
    "reels5"
  ];

  
const tags = [
  "tag1",
   "tag2",
    "tag3",
    "tag4",
    "tag5"
  ];
export default function Posts() {
  const [active, setActive] = useState("post");
  return (
    <>
      <div className="tab-nav">
        <button onClick={() => setActive("post")}>Post</button>
        <button onClick={() => setActive("reel")}>Reels</button>
        <button onClick={() => setActive("tags")}>Tagged</button>
      </div>
      <div>
        {active === "post" && <Myposts  posts={posts}/>}
        {active === "reel" && <Myposts  posts={reels}/>}
        {active === "tags" && <Myposts  posts={tags}/>}
      </div>
    </>
  );
}*/

import { useState, useEffect } from "react";
import axios from "axios";
import Myposts from "./Myposts";
// import Myreel from "./Myreel";
// import Mytag from "./Mytag";
import Button from "react-bootstrap/Button";

export default function Posts() {
  const [filtered, setFiltered] = useState([]);
  const [posts, setPosts] = useState([]);

  const fetchData = async () => {
    const res = await axios.get("https://jsonplaceholder.typicode.com/posts");
    console.log(res.data);
    setPosts(res.data);
  };

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <>
      <div className="tab-nav">
        <button
          onClick={() => setFiltered(posts.filter((item) => item.userId === 1))}
        >
          post
        </button>
        <button
          onClick={() => setFiltered(posts.filter((item) => item.userId === 2))}
        >
          Reels
        </button>
        <button
          onClick={() => setFiltered(posts.filter((item) => item.userId === 3))}
        >
          Tagged
        </button>
      </div>
      <Myposts posts={filtered} />
    </>
  );
}
