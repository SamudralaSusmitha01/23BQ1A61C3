const Log = require("./logger");

async function test() {
    await Log(
        "backend",
        "info",
        "service",
        "Application started"
    );
}

test();