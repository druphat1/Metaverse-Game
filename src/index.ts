
import e = require("express");
import client from "@repo/db";
const express = require("express");
const app = express();
app.use("api/v1",e.Router);
app.listen(process.env.PORT || 3000)

