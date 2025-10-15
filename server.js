const express = require("express");
const app = express();
const port = 4000;
const router = require("./routes/userRoutes");
const employeesRouter = require("./routes/employeesRoutes");



app.use(express.json());  
app.use(express.urlencoded({ extended: true }));
// app.use(router);

app.use("/employees",employeesRouter);

app.listen(port, () => {
  console.log(`Server đang chạy ở cổng ${port}`);
});
