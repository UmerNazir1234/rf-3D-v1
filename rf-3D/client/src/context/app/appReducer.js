import * as types from './appActionTypes';

export default (state, action) => {
  switch (action.type) {
    case types.SET_ID:
      return {
        ...state,
        id: action.payload
      };
    case types.CHANGE_IS_DIRTY:
      return {
        ...state,
        isDirty: action.payload
      };
    case types.SET_NOTIFICATION:
      return {
        ...state,
        notification: {error:action.payload.error,message:action.payload.message}
      };
    case types.CHANGE_INITIAL_VIEW:
      console.log('Payload',action.payload)
      return {
        ...state,
        initialView: {...state.initialView,...action.payload}
      };
    case types.CHANGE_SHOW_INITIAL_VIEW:
      return {
        ...state,
        showInitialView: action.payload
      }
    case types.SET_SCENES:
      return {
        ...state,
        scenes: action.payload
      }
    case types.CHANGE_SELECTED_SCENE:
      return {
        ...state,
        selectedScene: action.payload
      }
    case types.CHANGE_TITLE:
      return {
        ...state,
        title: action.payload
      }
    default:
      return state;
  }
};
