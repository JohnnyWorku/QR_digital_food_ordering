import React, { useState } from "react";
import axios from "axios";

const CreateItem = () => {
  const [formData, setFormData] = useState({
    corner_id: "",
    division_id: "",
    item_name: "",
    price: "",
    item_image_url: "",
  });

  const handleChange = (e) => {
    const { id, value } = e.target;
    setFormData({ ...formData, [id]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post(
        "http://localhost:5000/api/v1/menu",
        formData
      );
      alert("Item created successfully!");
    } catch (error) {
      console.error("Error creating item:", error);
      alert("Failed to create item. Please try again.");
    }
  };

  return (
    <div
      className="d-flex justify-content-center align-items-center"
      style={{ height: "100vh", marginTop: "50px" }}
    >
      <form
        onSubmit={handleSubmit} // Add the submit handler
        style={{
          width: "400px",
          backgroundColor: "#f8f9fa",
          boxShadow: "0px 4px 8px rgba(0, 0, 0, 0.1)",
          padding: "20px",
          borderRadius: "5px",
          marginTop: "100px",
        }}
      >
        <h2>Create Item</h2>

        <div className="mb-3">
          <label htmlFor="corner_id" className="form-label">
            Corner ID
          </label>
          <input
            type="text"
            className="form-control"
            id="corner_id"
            value={formData.corner_id}
            onChange={handleChange} // Handle input changes
          />
        </div>

        <div className="mb-3">
          <label htmlFor="division_id" className="form-label">
            Division ID
          </label>
          <input
            type="text"
            className="form-control"
            id="division_id"
            value={formData.division_id}
            onChange={handleChange} // Handle input changes
          />
        </div>

        <div className="mb-3">
          <label htmlFor="item_name" className="form-label">
            Item Name
          </label>
          <input
            type="text"
            className="form-control"
            id="item_name"
            value={formData.item_name}
            onChange={handleChange} // Handle input changes
          />
        </div>

        <div className="mb-3">
          <label htmlFor="price" className="form-label">
            Price
          </label>
          <input
            type="number"
            className="form-control"
            id="price"
            min="0"
            step="0.01"
            value={formData.price}
            onChange={handleChange} // Handle input changes
          />
        </div>

        <div className="mb-3">
          <label htmlFor="item_image_url" className="form-label">
            Image URL Link
          </label>
          <input
            type="url"
            className="form-control"
            id="item_image_url"
            value={formData.item_image_url}
            onChange={handleChange} // Handle input changes
          />
        </div>

        <button type="submit" className="btn btn-primary">
          Create Item
        </button>
      </form>
    </div>
  );
};

export default CreateItem;
