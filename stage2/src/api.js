const BASE_URL = "http://4.224.186.213/evaluation-service";

export async function getNotifications(token) {
  const res = await fetch(`${BASE_URL}/notifications`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  const data = await res.json();
  return data.notifications;
}