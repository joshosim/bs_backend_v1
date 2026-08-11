const Favourite = require("../models/favourite");

const mongoose = require("mongoose");

//to get all books on the home page
const getFavourite = async (req, res) => {
  try {
    // ⚡ Bolt: Using .lean() for faster query execution and reduced memory usage
    // Returns POJOs instead of heavy Mongoose documents since we only need to serialize to JSON
    const books = await Favourite.find({ favouriteId: true }).sort({
      createdAt: -1,
    }).lean();
    res.status(200).json(books);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error fetching books" });
  }
};

module.exports = {
  getFavourite,
};
