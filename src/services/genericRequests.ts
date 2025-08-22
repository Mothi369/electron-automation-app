import axios from "axios";
import { COOKIE_KEY_AT } from "../utils/constants";
import { sessionProvider } from "../utils/methods";
export const baseURL = import.meta.env.VITE_REACT_APP_API_URL;

export interface IAxiosError {
  response?: {
    data?: {
      message?: string;
      errors?: string;
      error?: string;
    };
  };
}

export const baseQuery = axios.create({
  baseURL,
});

baseQuery.interceptors.request.use(
  async (config) => {
    const accessToken = sessionProvider.getSession(
      COOKIE_KEY_AT
    ) as unknown as {
      token: string;
    };

    if (accessToken?.token) {
      config.headers.Authorization = `Bearer ${accessToken?.token}`;
    }
 
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

export async function postAPI(url: string, data: any) {
  const response = (await baseQuery.post(url, data)) as any;
  return response?.data;
}

export async function putAPI(url: string, data?: any) {
  const response = (await baseQuery.put(url, data)) as any;
  return response?.data;
}

export async function patchAPI(url: string, data?: any) {
  const response = (await baseQuery.patch(url, data)) as any;
  return response?.data;
}

export async function getAPI(url: string) {
  const response = (await baseQuery.get(url)) as any;
  return response?.data;
}

export async function deleteAPI(url: string) {
  const response = (await baseQuery.delete(url)) as any;
  return response?.data;
}
