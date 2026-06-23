import axios from "axios";

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL;

const getConfig = (auth = true) => ({
  headers: {
    "Content-Type": "application/json",
    ...(auth &&
      localStorage.getItem("access") && {
        Authorization: `Bearer ${localStorage.getItem("access")}`,
      }),
  },
});

export const apiHandler = async (url, method, data = null, auth = true) => {
  try {
    const response = await axios({
      method,
      url: `${BASE_URL}${url}`,
      data,
      ...getConfig(auth),
    });

    return response.data;
  } catch (error) {
    throw error.message;
  }
};
