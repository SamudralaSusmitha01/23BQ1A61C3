const getTopNotifications = require("./priority");
const Log = require("./logger");

async function main() {

    await Log(
        "backend",
        "info",
        "service",
        "Fetching notifications"
    );

    const top10 = await getTopNotifications();

    console.table(top10);

    await Log(
        "backend",
        "info",
        "service",
        "Top 10 notifications generated"
    );
}

main();