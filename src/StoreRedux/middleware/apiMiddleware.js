// middleware/apiMiddleware.js
import axios from 'axios';
import * as API from '../constants/actionTypes';
import { jwtDecode } from 'jwt-decode';

const apiMiddleware = ({ dispatch }) => (next) => (action) => {
    next(action);

    if (action.type === API.API) {
        const { url, method, data, onSuccess, onError, label, headers, params } = action.payload;
        const dataOrParams = ['GET', 'DELETE'].includes(method) ? 'params' : 'data';

        // Pre-checks (handle asynchronously)
        preApiCallCheck({ url, method, params })
            .then(() => {
                const token = sessionStorage.getItem('token');
                if (token) {
                    const decoded = jwtDecode(token);
                    const currentTime = Math.floor(Date.now() / 1000);
                    if (decoded.exp < currentTime) {
                        dispatch({ type: 'LOGOUT' });
                        dispatch(API.setLoading(params?.page, params?.loading, false))
                        dispatch(API.showNotification({ type: 'error', message: "Token has expired" }));
                        return;
                    }
                }

                return axios({
                    url,
                    method,
                    [dataOrParams]: data,
                    headers: headers || {},
                    params: params,
                });
            })
            .then((response) => {

                if (response?.data?.success) {
                    dispatch(onSuccess(response?.data));
                } else {
                    if (response) {
                        dispatch(onError(response?.data));
                    }

                }
            })
            .catch((error) => {
                dispatch(onError({ message: error?.message, ...params }));
            });
    }
};

// Pre-check function for API calls
const preApiCallCheck = async ({ url, method, params }) => {
    // Check URL validity
    if (!url || typeof url !== 'string') {
        throw new Error('Invalid API URL.');
    }

    // Validate method
    const validMethods = ['GET', 'POST', 'PUT', 'DELETE'];
    if (!validMethods.includes(method)) {
        throw new Error('Invalid HTTP method.');
    }

    // Validate params for GET and DELETE methods
    if (['GET', 'DELETE'].includes(method) && params) {
        if (typeof params !== 'object') {
            throw new Error('Params must be an object for GET/DELETE requests.');
        }
    }
};

export default apiMiddleware;