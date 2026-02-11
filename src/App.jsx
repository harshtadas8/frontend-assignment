import React, { useState, useEffect } from "react";
import "./App.css";
import ProductTable from "./components/Table";

function App() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(false);
  const [skip, setSkip] = useState(0);
  const [end, setEnd] = useState(false);
  
  const getData = () => {
    // dont fetch if loading or done
    if (!loading && !end) {
      setLoading(true);
      
      console.log("getting data... " + skip);

      // hardcoded limit for now
      let url = "https://dummyjson.com/products?limit=10&skip=" + skip;

      fetch(url)
        .then((res) => res.json())
        .then((res) => {
          if (res.products && res.products.length > 0) {
            
            // add new stuff to old stuff
            let temp = [...items, ...res.products];
            setItems(temp);

            if (res.products.length < 10) {
              setEnd(true);
            }
          } else {
            setEnd(true);
          }
          setLoading(false);
        })
        .catch((e) => {
          console.log(e);
          setLoading(false);
        });
    }
  };

  // load data when skip changes
  useEffect(() => {
    getData();
  }, [skip]);

  const loadMore = () => {
    if (!loading && !end) {
      setSkip(skip + 10);
    }
  };

  return (
    <div className="main_container">
      <div className="content_area">
        <ProductTable 
          list={items} 
          isLoading={loading}
          nextFunc={loadMore}
        />
        
        {loading ? <p className="loading_msg">Fetching data...</p> : null}
        {end ? <p className="end_msg">-- End of Results --</p> : null}
      </div>
    </div>
  );
}

export default App;