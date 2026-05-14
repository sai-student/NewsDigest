function detectTopic(title) {

    title = title.toLowerCase();

    const words = title.split(" ");

    // SPORTS

    if (
        words.includes("cricket") ||
        words.includes("football") ||
        words.includes("soccer") ||
        words.includes("basketball") ||
        words.includes("tennis") ||
        words.includes("ipl") ||
        words.includes("fifa")
    ) {
        return "Sports";
    }

    // POLITICS

    if (
        words.includes("trump") ||
        words.includes("election") ||
        words.includes("government") ||
        words.includes("president") ||
        words.includes("senate") ||
        words.includes("iran")
    ) {
        return "Politics";
    }

    // TECHNOLOGY

    if (
        words.includes("ai") ||
        words.includes("openai") ||
        words.includes("technology") ||
        words.includes("google") ||
        words.includes("microsoft")
    ) {
        return "Technology";
    }

    return "General";
}

module.exports = detectTopic;