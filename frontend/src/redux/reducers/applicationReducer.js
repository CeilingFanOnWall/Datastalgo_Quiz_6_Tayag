import {
  APPLICATION_APPROVE_FAIL,
  APPLICATION_APPROVE_REQUEST,
  APPLICATION_APPROVE_RESET,
  APPLICATION_APPROVE_SUCCESS,
  APPLICATION_DECLINE_FAIL,
  APPLICATION_DECLINE_REQUEST,
  APPLICATION_DECLINE_RESET,
  APPLICATION_DECLINE_SUCCESS,
  APPLICATION_LIST_FAIL,
  APPLICATION_LIST_REQUEST,
  APPLICATION_LIST_RESET,
  APPLICATION_LIST_SUCCESS,
  APPLICATION_SUBMIT_FAIL,
  APPLICATION_SUBMIT_REQUEST,
  APPLICATION_SUBMIT_RESET,
  APPLICATION_SUBMIT_SUCCESS,
} from '../constants/applicationConstants';

export const applicationSubmitReducer = (state = {}, action) => {
  switch (action.type) {
    case APPLICATION_SUBMIT_REQUEST:
      return { loading: true };
    case APPLICATION_SUBMIT_SUCCESS:
      return { loading: false, success: true, application: action.payload };
    case APPLICATION_SUBMIT_FAIL:
      return { loading: false, error: action.payload };
    case APPLICATION_SUBMIT_RESET:
      return {};
    default:
      return state;
  }
};

export const applicationListReducer = (state = { applications: [] }, action) => {
  switch (action.type) {
    case APPLICATION_LIST_REQUEST:
      return { loading: true, applications: [] };
    case APPLICATION_LIST_SUCCESS:
      return { loading: false, applications: action.payload };
    case APPLICATION_LIST_FAIL:
      return { loading: false, error: action.payload, applications: [] };
    case APPLICATION_LIST_RESET:
      return { applications: [] };
    default:
      return state;
  }
};

export const applicationApproveReducer = (state = {}, action) => {
  switch (action.type) {
    case APPLICATION_APPROVE_REQUEST:
      return { loading: true };
    case APPLICATION_APPROVE_SUCCESS:
      return { loading: false, success: true };
    case APPLICATION_APPROVE_FAIL:
      return { loading: false, error: action.payload };
    case APPLICATION_APPROVE_RESET:
      return {};
    default:
      return state;
  }
};

export const applicationDeclineReducer = (state = {}, action) => {
  switch (action.type) {
    case APPLICATION_DECLINE_REQUEST:
      return { loading: true };
    case APPLICATION_DECLINE_SUCCESS:
      return { loading: false, success: true };
    case APPLICATION_DECLINE_FAIL:
      return { loading: false, error: action.payload };
    case APPLICATION_DECLINE_RESET:
      return {};
    default:
      return state;
  }
};