import axios from 'axios';

import {
  APPLICATION_APPROVE_FAIL,
  APPLICATION_APPROVE_REQUEST,
  APPLICATION_APPROVE_SUCCESS,
  APPLICATION_DECLINE_FAIL,
  APPLICATION_DECLINE_REQUEST,
  APPLICATION_DECLINE_SUCCESS,
  APPLICATION_LIST_FAIL,
  APPLICATION_LIST_REQUEST,
  APPLICATION_LIST_SUCCESS,
  APPLICATION_SUBMIT_FAIL,
  APPLICATION_SUBMIT_REQUEST,
  APPLICATION_SUBMIT_SUCCESS,
} from '../constants/applicationConstants';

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

const getConfig = (getState) => {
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

export const submitSellerApplication = () => async (dispatch, getState) => {
  try {
    dispatch({ type: APPLICATION_SUBMIT_REQUEST });

    const { data } = await axios.post('/api/v1/applications/apply/', {}, getConfig(getState));

    dispatch({ type: APPLICATION_SUBMIT_SUCCESS, payload: data });
  } catch (error) {
    dispatch({ type: APPLICATION_SUBMIT_FAIL, payload: getErrorMessage(error) });
  }
};

export const listApplications = () => async (dispatch, getState) => {
  try {
    dispatch({ type: APPLICATION_LIST_REQUEST });

    const { data } = await axios.get('/api/v1/applications/list/', getConfig(getState));

    dispatch({ type: APPLICATION_LIST_SUCCESS, payload: data });
  } catch (error) {
    dispatch({ type: APPLICATION_LIST_FAIL, payload: getErrorMessage(error) });
  }
};

export const approveApplication = (id, merchantId) => async (dispatch, getState) => {
  try {
    dispatch({ type: APPLICATION_APPROVE_REQUEST });

    const { data } = await axios.put(
      `/api/v1/applications/${id}/approve/`,
      { merchant_id: merchantId },
      getConfig(getState)
    );

    dispatch({ type: APPLICATION_APPROVE_SUCCESS, payload: data });
  } catch (error) {
    dispatch({ type: APPLICATION_APPROVE_FAIL, payload: getErrorMessage(error) });
  }
};

export const declineApplication = (id, declineReason) => async (dispatch, getState) => {
  try {
    dispatch({ type: APPLICATION_DECLINE_REQUEST });

    const { data } = await axios.put(
      `/api/v1/applications/${id}/decline/`,
      { decline_reason: declineReason },
      getConfig(getState)
    );

    dispatch({ type: APPLICATION_DECLINE_SUCCESS, payload: data });
  } catch (error) {
    dispatch({ type: APPLICATION_DECLINE_FAIL, payload: getErrorMessage(error) });
  }
};