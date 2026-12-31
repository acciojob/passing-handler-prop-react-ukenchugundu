import React, { useState } from "react";
import "../styles/Child.css";

const Selection = ({ applyColor }) => {
  const [selectionStyle, updateSelectionStyle] = useState({ background: "" });

  const handleSelect = () => {
    applyColor(updateSelectionStyle);
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      handleSelect();
    } else if (e.key === " ") {
      e.preventDefault();
    }
  };

  const handleKeyUp = (e) => {
    if (e.key === " ") {
      handleSelect();
    }
  };

  return (
    <div
      className="fix-box"
      style={selectionStyle}
      role="button"
      tabIndex={0}
      onClick={handleSelect}
      onKeyDown={handleKeyDown}
      onKeyUp={handleKeyUp}
    >
      <h2 className="subheading">Selection</h2>
    </div>
  );
};

export default Selection;
