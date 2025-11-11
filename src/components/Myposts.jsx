/*export default function Myposts({ posts }) {
  return (
    <>
      {posts.map(item  => (
        <p key={item}>{item}</p>
      ))}
    </>
  );
}*/

// import { Link } from "react-router-dom";
import { Link, useNavigate } from "react-router-dom";

export default function Myposts({ posts }) {
  const navigate = useNavigate();
  return (
    <>
      {posts.map((item) => (
        //  <Link to="/Single-Page/:id" key={item.id}>
        // <Link to={`/single-page/${item.id}`} key={item.id}>
        //   <p> {item.title} </p>
        // </Link>
        <p
          key={item.id}
          onClick={() => navigate("/single-page", { state: item })}
        >
          {item.title}
        </p>
      ))}
    </>
  );
}
//params = { id: 1 };
