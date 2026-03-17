import axios from 'axios';

import {
  ORDER_CREATE_FAIL,
  ORDER_CREATE_REQUEST,
  ORDER_CREATE_SUCCESS,
  ORDER_HISTORY_FAIL,
  ORDER_HISTORY_REQUEST,
  ORDER_HISTORY_SUCCESS,
} from '../constants/orderConstants';

const getErrorMessage = (error) => {
  if (error.response?.data?.detail) {
    return error.response.data.detail;
  }

  if (typeof error.response?.data === 'string') {
    return error.response.data;
  }

  if (error.response?.data && typeof error.response.data === 'object') {
    return Object.values(error.response.data).flat().join(' ');
  }

  return error.message;
};

const getAuthConfig = (getState) => {
  const {
    userLogin: { userInfo },
  } = getState();

  return {
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${userInfo.access}`,
    },
  };
};

export const createOrder = (serviceId, paypalTransactionId) => async (dispatch, getState) => {
  try {
    dispatch({ type: ORDER_CREATE_REQUEST });

    const { data } = await axios.post(
      '/api/v1/orders/create/',
      {
        service: serviceId,
        paypal_transaction_id: paypalTransactionId,
      },
      getAuthConfig(getState)
    );

    dispatch({ type: ORDER_CREATE_SUCCESS, payload: data });
  } catch (error) {
    dispatch({ type: ORDER_CREATE_FAIL, payload: getErrorMessage(error) });
  }
};

export const getOrderHistory = () => async (dispatch, getState) => {
  try {
    dispatch({ type: ORDER_HISTORY_REQUEST });

    const { data } = await axios.get('/api/v1/orders/history/', getAuthConfig(getState));

    dispatch({ type: ORDER_HISTORY_SUCCESS, payload: data });
  } catch (error) {
    dispatch({ type: ORDER_HISTORY_FAIL, payload: getErrorMessage(error) });
  }
};