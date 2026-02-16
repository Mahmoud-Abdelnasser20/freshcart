"use client";

import { AppStore, createStore, PreLoadedState } from "@/src/store/store";
import { ReactNode, useRef } from "react";
import { Provider } from "react-redux";
import { Bounce, ToastContainer } from "react-toastify";

type ProviderProps = {
  children: ReactNode;
  preLoadedState: PreLoadedState;
};

export default function Providers({ children, preLoadedState }: ProviderProps) {
  const storeRef = useRef<null|AppStore>(null);

  if(!storeRef.current){
    storeRef.current = createStore(preLoadedState);
  }

  return (
    <>
      <Provider store={storeRef.current}>
        {children}
        <ToastContainer
          position="top-right"
          autoClose={5000}
          hideProgressBar={false}
          newestOnTop={false}
          closeOnClick={false}
          rtl={false}
          pauseOnFocusLoss
          draggable
          pauseOnHover
          theme="light"
          transition={Bounce}
        />
      </Provider>
    </>
  );
}
