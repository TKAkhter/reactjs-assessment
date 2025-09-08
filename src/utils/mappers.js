import { getRandomDate } from "./utils";

export const mapProjects = (projects, users, localOverride = []) => {
  const usersById = Object.fromEntries(users.map((u) => [u.id, u]));
  const statuses = ["active", "pending", "completed"];

  let mappedProjects = projects.map((p) => {
    const owner = usersById[(p.id % users.length) + 1] || users[0];
    const status = statuses[p.id % statuses.length];

    return {
      id: p.id,
      title: p.title,
      description: p.body,
      owner: owner ? owner.name : "Unknown",
      ownerId: owner ? owner.id : null,
      status,
      createdAt: getRandomDate(),
    };
  });

  if (localOverride && localOverride.length > 0) {
    const localById = Object.fromEntries(localOverride.map((p) => [String(p.id), p]));
    mappedProjects = mappedProjects.map((p) =>
      localById[String(p.id)] ? { ...p, ...localById[String(p.id)] } : p
    );
    const onlyLocal = localOverride.filter(
      (p) => !projects.some((api) => String(api.id) === String(p.id))
    );

    return [...onlyLocal, ...mappedProjects];
  }

  return mappedProjects;
};
