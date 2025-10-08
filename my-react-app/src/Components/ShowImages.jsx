import React, { useContext } from "react";
import { food_list} from "../assets/assets";

const ShowImages = () => {
  const { images } = useContext(food_list);

  return (
    <div style={{ display: "flex", flexWrap: "wrap" }}>
      {images.map((imgSrc, idx) => (
        <img key={idx} src={imgSrc} alt={`food-${idx}`} style={{ width: 100, margin: 8 }} />
      ))}
    </div>
  );
};

export default ShowImages;
