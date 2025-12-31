import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export interface UpdateRemarkRequest {
  remark: string;
}

export interface UpdateRemarkResponse {
  message: string;
}


export const fetchConfiguration = async (id: string): Promise<string[][]> => {
  try {
    const response = await api.get<string[][]>(`/api/configurations/${id}`);
    return response.data;
  } catch (error) {
    if (axios.isAxiosError(error)) {
      if (error.response?.status === 404) {
        throw new Error('Configuration not found');
      }
      throw new Error(error.response?.data?.error || 'Failed to fetch configuration');
    }
    throw new Error('An unexpected error occurred');
  }
};


export const updateRemark = async (
  id: string,
  remark: string
): Promise<UpdateRemarkResponse> => {
  try {
    const response = await api.put<UpdateRemarkResponse>(`/api/configurations/${id}`, {
      remark,
    });
    return response.data;
  } catch (error) {
    if (axios.isAxiosError(error)) {
      if (error.response?.status === 404) {
        throw new Error('Configuration not found');
      }
      if (error.response?.status === 400) {
        throw new Error(error.response.data?.error || 'Invalid request');
      }
      throw new Error(error.response?.data?.error || 'Failed to update remark');
    }
    throw new Error('An unexpected error occurred');
  }
};

