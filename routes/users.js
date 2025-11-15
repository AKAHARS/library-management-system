
const express = require("express");
const users = require("../data/users.json");

const router = express.Router();

router.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    data: users,
  });
});

router.get("/:id", (req, res) => {
  const { id } = req.params;
  const user = users.find((each) => each.id === id);

  if (!user) {
    return res.status(404).json({
      success: false,
      message: `User not found for id: ${id}`,
    });
  }

  res.status(200).json({
    success: true,
    data: user,
  });
});

router.post("/", (req, res) => {
  const { id, name, surname, email, subscriptionType, subscription } = req.body;

  if (!id || !name || !surname || !email || !subscriptionType || !subscription) {
    return res.status(400).json({
      success: false,
      message: "Please provide all the required fields",
    });
  }

  const existingUser = users.find((each) => each.id === id);
  if (existingUser) {
    return res.status(400).json({
      success: false,
      message: `User already exists with id: ${id}`,
    });
  }

  users.push({ id, name, surname, email, subscriptionType, subscription });
  res.status(201).json({
    success: true,
    message: "User Created Successfully",
  });
});

router.put("/:id", (req, res) => { // to update user details i am using put method
  const { id } = req.params;
  const data = req.body;
  const user = users.find((each) => each.id === id);
  if (!user) {
    return res.status(404).json({
      success: false,
      message: `User not found for id: ${id}`,
    });
  }

  const updatedUser = users.map((each) => {
    if(each.id === id ){
        return {
            ...each,
            ...data,
        }
    }
    return each;
  })

  res.status(200).json({
    success: true,
    data : updatedUser,
    message: `User updated successfully for id: ${id}`,
  });
});


router.delete('/:id', (req,res) => { // for deleting user details
    const {id} = req.params;
    const user = users.find((each) => each.id === id);

    if(!user){
        return res.status(404).json({
            success: false,
            message: `User not found for id: ${id}`,
        })
    }
    const updatedUser = users.filter((each) => each.id !== id);

    res.status(200).json({
        success: true,
        data: updatedUser,
        message: `User deleted successfully for id: ${id}`,
    })

})




module.exports = router;