export const getRandomStatus = () =>
  ["active", "pending", "completed"][Math.floor(Math.random() * 3)];

export const getRandomDate = () =>
  new Date(Date.now() - Math.floor(Math.random() * 1000 * 60 * 60 * 24 * 365)).toISOString();
