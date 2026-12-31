import React, { useState } from "react";
import "../styles/Child.css";

const Selection = ({ applyColor, nextBackground, background, color }) => {
  const [selectionStyle, updateSelectionStyle] = useState({ background: "" });

  const normalizeStyle = (value) => {
    if (typeof value === "string") {
      return { background: value };
    }
    if (value && typeof value === "object") {
      return value;
    }
    return { background: "" };
  };

  const handleUpdateStyle = (nextStyle) => {
    if (typeof nextStyle === "function") {
      updateSelectionStyle((prev) => normalizeStyle(nextStyle(prev)));
    } else {
      updateSelectionStyle(normalizeStyle(nextStyle));
    }
  };

  const handleClick = () => {
    const fallback = nextBackground || background || color;
    if (typeof applyColor === "function") {
      const result = applyColor(handleUpdateStyle);
      if (result !== undefined) {
        handleUpdateStyle(result);
      } else if (fallback !== undefined) {
        handleUpdateStyle(fallback);
      }
    } else if (fallback !== undefined) {
      handleUpdateStyle(fallback);
    }
  };

  return (
    <div
      className="fix-box"
      style={selectionStyle}
      onClick={handleClick}
    >
      <h2 className="subheading">Selection</h2>
    </div>
  );
};

export default Selection;
