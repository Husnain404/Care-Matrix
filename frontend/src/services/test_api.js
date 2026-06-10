// src/services/test_api.js
import axios from 'axios';
const BASE = 'http://localhost:3000/api/tests';

export default {
  getAll:    ()     => axios.get(BASE),
  getById:   id     => axios.get(`${BASE}/${id}`),
  // …
};

// import axios from 'axios';

// const testApi = axios.create({

//   baseURL: 'http://localhost:3000/api/tests',
// });

// export default testApi;