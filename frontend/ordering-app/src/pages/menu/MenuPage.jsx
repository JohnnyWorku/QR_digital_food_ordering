import React, { useState, useEffect } from "react";
import axios from "axios";
import MenuHeader from "../../components/menu/header/MenuHeader";
import MenuItem from "../../components/menu/main/MenuItem";
import MenuFooter from "../../components/menu/footer/MenuFooter";
import pasta from "./../../img/main-images/pasta.jpg";

const MenuPage = () => {
  const [cornerData, setCornerData] = useState([]);
  const [menuData, setMenuData] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const tableNo = 5; // Hardcoded value for testing

  useEffect(() => {
    fetchData();
  }, []);

  useEffect(() => {
    if (cornerData && cornerData.data && cornerData.data.corners) {
      fetchMenuDataForCorners(cornerData.data.corners);
    }
  }, [cornerData]);

  const fetchData = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await axios.get("http://localhost:5000/api/v1/corners");
      setCornerData(response.data);
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  const fetchMenuDataForCorners = async (corners) => {
    const newMenuData = {};
    for (let corner of corners) {
      try {
        const response = await axios.get(
          `http://localhost:5000/api/v1/menu?corner_id=${corner.corner_id}`
        );
        newMenuData[corner.corner_id] = response.data;
      } catch (error) {
        console.error(
          `Error fetching menu data for corner ${corner.corner_id}:`,
          error
        );
      }
    }
    setMenuData(newMenuData);
  };

  if (loading) {
    return <p>Loading...</p>;
  }
  if (error) {
    return <p>Error fetching data: {error}</p>;
  }
  if (!cornerData || !cornerData.data) {
    return <p>No data available.</p>;
  }

  console.log("menuData:", menuData);
  console.log("Table Number (Hardcoded):", tableNo);

  let menuItems = [];
  for (let key in menuData) {
    if (menuData.hasOwnProperty(key)) {
      menuItems.push(...menuData[key].data.items);
    }
  }

  let corners = cornerData.data.corners;

  return (
    <React.Fragment>
      <MenuHeader />
      <div style={{ marginTop: "150px" }}>
        {corners.map((corner) => (
          <React.Fragment key={corner.corner_id}>
            <header
              style={{
                marginTop: "2rem",
                marginLeft: "2rem",
                textAlign: "left",
              }}
            >
              <h1>{corner.corner_name}</h1>
            </header>
            <div style={{ display: "flex", flexWrap: "Wrap" }}>
              {menuItems
                .filter((menu) => menu.corner_id === corner.corner_id)
                .map((menu) => (
                  <MenuItem
                    key={menu.item_id}
                    source_link={pasta}
                    item_name={menu.item_name}
                    item_price={menu.price}
                    item_id={menu.item_id}
                    table_no={tableNo}
                  />
                ))}
            </div>
          </React.Fragment>
        ))}
      </div>
      <MenuFooter />
    </React.Fragment>
  );
};

export default MenuPage;
