// frontend/src/store/actions.js

// ---- Action Type Constants ----
export const SET_USER_TOKEN = 'SET_USER_TOKEN';
export const LOGOUT = 'LOGOUT';
export const SET_EMPLOYEES = 'SET_EMPLOYEES';
export const ADD_EMPLOYEE = 'ADD_EMPLOYEE';
export const UPDATE_EMPLOYEE = 'UPDATE_EMPLOYEE';
export const DELETE_EMPLOYEE = 'DELETE_EMPLOYEE';

// ---- Action Creators (functions that return action objects) ----
export const setUserToken = (token) => ({
  type: SET_USER_TOKEN,
  payload: token,
});
export const logout = () => ({ type: LOGOUT });
export const setEmployees = (list) => ({ type: SET_EMPLOYEES, payload: list });
export const addEmployee = (emp) => ({ type: ADD_EMPLOYEE, payload: emp });
export const updateEmployee = (emp) => ({
  type: UPDATE_EMPLOYEE,
  payload: emp,
});
export const deleteEmployee = (id) => ({ type: DELETE_EMPLOYEE, payload: id });
