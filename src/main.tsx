import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { BrowserRouter } from 'react-router-dom'
import { AuthProvider, CredentialsProvider, LoginModalProvider } from './contexts/index.ts'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <CredentialsProvider>
        <AuthProvider>
          <LoginModalProvider>
            <App />
          </LoginModalProvider>
        </AuthProvider>
      </CredentialsProvider>
    </BrowserRouter>
  </StrictMode>,
)
