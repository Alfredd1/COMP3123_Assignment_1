import apiClient from './apiClient.js';

export async function loginRequest({ email, password }) {
  try {
    const res = await apiClient.post('/api/v1/user/login', {
      email,
      password,
    });
    return res.data;
    /* res.data ->
      status: 'success',
      token,
      data: {
        user: userObj,
      }
     */
  } catch (error) {
    throw new Error(
      error.response?.data?.message || error.message || 'Unable to login',
    );
  }
}

export async function signupRequest({ username, email, password }) {
  try {
    const res = await apiClient.post('/api/v1/user/signup', {
      username,
      email,
      password,
    });
    return res.data;
  } catch (error) {
    throw new Error(
      error.response?.data?.message || error.message || 'Unable to Sign up',
    );
  }
}
