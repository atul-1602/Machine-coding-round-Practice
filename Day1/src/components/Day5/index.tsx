"use client";

import { useEffect, useState } from "react";
import Pagination from "./Pagination";

export default function Post() {
  const [data, setData] = useState([]);
  const [page, setPage] = useState(1);
  useEffect(() => {
    const fetchData = async () => {
      const res = await fetch(
        `https://picsum.photos/v2/list?page=${page}&limit=5`
      );
      const result = await res.json();
      setData(result);
    };

    fetchData();
  }, [page]);
  console.log({ data });
  return (
    <div className=" flex flex-col justify-between items-center h-[60dvh]">
      <div className="post flex gap-4">
        {data?.map((item, idx) => {
          return (
            <img
              key={idx}
              src={item?.download_url}
              alt="image"
              className="h-[150px] w-[100px]"
            />
          );
        })}
      </div>
      <Pagination page={page} setPage={setPage} />
    </div>
  );
}
