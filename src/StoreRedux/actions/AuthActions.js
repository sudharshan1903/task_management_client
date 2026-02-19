import * as ActionTypes from '../constants/actionTypes';
import { loginSuccess, loginFailure, registerSuccess, registerFailure } from "../constants/actionTypes";

const login = (credentials) => {

  return {
    type: ActionTypes.API,
    payload: {
      url: `${import.meta.env.VITE_BASE_URL}/auth/login`,
      method: 'POST',
      data: credentials,
      onSuccess: (data) => {
        return (dispatch) => {
          dispatch(loginSuccess(data));
        };
      },
      onError: (error) => {
        console.log(error, "error");
        return (dispatch) => {
          dispatch(loginFailure({ error: error }));
        };
      },
      label: 'LOGIN',
      headers: {
        'Content-Type': 'application/json'
      }
    },
  }
};

const register = (credentials) => {

  return {
    type: ActionTypes.API,
    payload: {
      url: `${import.meta.env.VITE_BASE_URL}/auth/signup`,
      method: 'POST',
      data: credentials,
      onSuccess: (data) => {
        return (dispatch) => {
          dispatch(registerSuccess(data));
        };
      },
      onError: (error) => {
        console.log(error, "error");
        return (dispatch) => {
          dispatch(registerFailure({ error: error }));
        };
      },
      label: 'REGISTER',
      headers: {
        'Content-Type': 'application/json'
      }
    },
  }
};

export { login, register }