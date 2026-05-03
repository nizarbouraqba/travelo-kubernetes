import React from "react";
import { useNavigate } from "react-router-dom";

export default function SearchButton() {
  const navigate = useNavigate();

  const handleSearch = () => {
    console.log("Search button clicked!");
    alert("Search button clicked!"); // Test visuel
    navigate("/Flights");
  };

  return (
    <div>
      <button className="SearchButton" onClick={handleSearch}>
        Search
      </button>
      <div className="arrow hidden">
        <span></span>
        <span></span>
        <span></span>
      </div>
    </div>
  );
}
