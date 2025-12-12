import React from "react";
import Counter from "./counter";
import "bootstrap/dist/css/bootstrap.min.css";

const MenuItem = ({
  source_link,
  item_name,
  item_price,
  item_id,
  table_no,
}) => {
  const item = { item_id, item_name, item_price, table_no };

  return (
    <div
      className="card"
      style={{ width: "18rem", marginTop: "2rem", marginLeft: "2.5rem" }}
    >
      <img src={source_link} className="card-img-top" alt="..." />
      <div className="card-body">
        <h5 className="card-title">{item_name}</h5>
        <p className="card-text">
          Dried beef,Ethiopian spiced butter sautéed with garlic, boiled
          egg,onions,slightly spiced and mixed with traditional injera.
        </p>
        <p>Price: {item_price}</p>
        <div className="d-flex justify-content-end">
          <Counter item={item} />
        </div>
      </div>
    </div>
  );
};

export default MenuItem;
