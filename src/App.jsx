import ProfilePage from "./Pages/ProfilePage";
import "./App.css";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import SinglePage from "./pages/SinglePage";

export default function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<ProfilePage />} />
          {/* <Route path="/single-page/:id" element={<SinglePage />} /> */}
          <Route path="/single-page" element={<SinglePage />} />
        </Routes>
      </BrowserRouter>
    </>
  );
}
