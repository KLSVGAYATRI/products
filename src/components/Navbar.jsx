import React from "react";
const Navbar = ({ onLogout }) => {
  return (
    <div style={{ padding: "10px", background: "#eee" }}>
      <button onClick={onLogout}>Logout</button>
    </div>
  );
};

export default Navbar;
