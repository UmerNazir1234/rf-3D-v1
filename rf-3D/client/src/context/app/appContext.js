import React, { createContext, useReducer } from 'react';
import userReducer from './appReducer';
import * as types from './appActionTypes';

const initialAppState = {
  id: '',
  title: '',
  showInitialView: false,
  isDirty: false,
  notification: {
    error: false,
    message: ''
  },
  initialView: {
    north: 0,
    pitch: 0
  },
  scenes: [],
  selectedScene: '',
};

export const AppContext = createContext(initialAppState);

export const AppProvider = ({ children }) => {
  const [state, dispatch] = useReducer(userReducer, initialAppState);

  const setNotification = (error,message) => {
    dispatch({
      type: types.SET_NOTIFICATION,
      payload: {error,message}
    });
  };

  const setScenes = (scenes) => {
    dispatch({
      type: types.SET_SCENES,
      payload: scenes
    })
  }

  const changeSelectedScene = (scene) => {
    console.log("Scene to change")
    dispatch({
      type: types.CHANGE_SELECTED_SCENE,
      payload: scene
    })
  }

  const setId = (id) => {
    dispatch({
      type: types.SET_ID,
      payload: id
    })
  }

  const changeIsDirty = (value) => {
    dispatch({
      type: types.CHANGE_IS_DIRTY,
      payload: value
    })
  }

  const changeInitialView = (value) => {
    dispatch({
      type: types.CHANGE_INITIAL_VIEW,
      payload: value
    })
  }

  const changeShowInitialView = (value) => {
    dispatch({
      type: types.CHANGE_SHOW_INITIAL_VIEW,
      payload: value
    })
  }

  const changeTitle = (title) => {
    dispatch({
      type: types.CHANGE_TITLE,
      payload: title
    })
  }

  return (
    <AppContext.Provider
      value={{
        state,
        setNotification,
        changeInitialView,
        changeShowInitialView,
        setScenes,
        changeSelectedScene,
        changeTitle,
        setId,
        changeIsDirty
      }}
    >
      {children}
    </AppContext.Provider>
  );
};
