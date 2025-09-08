import axios from "axios";
import { getRandomDate, getRandomStatus } from "../utils/utils";

export const fetchProjects = async () => {
  try {
    // Remove params to support mock pagination
    // const { data } = await axios.get('https://jsonplaceholder.typicode.com/posts', {
    //     params: { _page: page + 1, _limit: pageSize },
    // })
    const { data } = await axios.get("https://jsonplaceholder.typicode.com/posts");

    return { all: data };
  } catch (error) {
    console.error("Error fetching projects:", error);
    throw error;
  }
};

export async function fetchProjectById(id) {
  const { data } = await axios.get(`https://jsonplaceholder.typicode.com/posts/${id}`);

  const user = await fetchUserById(data.id);

  return {
    id: data.id,
    title: data.title,
    description: data.body,
    owner: user[0].name,
    status: getRandomStatus(),
    createdAt: getRandomDate(),
  };
}

export const fetchUsers = async () => {
  try {
    const { data } = await axios.get("https://jsonplaceholder.typicode.com/users");
    return data;
  } catch (error) {
    console.error("Error fetching users:", error);
    throw error;
  }
};

export const fetchUserById = async (id) => {
  try {
    const { data } = await axios.get("https://jsonplaceholder.typicode.com/users", {
      params: { id },
    });
    return data;
  } catch (error) {
    console.error("Error fetching users:", error);
    throw error;
  }
};
