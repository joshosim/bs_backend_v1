const Favourite = require("../models/favourite");

const mongoose = require("mongoose");

//to get all books on the home page
const getFavourite = async (req, res) => {
  try {
    // ⚡ Bolt: Using .lean() to return plain JS objects instead of heavy Mongoose documents
    // This improves performance by reducing memory overhead and execution time for read-only queries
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
