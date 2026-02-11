import React, { useState } from "react";

const Row = (props) => {
  // accessing the data from props
  let item = props.info;
  
  const [txt, setTxt] = useState(item.title || "");

  return (
    <tr>
      <td>
        <input 
          className="edit_input" 
          value={txt} 
          onChange={(e) => setTxt(e.target.value)} 
        />
      </td>
      <td>
        {item.brand ? item.brand : '-'}
      </td>
      <td>{item.category}</td>
      <td>${item.price}</td>
      <td>{item.rating} ⭐</td>
    </tr>
  );
};

export default Row;