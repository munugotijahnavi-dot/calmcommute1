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

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log("Server running on port " + PORT);
});
