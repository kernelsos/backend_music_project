const express = require("express")
const cookieParser = require("cookie-parser")
const app = express();
require("dotenv").config();
app.use(express.json());
app.use(cookieParser());






module.exports = app