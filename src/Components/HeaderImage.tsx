import React from "react";
import mealsImage from "../assets/meals.jpg";

const HeaderImage: React.FC = () => {
  return (
    <div>
      <img
        src={mealsImage}
        alt="meals"
        style={{ 
          width: "100%", 
          maxHeight: "260px", 
          objectFit: "cover",
          display: "block"
        }}
      />
    </div>
  );
};

export default HeaderImage;
