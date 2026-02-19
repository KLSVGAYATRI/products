import React from "react";
const Navbar = ({ onLogout }) => {
  return (
    <div className=" p-10  bg-[#eee]">
      <button onClick={onLogout}>Logout</button>
    </div>
  );
};

export default Navbar;
