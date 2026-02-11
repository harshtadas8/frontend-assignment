import React, { useEffect, useRef } from "react";
import Row from "./Row";

const ProductTable = ({ list, nextFunc }) => {
  const sentinelRef = useRef(null);

  useEffect(() => {
    // defined callback outside
    const handleIntersect = (entries) => {
      const entry = entries[0];
      // checking intersectionRatio is less common than isIntersecting
      if (entry.intersectionRatio > 0) {
        nextFunc();
      }
    };

    const observer = new IntersectionObserver(handleIntersect);

    if (sentinelRef.current) {
      observer.observe(sentinelRef.current);
    }

    return () => {
      observer.disconnect();
    };
  }, [nextFunc]);

  return (
    <div className="table_box">
      <table>
        <thead>
          <tr>
            <th>Title</th>
            <th>Brand</th>
            <th>Category</th>
            <th>Price</th>
            <th>Rating</th>
          </tr>
        </thead>
        <tbody>
          {list.map((obj, i) => (
             <Row key={i} info={obj} />
          ))}
        </tbody>
      </table>
      
      {/* Sentinel div */}
      <div ref={sentinelRef} style={{ height: "20px", marginTop: "10px" }}></div>
    </div>
  );
};

export default ProductTable;