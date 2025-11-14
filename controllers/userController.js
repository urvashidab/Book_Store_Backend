import BookStore from "../models/userModel.js";

// @desc to create a new book
// @route POST/api/books
// @accesss Public
export const createBook = async (req, res) => {
  try {
    const { title, author, publishYear } = req.body;
    if (!title || !author || !publishYear) {
      res.status(400);
      throw new Error(`Please provide title, author, and publishYear`);
    }
    const book = await BookStore.create(req.body);
    res.status(201).json({ message: `book data is created`, book });
  } catch (err) {
    res
      .status(res.statusCode === 200 ? 500 : res.statusCode)
      .json({ message: err.message });
  }
};

// @desc get all books data
// @route Get/api/books
// @access Public

export const getBooks = async (req, res) => {
  try {
    const books = await BookStore.find();
    res.status(200).json(books);
  } catch (err) {
    res.status(500).json({ message: `Error while fetching bood data`, err });
  }
};

// @desc to get single book search by Id
// @route Get/api/books/:id
// @acess Public

export const getBookById = async (req, res) => {
  try {
    const book = await BookStore.findById(req.params.id);
    if (!book) {
      res.status(404);
      throw new Error(`Book not found`);
    }
    res.status(200).json({ book });
  } catch (err) {
    res
      .status(res.statusCode === 200 ? 500 : res.statusCode)
      .json({ message: err.message });
  }
};

// @desc Update entire Book data
// @route Put/api/books/:id
// @access Public

export const updateBook = async (req, res) => {
  try {
    const { title, author, publishYear } = req.body;

    const updatedBook = await BookStore.findByIdAndUpdate(
      req.params.id,
      { title, author, publishYear },
      { new: true, runValidators: true }
    );

    if (!updatedBook) {
      return res.status(404).json({ message: "Book not found" });
    }

    res.status(200).json({
      message: "Book updated successfully",
      updatedBook,
    });
  } catch (err) {
    res.status(500).json({
      message: "Error while updating book data",
      error: err.message,
    });
  }
};

// @desc update partially (PATCH)
// @route Patch/api/books/:id
// @access Public

// export const patchUpdateBook = async (req, res) => {
//   try {
//     const
//   }
//   catch (err) {
//     res
//       .status(res.statusCode === 200 ? 500 : res.statusCode)
//       .json({ message: err.message });
//   }
// };

// @desc delete book data
// @route Delete/api/books/:id
// @access Public

export const deleteBook = async (req, res) => {
  try {
    const book = await BookStore.findByIdAndDelete(req.params.id);
    if (!book) {
      res.status(404);
      throw new Error(`Page not found`);
    }

    res.status(200).json({ message: `data is deleted successfully` });
  } catch (err) {
    res
      .status(res.statusCode === 200 ? 500 : res.statusCode)
      .json({ message: err.message });
  }
};
