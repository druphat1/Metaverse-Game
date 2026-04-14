import express from "express";


const app = express();

app.use("api/v1",Router);
app.listen(process.env.PORT || 3000)