const axios = require("axios");

const Parser = require("rss-parser");

const parser = new Parser();

async function fetchNews() {

    let allArticles = [];

    // SOURCE 1 — NEWSAPI

    const news = await axios.get(
        "https://newsapi.org/v2/top-headlines?country=us&apiKey=fa4807e07a134cccb4e01edb9e7ca580"
    );

    const apiArticles =
        news.data.articles.map(article => ({

            title: article.title,

            description: article.description,

            content: article.content,

            url: article.url,

            source: "NewsAPI"
        }));

    // SOURCE 2 — RSS FEED

    const rssFeed = await parser.parseURL(
        "https://rss.nytimes.com/services/xml/rss/nyt/HomePage.xml"
    );

    const rssArticles =
        rssFeed.items.map(item => ({

            title: item.title,

            description: item.contentSnippet,

            content: item.contentSnippet,

            url: item.link,

            source: "NYTimes RSS"
        }));

    allArticles = [
        ...apiArticles,
        ...rssArticles
    ];

    return allArticles;
}

module.exports = fetchNews;
