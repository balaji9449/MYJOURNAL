import axios from "axios";
import { API_BASE } from "./config";

export const getMood = async (text) => {
    return axios.post(`${API_BASE}/mood/mood-detect`, { text });
};
