const mongoose = require("mongoose");

const articleSchema = new mongoose.Schema({

    title: String,

    description: String,

    content: String,

    url: String,

    source: String,

    summary: String,

    topic: String
});

module.exports = mongoose.model(
    "Article",
    articleSchema
);