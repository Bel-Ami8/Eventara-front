import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { QueryClientProvider } from '@tanstack/react-query'
import { ReactQueryDevtools } from '@tanstack/react-query-devtools'
import { BrowserRouter } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import queryClient from './services/queryClient.js'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* active la navigation  react routern doit enveloppertoute l'app sans lui useParams() useNavigate() ne fonctionnent pas */}
    <BrowserRouter>
    {/*met le queryclient à disposition de toutes l'app sans lui useQuery() et useMutation()ne fonctionnent pas , provider = fournisseur, donc fournis queryclient à toute l'application*/}
      <QueryClientProvider client={queryClient}>
        {/*composant racine qui contient toutes les routes */}
        <App />
        {/* necessaire pour afficher les notifications */}
        <Toaster 
          position='top-right' 
          toastOptions={{
            //4 secondes d'affichage
            duration: 4000,
            success: {
              style: {
                background: '#1A1A1A',
                color: '#FFFFFF'
              },
            },
            error: {
              style: {
                background: '#E87722',
                color: '#FFFFFF',
              },
            },
          }}/>
          {/* outil de debug react query visible uniquement en mode developpement */}
          {import.meta.env.DEV && <ReactQueryDevtools initialIsOpen= {false} /> }
      </QueryClientProvider>
    </BrowserRouter>
  </StrictMode>,
)
