import React from "react";

function Navbar() {
  return (
    <div className="flex items-center justify-between py-8 px-18">
      <h1 className="bg-black text-white px-6 py-2 uppercase rounded-xl">
        Target Audience
      </h1>
      <button className="bg-gray-300 px-6 py-2 rounded-xl uppercase tracking-widest text-sm">
        Digital Banking Platform
      </button>
    </div>
  );
}

export default Navbar;
