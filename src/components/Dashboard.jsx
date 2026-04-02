import { useState } from "react";
import LocalUserList from "./LocalUserList";
import UserList from "./UserList";
import FakePostList from "./FakePostList";
import "./Dasshboard.css";

const Dashboard = () => {
  const [page, setPage] = useState("home");

  return (
    <div style={{ textAlign: "center" }}>
      <h1>Dashboard</h1>

      {/* Buttons */}
      <button onClick={() => setPage("local")}>Local Users</button>
      <button onClick={() => setPage("api")}>Users API</button>
      <button onClick={() => setPage("fake")}>Fake API Posts</button>

      <hr />

      {/* Show Components */}
      {page === "local" && <LocalUserList />}
      {page === "api" && <UserList />}
      {page === "fake" && <FakePostList />}
    </div>
  );
};

export default Dashboard;