const cron = require("node-cron");

const processNews =
    require("./services/processNews");

cron.schedule("*/30 * * * *", async () => {

    console.log("Fetching latest news...");

    await processNews();
});