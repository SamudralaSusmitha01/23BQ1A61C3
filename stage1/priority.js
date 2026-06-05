const getNotifications = require("./notifications");

const priorityMap = {
    Placement: 3,
    Result: 2,
    Event: 1
};

async function getTopNotifications() {

    const notifications = await getNotifications();

    notifications.sort((a, b) => {

        const priorityDiff =
            priorityMap[b.Type] - priorityMap[a.Type];

        if (priorityDiff !== 0)
            return priorityDiff;

        return new Date(b.Timestamp) -
               new Date(a.Timestamp);
    });

    return notifications.slice(0, 10);
}

module.exports = getTopNotifications;