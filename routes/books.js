const express = require("express");

const books = require("../data/books.json");    

const router = express.Router();

router.get("/", (req, res) => {
  res.status(200).json({
    message: "Books List",
    books: books,
  });
});
//  Route to get all books


router.get("/:id", (req, res) => {
  try {
    const { id } = req.params;
    console.log("Received ID:", id);

    const book = books.books.find((each) => each.id === Number(id));
    if (!book) {
      return res.status(404).json({ success: false, message: `Book is not found with id: ${id}` });
    }

    res.status(200).json({ success: true, data: book });
  } catch (err) {
    console.error("Error:", err);
    res.status(500).json({ success: false, message: "Internal Server Error" });
  }
});

const fs = require("fs");
const path = require("path");

router.post("/", (req,res) => {
  try {
    const { id, title, author, year } = req.body;

  
    if (!id || !title || !author || !year) {
      return res.status(400).json({
        success: false,
        message: "Please provide required fields",
      });
    }

    const bookExist = books.books.find((each) => each.id === Number(id));
    if (bookExist) {
      return res.status(400).json({
        success: false,
        message: "Book already exists",
      });
    }


    books.books.push({
      id: Number(id),
      title,
      author,
      year,
    });

    const filePath = path.join(__dirname, "../data/books.json");
    fs.writeFileSync(filePath, JSON.stringify(books, null, 2), "utf8");

    res.status(201).json({
      success: true,
      message: "Book created successfully and updated in file",
    });
  } catch (err) {
    console.error("Error:", err);
    res.status(500).json({
      success: false,
      message: "Internal Server Error",
      error: err.message,
    });
  }
});

router.get("/issued/for-users" , (req,res) => {
  const userWithIssuedBook = users.filter((each) => {
    if(each.issuedBook) {
      return each;
    }
  })

  const issuedBooks = []; //doubt
  userWithIssuedBook.forEach((each) => {
    const book = books.find((book) => book.id === each.issuedBook);

    book.issuedBy = each.name;
    book.issuedDate = each.issuedDate;
    book.returnDate = ECDH.returnDate;

    issuedBooks.push(book)
  });

  if(!issuedBooks === 0){
    return res.status(404).json({
      success: false,
      message: "book is issued",
    });
  }
})



module.exports = router;