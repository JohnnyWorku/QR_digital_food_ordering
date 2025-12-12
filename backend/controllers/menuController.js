// Built-in modules
const url = require("url");

// Custom modules
const menuService = require("./../Services/menuService");

exports.getAllItems = async (req, res) => {
  try {
    const items = await menuService.getAllItems();
    res.status(200).json({
      message: "All Items",
      items: items,
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to get items.",
      error: error,
    });
  }
};

exports.getItemById = async (req, res) => {
  try {
    const { query } = url.parse(req.url, true);
    const item_id = +query.item_id;
    const item = await menuService.getItemById(item_id);
    res.status(200).json({
      message: `Item with id:${item_id}`,
      data: {
        item: item,
      },
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to create item.",
      error: error,
    });
  }
};

exports.getItemsByCornerId = async (req, res) => {
  try {
    const { query } = url.parse(req.url, true);
    const corner_id = +query.corner_id;
    const items = await menuService.getItemsByCornerId(corner_id);
    res.status(200).json({
      message: `Items with corner_id:${corner_id}`,
      data: {
        items: items,
      },
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to create item.",
      error: error,
    });
  }
};

exports.createItem = async (req, res) => {
  try {
    const { corner_id, division_id, item_name, price, item_image_url } =
      req.body;
    await menuService.createItem(
      corner_id,
      division_id,
      item_name,
      price,
      item_image_url
    );
    res.status(201).json({
      message: "Item created successfully.",
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to create item.",
      error: error,
    });
  }
};

exports.updateItem = async (req, res) => {
  try {
    const { query } = url.parse(req.url, true);
    const item_id = +query.item_id;
    const { corner_id, division_id, item_name, price, item_image_url } =
      req.body;
    await menuService.updateItem(
      corner_id,
      division_id,
      item_name,
      price,
      item_image_url,
      item_id
    );
    res.status(200).json({
      message: "Item updated successfully.",
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to update item.",
      error: error,
    });
  }
};

exports.deleteItem = async (req, res) => {
  try {
    const { query } = url.parse(req.url, true);
    const item_id = +query.item_id;
    await menuService.deleteItem(item_id);
    res.status(200).json({
      message: "Item deleted successfully.",
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to delete item.",
      error: error,
    });
  }
};
