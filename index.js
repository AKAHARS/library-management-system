const express = require("express");

const usersRouter = require("./routes/users");
const booksRouter = require("./routes/books");

const app = express();


const Port = 4000;

app.use(express.json());

app.get("/", (req, res) => {
  res.status(200).json({
    message: "Home Page",
  });
});

app.use("/users", usersRouter); //  if anything usse /users then it will call usersRouter
app.use("/books", booksRouter); // if anything usse /books then it will call booksRouter



app.listen(Port, () => {
  console.log(`Server is running at http://localhost:${Port}`);
});
