import { useState } from "react";

const MouseCoordinates = () => {
  const [coordinates, setCoordinates] = useState({ x: 0, y: 0 });

  function handleMouseMove(e) {
    setCoordinates({
      ...coordinates,
      x: e.clientX,
      y: e.clientY,
    });
  }

  return (
    <>
    <h2>Координаты мыши</h2>
      <div
        onMouseMove={handleMouseMove}
        style={{ width: 300, height: 300, backgroundColor: "lightblue" }}
      ></div>
      <p>Координаты мыши: x - {coordinates.x}, y - {coordinates.y} </p>
    </>
  );
};

export default MouseCoordinates;
