import { createStore, combineReducers, applyMiddleware } from 'redux';
import { thunk } from 'redux-thunk';
import { composeWithDevTools } from '@redux-devtools/extension';
import {
  applicationApproveReducer,
  applicationDeclineReducer,
  applicationListReducer,
  applicationSubmitReducer,
} from './reducers/applicationReducer';
import {
  orderCreateReducer,
  orderHistoryReducer,
} from './reducers/orderReducer';
import {
  sellerServiceListReducer,
  serviceCreateReducer,
  serviceDeleteReducer,
  serviceDetailsReducer,
  serviceListReducer,
  serviceUpdateReducer,
} from './reducers/serviceReducer';
import {
  userDetailsReducer,
  userDeleteReducer,
  userListReducer,
  userLoginReducer,
  userRegisterReducer,
  userUpdateReducer,
} from './reducers/userReducer';

const rootReducer = combineReducers({
  userRegister: userRegisterReducer,
  userLogin: userLoginReducer,
  userDetails: userDetailsReducer,
  userList: userListReducer,
  userUpdate: userUpdateReducer,
  userDelete: userDeleteReducer,
  applicationSubmit: applicationSubmitReducer,
  applicationList: applicationListReducer,
  applicationApprove: applicationApproveReducer,
  applicationDecline: applicationDeclineReducer,
  serviceList: serviceListReducer,
  serviceDetails: serviceDetailsReducer,
  sellerServiceList: sellerServiceListReducer,
  serviceCreate: serviceCreateReducer,
  serviceUpdate: serviceUpdateReducer,
  serviceDelete: serviceDeleteReducer,
  orderCreate: orderCreateReducer,
  orderHistory: orderHistoryReducer,
});

const userInfoFromStorage = localStorage.getItem('userInfo')
  ? JSON.parse(localStorage.getItem('userInfo'))
  : null;

const initialState = {
  userLogin: { userInfo: userInfoFromStorage },
};

const middleware = [thunk];

const store = createStore(
  rootReducer,
  initialState,
  composeWithDevTools(applyMiddleware(...middleware))
);

export default store;
