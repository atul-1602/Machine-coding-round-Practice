import { useEffect, useRef, useState } from "react";
import data from "./data.json";
const ARRAY_LENGTH = data.length;
export default function Carousel() {
  const [index, setIndex] = useState(0);
  const ref = useRef(null);

  const handlePrev = () => {
    if (index == 0) setIndex(ARRAY_LENGTH - 1);
    else setIndex((prev) => prev - 1);
  };
  const handleNext = () => {
    if (index == ARRAY_LENGTH - 1) setIndex(0);
    else setIndex((prev) => prev + 1);
  };
  useEffect(() => {
    ref.current = setInterval(handleNext, 1000);

    return () => clearInterval(ref.current);
  }, []);

  return (
    <div
      className="w-full h-full relative"
      onMouseEnter={() => clearInterval(ref.current)}
      onMouseLeave={() => (ref.current = setInterval(handleNext, 1000))}
    >
      <div
        onClick={handlePrev}
        className="absolute top-[50%] left-0 bg-black p-2 cursor-pointer"
      >
        {"<"}
      </div>

      <img src={data[index].download_url} />

      <div
        onClick={handleNext}
        className="absolute top-[50%] right-0 bg-black p-2 cursor-pointer"
      >
        {">"}
      </div>
    </div>
  );
}
