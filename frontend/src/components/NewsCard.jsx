function NewsCard({ article }) {

    return (

        <div className="card">

            <div className="top-row">

                <span className="topic">
                    {article.topic}
                </span>

                <span className="source">
                    {article.source}
                </span>

            </div>


            <h2>
                {article.title}
            </h2>


            <p className="summary">
                {article.summary}
            </p>


            <a
                href={article.url}
                target="_blank"
                rel="noreferrer"
            >
                Read Full Article →
            </a>

        </div>
    );
}

export default NewsCard;