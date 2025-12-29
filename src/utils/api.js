import axios from "axios";

export const api = axios.create({
  baseURL: "/data.json" // This points to public/data.json
});