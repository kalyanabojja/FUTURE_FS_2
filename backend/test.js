console.log("step 1");
const express = require("express");
console.log("step 2");

const app = express();

app.listen(5000, () => {
  console.log("Server running on port 5000");
});