import axios from 'axios';

const API_BASE_URL = 'http://localhost:3000';

const homeApi = axios.create({
    baseURL: `${API_BASE_URL}/api/home`,
    headers: {
        'Content-Type': 'application/json',
    },
});

export const launchBiomini = async () => {
    try {
        const response = await homeApi.get('/launch-biomini');
        return response.data;
    } catch (error) {
        console.error('Error launching biomini:', error);
        throw error;
    }
};

export default homeApi;