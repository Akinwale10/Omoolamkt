import React from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App';
import { StoreProvider } from './context/StoreContext';
import './index.css';

class StoreErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { error: null };
  }
  static getDerivedStateFromError(error) {
    return { error };
  }
  componentDidCatch(error, info) {
    console.error('Omoola storefront render failure:', error, info?.componentStack);
  }
  render() {
    if (this.state.error) {
      return (
        <main style={{ minHeight: '100vh', display: 'grid', placeItems: 'center', padding: 24, background: '#f8f4fb', fontFamily: 'Roboto, Arial, sans-serif' }}>
          <section style={{ width: 'min(100%, 560px)', padding: 30, borderRadius: 20, background: '#fff', boxShadow: '0 18px 60px rgba(50,16,91,.12)', textAlign: 'center' }}>
            <div style={{ width: 54, height: 54, margin: '0 auto 18px', display: 'grid', placeItems: 'center', borderRadius: 16, background: '#32105b', color: '#fff', fontSize: 25, fontWeight: 800 }}>O</div>
            <h1 style={{ color: '#32105b', fontSize: 25, margin: '0 0 10px' }}>We’re refreshing the store</h1>
            <p style={{ color: '#6e6278', lineHeight: 1.7 }}>A page component could not load. Please reload the store. If this continues, contact Omoola Supermarket and share the diagnostic message below.</p>
            <button onClick={() => window.location.reload()} style={{ border: 0, borderRadius: 10, padding: '13px 22px', background: '#f28b35', color: '#fff', fontWeight: 700, cursor: 'pointer' }}>Reload store</button>
            <details style={{ marginTop: 20, textAlign: 'left', color: '#786b80', fontSize: 12 }}>
              <summary>Technical details</summary>
              <pre style={{ whiteSpace: 'pre-wrap', overflowWrap: 'anywhere' }}>{String(this.state.error?.message || this.state.error)}</pre>
            </details>
          </section>
        </main>
      );
    }
    return this.props.children;
  }
}

const root = createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <StoreErrorBoundary>
      <BrowserRouter>
        <StoreProvider>
          <App />
        </StoreProvider>
      </BrowserRouter>
    </StoreErrorBoundary>
  </React.StrictMode>
);
