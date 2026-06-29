const express = require("express");
const methodOverride = require("method-override");

const app = express();

app.set("view engine", "ejs");

app.use(express.urlencoded({ extended: true }));
app.use(methodOverride("_method"));
app.use(express.static("public"));

const userRoutes = require("./routes/userRoutes");

app.use("/", userRoutes);

app.listen(3000, () => {
    console.log("Server Running");
});