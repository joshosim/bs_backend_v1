const Favourite = require("../models/favourite");

const mongoose = require("mongoose");

//to get all books on the home page
const getFavourite = async (req, res) => {
  try {
    // ⚡ Bolt: Adding .lean() to Mongoose queries for read-only operations.
    // This skips instantiating full Mongoose documents, reducing memory usage and improving query execution time.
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
