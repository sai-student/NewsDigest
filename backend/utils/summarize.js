function summarize(text) {

    if (!text) return "";

    return text
        .split(".")
        .slice(0, 2)
        .join(".");
}

module.exports = summarize;