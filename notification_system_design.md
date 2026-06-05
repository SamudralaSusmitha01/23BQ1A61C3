# Notification System Design

## Priority Logic

Notifications are ranked according to:

1. Placement
2. Result
3. Event

Within the same notification type, newer notifications are given higher priority.

## Algorithm

1. Fetch notifications from API.
2. Assign priority values:

   * Placement = 3
   * Result = 2
   * Event = 1
3. Sort by priority.
4. If priorities are equal, sort by timestamp (latest first).
5. Return top 10 notifications.

## Time Complexity

Sorting:

* Time Complexity: O(n log n)
* Space Complexity: O(1)

## Optimization

For real-time systems, a Min Heap of size 10 can be maintained.

* Insert new notifications.
* Remove lowest-priority notification when size exceeds 10.
* Complexity per insertion: O(log 10).

This avoids sorting the complete dataset repeatedly.
