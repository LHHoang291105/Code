const express = require("express");
const router = express.Router();

router.get('/Hoang',(req, res) => {
  res.send("Hoang dep trai");
});

module.exports = router;