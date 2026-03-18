export default function Pagination({
  page,
  setPage,
  maxPage = 10,
}: {
  page: number;
  setPage: Function;
  maxPage?: number;
}) {
  const handlePrev = () => {
    if (page > 1) setPage((prev: any) => prev - 1);
  };
  const handleNext = () => {
    if (page < maxPage) setPage((prev: any) => prev + 1);
  };
  return (
    <div className="flex gap-2">
      <p onClick={handlePrev}>&lt;</p>
      {new Array(maxPage).fill("").map((_, idx) => {
        return (
          <div
            key={idx}
            onClick={() => setPage(idx + 1)}
            className={`${
              Math.abs(page - (idx + 1)) < 3 ? "block" : "hidden"
            } w-8 h-8 flex items-center justify-center rounded-lg cursor-pointer
  ${idx + 1 === page ? "bg-white text-black border" : "bg-black text-white"}`}
          >
            {idx + 1}
          </div>
        );
      })}
      <p onClick={handleNext}>&gt;</p>
    </div>
  );
}
