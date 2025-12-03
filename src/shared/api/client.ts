import axios from "axios";
import {appConfig} from "@/shared/config/app";
import { setupCache } from "axios-cache-interceptor";

const apiClient = setupCache(
  axios.create({
    baseURL: appConfig.apiUrl,
    headers: {
      'Content-Type': 'multipart/form-data',
    }
  }),
  {
    ttl: 1000 * 60,
    interpretHeader: false,
  }
)

export { apiClient };