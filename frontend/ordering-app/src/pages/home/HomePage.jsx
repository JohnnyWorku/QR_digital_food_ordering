import React from "react";
import HomeHeader from "./../../components/home/header/HomeHeader";
import HomeMain from "../../components/home/main/HomeMain";
import HomeFooter from "./../../components/home/footer/HomeFooter";

const HomePage = () => {
  return (
    <React.Fragment>
      <HomeHeader />
      <HomeMain />
      <HomeFooter />
    </React.Fragment>
  );
};

export default HomePage;
