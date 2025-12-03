import {useEffect, useState} from "react";

export function useDidMount() {
  const [state, setState] = useState(false)
  useEffect(() => {
    setState(true)
  }, []);
  return state
}