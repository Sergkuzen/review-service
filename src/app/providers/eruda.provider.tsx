'use client';
import {PropsWithChildren, useEffect} from 'react';

export const ErudaProvider = ({ children }: PropsWithChildren) => {
  useEffect(() => {
    if (process.env.NODE_ENV === 'development') {
      import('eruda')
        .then((eruda) => eruda.default.init())
        .catch(console.error);
    }
  }, []);

  return <>{children}</>;
};