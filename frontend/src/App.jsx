//Frontend main component

import { useEffect, useState }
from "react";

import "./App.css";

import NewsCard
from "./components/NewsCard";


function App() {

    const [articles, setArticles]
        = useState([]);

    const [loading, setLoading]
        = useState(true);


    const API_URL =
        "http://localhost:5000/api";


    // LOAD ALL NEWS

    async function loadAllNews() {

        setLoading(true);

        const response = await fetch(
            `${API_URL}/digest`
        );

        const data = await response.json();

        setArticles(data);

        setLoading(false);
    }


    // LOAD TOPIC

    async function loadTopic(topic) {

        setLoading(true);

        const response = await fetch(
            `${API_URL}/topic/${topic}`
        );

        const data = await response.json();

        setArticles(data);

        setLoading(false);
    }


    // RUN ON START

    useEffect(() => {

        loadAllNews();

    }, []);


    return (

        <div className="app">

            {/* HERO SECTION */}

            <div className="hero">

                <h1>
                    AI News Digest
                </h1>

                <p>
                    Multi-source smart news aggregation
                    platform powered by React,
                    Node.js and MongoDB.
                </p>

            </div>


            {/* FILTER BUTTONS */}

            <div className="buttons">

                <button
                    onClick={loadAllNews}
                >
                    All
                </button>

                <button
                    onClick={() =>
                        loadTopic("Politics")
                    }
                >
                    Politics
                </button>

                <button
                    onClick={() =>
                        loadTopic("Sports")
                    }
                >
                    Sports
                </button>

                <button
                    onClick={() =>
                        loadTopic("Technology")
                    }
                >
                    Technology
                </button>

                <button
                    onClick={() =>
                        loadTopic("General")
                    }
                >
                    General
                </button>

            </div>


            {/* NEWS SECTION */}

            {
                loading ? (

                    <div className="loading">
                        Loading latest news...
                    </div>

                ) : (

                    <div className="news-container">

                        {
                            articles.map(article => (

                                <NewsCard
                                    key={article._id}
                                    article={article}
                                />
                            ))
                        }

                    </div>
                )
            }

        </div>
    );
}

export default App;