import axios from 'axios';
import { API_BASE_URL } from '../config';

export const fetchFinancingData = async () => {
  try {
    const response = await axios.get(`${API_BASE_URL}/api/financing`);
    return response.data;
  } catch (error) {
    console.error('获取融资数据失败:', {
      url: error.config?.url,
      status: error.response?.status,
      error: error.message
    });
    return [];
  }
};

export const fetchInstitutionData = async () => {
  try {
    const response = await axios.get(`${API_BASE_URL}/api/institution`);
    return response.data;
  } catch (error) {
    console.error('获取机构数据失败:', {
      url: error.config?.url,
      status: error.response?.status,
      error: error.message
    });
    return [];
  }
};

export const fetchOverseasData = async () => {
  try {
    const response = await axios.get(`${API_BASE_URL}/api/overseas`);
    return response.data;
  } catch (error) {
    console.error('获取海外数据失败:', {
      url: error.config?.url,
      status: error.response?.status,
      error: error.message
    });
    return [];
  }
};