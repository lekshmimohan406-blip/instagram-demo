import Header from "../components/Header";
import Navbar from "../components/Navbar";
import Posts from "../components/Posts";

export default function ProfilePage() {
  return (
    <>
    <div className="page">
      <Header/>
      <Posts />
      <Navbar/>
      </div>
    </>
  )
}