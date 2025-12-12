import axios from 'axios';
import playerData from '../data/player.json';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

export async function fetchPlayer() {
  try {
  if (!API_BASE_URL) {
    return new Promise((resolve) => setTimeout(() => resolve(playerData), 150));
  }
  const res = await axios.get(`${API_BASE_URL}/player`);
  return res.data;
  } catch (error) {
    console.error('Failed to fetch player data from API, using fallback data:', error);
    // Fallback to local data if API fails
    return playerData;
  }
}
