import React from "react";
import AdminHeader from "./../../components/admin/header/AdminHeader";
import CreateItem from "../../components/admin/main/createItem";
import AdminFooter from "../../components/admin/footer/AdminFooter";

const AdminPage = () => {
  return (
    <React.Fragment>
      <AdminHeader />
      <CreateItem />
      <AdminFooter />
    </React.Fragment>
  );
};

export default AdminPage;
