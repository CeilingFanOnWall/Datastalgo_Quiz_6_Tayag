import { createStore, combineReducers, applyMiddleware } from 'redux';
import thunk from 'redux-thunk';
import { composeWithDevTools } from 'redux-devtools-extension';

// Import reducers (to be implemented)
// import userReducer from './reducers/userReducer';
// import serviceReducer from './reducers/serviceReducer';
// ...

const rootReducer = combineReducers({
  // user: userReducer,
  // service: serviceReducer,
  // ...
});

const middleware = [thunk];

const store = createStore(
  rootReducer,
  composeWithDevTools(applyMiddleware(...middleware))
);

export default store;
