// frontend/src/store/reducer.js
import {
  SET_USER_TOKEN,
  LOGOUT,
  SET_EMPLOYEES,
  ADD_EMPLOYEE,
  UPDATE_EMPLOYEE,
  DELETE_EMPLOYEE,
} from './actions';

// (0) Initial State
const initialState = {
  token: localStorage.getItem('jwt_token') || null,
  employees: [],
};

// (2) Reducer — never mutates state, always returns a new object
export default function reducer(state = initialState, action) {
  switch (action.type) {
    case SET_USER_TOKEN:
      return { ...state, token: action.payload };

    case LOGOUT:
      return { ...state, token: null };

    case SET_EMPLOYEES:
      return { ...state, employees: action.payload };

    case ADD_EMPLOYEE:
      return { ...state, employees: [...state.employees, action.payload] };

    case UPDATE_EMPLOYEE:
      return {
        ...state,
        employees: state.employees.map((emp) =>
          emp._id === action.payload._id ? action.payload : emp,
        ),
      };

    case DELETE_EMPLOYEE:
      return {
        ...state,
        employees: state.employees.filter((emp) => emp._id !== action.payload),
      };

    default:
      return state;
  }
}
