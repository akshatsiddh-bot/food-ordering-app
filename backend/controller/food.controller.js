import Food from "../models/Food.model.js"; //name,description,price,image,category

// add food
export const addFood = async (req, res) => {
  try {
    const { name, description, price, category } = req.body;
    const image = req.file ? req.file.filename : req.body.image;

    const food = new Food({
      name,
      description,
      price,
      image,
      category,
    });

    await food.save();
    res
      .status(201)
      .json({ message: "Food added successfully", food, success: true });
  } catch (err) {
    res.status(500).json({ message: "Error adding food", error: err });
  }
};

//show food list
export const listFood = async (req, res) => {
  try {
    const foods = await Food.find({});
    res.status(200).json({ data: foods, success: true });
  } catch (err) {
    res.status(500).json({ message: "Error fetching food list", error: err });
  }
};

//remove food
export const removeFood = async (req, res) => {
  try {
    await Food.findByIdAndDelete(req.body.id);
    res
      .status(200)
      .json({ message: "Food removed successfully", success: true });
  } catch (err) {
    res.status(500).json({ message: "Error removing food", error: err });
  }
};
