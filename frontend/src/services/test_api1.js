import axios from 'axios';

const testApi = axios.create({

  baseURL: 'http://localhost:3000/api/tests',
});

export default testApi;