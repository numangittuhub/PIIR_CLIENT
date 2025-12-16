// client/src/main.jsx
import React from 'react'
import ReactDOM from 'react-dom/client'  // ← এই লাইনটা যোগ করো
import { QueryClientProvider } from "@tanstack/react-query";
import { queryClient } from "./lib/queryClient.js";  // যদি TanStack Query ব্যবহার করো
import App from './App.jsx'
import './index.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <QueryClientProvider client={queryClient}>
      <App />
    </QueryClientProvider>
  </React.StrictMode>
)