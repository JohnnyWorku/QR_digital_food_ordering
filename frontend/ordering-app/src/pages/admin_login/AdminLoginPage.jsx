import React from "react";
import LoginHeader from "../../components/login/header/LoginHeader";
import LoginMain from "../../components/login/main/LoginMain";
import LoginFooter from "../../components/login/footer/LoginFooter";

const AdminLoginPage = () => {
  return (
    <React.Fragment>
      <LoginHeader />
      <LoginMain />
      <LoginFooter />
    </React.Fragment>
  );
};

export default AdminLoginPage;
