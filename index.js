const express = require("express");
const { v4: uuidv4 } = require("uuid");
const app = express();
const port = process.env.PORT || 3000;

// Generate single UUID
app.get("/uuid", (req, res) => {
    res.json({ uuid: uuidv4() });
});

// Generate custom number of UUIDs
app.get("/uuid/many", (req, res) => {
    const count = Number(req.query.count) || 5; // default = 5
    const uuids = Array.from({ length: count }, () => uuidv4());
    res.json({ count, uuids });
});

app.listen(port, () => {
    console.log(`UUID API running at port ${port}`);
});