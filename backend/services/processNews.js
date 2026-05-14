const fetchNews = require("./fetchNews");

const summarize =
    require("../utils/summarize");

const detectTopic =
    require("../utils/cluster");

const Article =
    require("../models/Article");

async function processNews() {

    const articles = await fetchNews();

    await Article.deleteMany({});

    for (let article of articles) {

        const summary =
            summarize(article.content);

        const topic =
            detectTopic(article.title);

        await Article.create({

            ...article,

            summary,

            topic
        });
    }

    console.log("News Saved");
}

module.exports = processNews;