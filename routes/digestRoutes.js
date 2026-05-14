const express = require("express");

const router = express.Router();

const Article =
    require("../models/Article");

const processNews =
    require("../services/processNews");


// FETCH NEWS

router.get("/fetch", async (req, res) => {

    await processNews();

    res.send("News fetched successfully");
});


// GET ALL NEWS

router.get("/digest", async (req, res) => {

    const data = await Article.find();

    res.json(data);
});


// GET TOPIC NEWS

router.get("/topic/:name", async (req, res) => {

    const topic = req.params.name;

    const data = await Article.find({
        topic: topic
    });

    res.json(data);
});

module.exports = router;