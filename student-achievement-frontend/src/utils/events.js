export const getEvents = () => {
  try {
    return JSON.parse(localStorage.getItem("events")) || [];
  } catch (error) {
    console.error("Error parsing events:", error);
    return [];
  }
};

export const saveEvents = (events) => {
  localStorage.setItem("events", JSON.stringify(events));
};