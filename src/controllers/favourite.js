const Favourite = require("../models/favourite");

const mongoose = require("mongoose");

//to get all books on the home page
const getFavourite = async (req, res) => {
  try {
    // ⚡ Bolt: Added .lean() for performance optimization
    // .lean() tells Mongoose to return plain JavaScript objects instead of
    // full Mongoose documents, reducing memory footprint and speeding up execution
    // for read-only endpoints.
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
