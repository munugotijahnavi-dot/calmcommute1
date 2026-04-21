const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(bodyParser.json());

app.use(express.static("public"));
app.use(express.static("views"));

let feedbacks = [];

app.post("/feedback", (req, res) => {

    const fb = {
        name: req.body.name,
        message: req.body.message
    }

    feedbacks.push(fb)

    res.json({ status: "saved" })
})

app.listen(3000, () => {
    console.log("Server running at http://localhost:3000")
})