import { useEffect, useState, useRef } from "react";

export default function SearchBar() {
  const [query, setQuery] = useState("");
  const cache = useRef({});
  const [data, setData] = useState({
    data: [],
    isLoading: false,
    isError: null,
  });

  useEffect(() => {
    const fetchData = async () => {
      try {
        setData((prev) => ({ ...prev, isLoading: true }));
        if (cache.current[query]) {
          console.log("api not calling");
          setData({
            data: cache.current[query],
            isLoading: false,
            isError: null,
          });
          return;
        }

        const response = await fetch(
          `https://dummyjson.com/products/search?q=${query}&limit=10`
        );
        console.log("api calling");
        if (!response.ok) {
          throw new Error("Something went wrong");
        }

        const result = await response.json();
        cache.current[query] = result.products;
        setData({
          data: result.products,
          isLoading: false,
          isError: null,
        });
      } catch (error) {
        setData((prev) => ({
          ...prev,
          isLoading: false,
          isError: error.message,
        }));
      }
    };

    const debaounce = setTimeout(fetchData, 1000);
    return () => clearTimeout(debaounce);
  }, [query]);
  console.log(cache);
  return (
    <div className="flex flex-col gap-10">
      <input
        type="text"
        className="border"
        onChange={(e) => setQuery(e.target.value)}
      />
      {data.isLoading && <div>...Loading</div>}
      {data.isError && <div>{data.isError}</div>}
      {!data.isLoading && (
        <ol>
          {data.data.map((product: any) => {
            return (
              <li key={product.id}>
                {"**"} {product.title}
              </li>
            );
          })}
        </ol>
      )}
    </div>
  );
}
