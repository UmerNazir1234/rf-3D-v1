import { useState, useEffect } from "react";

export const useInput = (initialValue = "", options = {}) => {
  const initial = options.persist
    ? window.localStorage.getItem(options.persist)
    : initialValue;

  const [value, setValue] = useState(initial);

  useEffect(() => {
    if (options.persist) {
      window.localStorage.setItem(options.persist, value);
    }
  }, [value, options.persist]);

  return {
    value,
    isValid: value && value.trim() !== "",
    bind: {
      onChange: e => setValue(e.target.value),
      value
    },
    setValue: value => setValue(value),
    clear: () => setValue(""),
    reset: () => setValue(initialValue)
  };
};
