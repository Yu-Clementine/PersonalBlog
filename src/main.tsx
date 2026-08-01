
import React from 'react';
import { createRoot } from "react-dom/client";
import { LogtoProvider, LogtoConfig } from '@logto/react';
import App from "./app/App.tsx";
import "./styles/index.css";

const config: LogtoConfig = {
  endpoint: 'https://plpo9p.logto.app/',
  appId: 'kb5zi3pd6289f8aqlbftb',
};

createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <LogtoProvider config={config}>
      <App />
    </LogtoProvider>
  </React.StrictMode>,
);
  