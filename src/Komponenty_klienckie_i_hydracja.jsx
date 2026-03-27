import { useState } from "react";

export default function KomponentyKlienckie() {
  const [tab, setTab] = useState("client-components");
  const [count, setCount] = useState(0);
  const [email, setEmail] = useState('');
  const [emailError, setEmailError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const s = {
    container: { backgroundColor: '#f0f2f5', minHeight: '100vh', padding: '30px', fontFamily: 'system-ui, sans-serif' },
    h1: { fontSize: '28px', fontWeight: '700', color: '#1a1a2e', textAlign: 'center', marginBottom: '24px' },
    h2: { fontSize: '22px', fontWeight: '600', color: '#1a1a2e', marginBottom: '16px', marginTop: '20px' },
    tabs: { display: 'flex', gap: '8px', marginBottom: '20px', flexWrap: 'wrap' },
    tab: (active) => ({ padding: '10px 18px', border: 'none', borderRadius: '6px', cursor: 'pointer', fontWeight: active ? '600' : '400', background: active ? '#0d6efd' : '#fff', color: active ? '#fff' : '#333', boxShadow: '0 1px 3px rgba(0,0,0,0.1)' }),
    content: { background: 'white', padding: '28px', borderRadius: '8px', boxShadow: '0 2px 8px rgba(0,0,0,0.1)' },
    codeBlock: { backgroundColor: '#2d2d2d', color: '#f8f8f2', padding: '12px', borderRadius: '4px', fontSize: '11px', overflow: 'auto', marginTop: '12px', fontFamily: 'monospace', lineHeight: '1.4', maxHeight: '300px' },
    card: { border: '1px solid #ddd', padding: '16px', borderRadius: '6px', backgroundColor: '#f9f9f9', marginTop: '12px' },
    list: { marginLeft: '20px', marginTop: '12px' },
    listItem: { marginBottom: '8px', lineHeight: '1.6', fontSize: '13px', color: '#333' },
    demo: { padding: '20px', border: '2px solid #0d6efd', borderRadius: '8px', backgroundColor: '#f0f7ff', marginTop: '16px' },
    button: { padding: '8px 16px', marginRight: '8px', marginBottom: '8px', border: 'none', borderRadius: '4px', cursor: 'pointer', fontWeight: '500', background: '#0d6efd', color: '#fff' },
    input: { padding: '8px 12px', borderRadius: '4px', border: '1px solid #ddd', fontFamily: 'system-ui', marginBottom: '8px', width: '100%', maxWidth: '300px', boxSizing: 'border-box' },
    error: { color: '#e74c3c', fontSize: '12px', marginBottom: '8px', marginTop: '4px' },
    success: { color: '#27ae60', fontSize: '12px', marginBottom: '8px', marginTop: '4px' },
  };

  const handleCounterIncrement = () => setCount(count + 1);
  const handleCounterDecrement = () => setCount(count - 1);
  const handleCounterReset = () => setCount(0);

  const handleEmailSubmit = (e) => {
    e.preventDefault();

    if (!email.includes('@')) {
      setEmailError('Email musi zawierać @');
      setSubmitted(false);
      return;
    }

    setEmailError('');
    setSubmitted(true);
  };

  const renderClientComponents = () => (
    <div style={s.content}>
      <h2 style={s.h2}>Client Components — 'use client'</h2>

      <div style={{ fontSize: '13px', color: '#666', lineHeight: '1.6', marginBottom: '16px' }}>
        Client Components to komponenty renderowane w <strong>przeglądarce</strong>. Aby je utworzyć, dodaj dyrektywę <code style={{ backgroundColor: '#f0f0f0', padding: '2px 6px' }}>'use client'</code> na górze pliku.
      </div>

      <div style={s.codeBlock}>
{`'use client'; // Wskazuje, że to Client Component

import { useState } from 'react';

export default function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>Increment</button>
    </div>
  );
}`}
      </div>

      <h3 style={{ fontSize: '14px', fontWeight: '600', marginBottom: '12px', color: '#1a1a2e', marginTop: '20px' }}>Wszystkie hooks działają</h3>

      <div style={s.codeBlock}>
{`'use client';
import { useState, useEffect, useReducer, useContext } from 'react';

export default function Component() {
  const [count, setCount] = useState(0);      // ✓ OK
  const [data, setData] = useState(null);

  useEffect(() => {                            // ✓ OK
    fetch('/api/data').then(r => r.json()).then(setData);
  }, []);

  const handleClick = () => {                  // ✓ OK
    console.log('clicked');
  };

  return <button onClick={handleClick}>{count}</button>;
}`}
      </div>

      <div style={{ marginTop: '16px', padding: '12px', backgroundColor: '#e8f5e9', borderLeft: '4px solid #4caf50', borderRadius: '4px' }}>
        <strong style={{ color: '#2e7d32' }}>✓ Możesz używać:</strong> useState, useEffect, event handlers, localStorage, window, document
      </div>
    </div>
  );

  const renderHydration = () => (
    <div style={s.content}>
      <h2 style={s.h2}>Hydration — Proces interaktywności</h2>

      <div style={{ fontSize: '13px', color: '#666', lineHeight: '1.6', marginBottom: '16px' }}>
        Hydration to proces, w którym React "przyczepia" event listenery i interaktywność do HTML wysłanego przez serwer.
      </div>

      <h3 style={{ fontSize: '14px', fontWeight: '600', marginBottom: '12px', color: '#1a1a2e' }}>Przepływ hydration</h3>

      <div style={s.codeBlock}>
{`1. Serwer wysyła HTML (statyczny, bez JS)
   <button>Kliknięcia: 0</button>

   ↓

2. Przeglądarka wyświetla HTML (szybko!)
   [Przycisk widoczny, ale jeszcze nie działa]

   ↓

3. JavaScript z przeglądarki się ładuje
   [Poczekaj trochę...]

   ↓

4. React "przyczepia" event listenery (hydration)
   [React czyta HTML i dodaje onClick handler]

   ↓

5. Komponenty stają się interaktywne
   [Teraz przycisk faktycznie działa]`}
      </div>

      <h3 style={{ fontSize: '14px', fontWeight: '600', marginBottom: '12px', color: '#1a1a2e', marginTop: '20px' }}>Praktyczny przykład</h3>

      <div style={s.codeBlock}>
{`// app/page.tsx — Server Component
import Counter from './counter'; // Client Component

export default function Page() {
  return (
    <div>
      <h1>Moja strona</h1>
      <Counter />
    </div>
  );
}

// app/counter.tsx — Client Component
'use client';
import { useState } from 'react';

export default function Counter() {
  const [count, setCount] = useState(0);
  return (
    <button onClick={() => setCount(count + 1)}>
      Kliknięcia: {count}
    </button>
  );
}`}
      </div>

      <div style={{ marginTop: '16px', padding: '12px', backgroundColor: '#e3f2fd', borderLeft: '4px solid #2196f3', borderRadius: '4px' }}>
        <strong style={{ color: '#1976d2' }}>💡 Hydration dzieje się automatycznie</strong> — React sam wie, co zrobić!
      </div>
    </div>
  );

  const renderGranica = () => (
    <div style={s.content}>
      <h2 style={s.h2}>Granica między Serwerem a Klientem</h2>

      <div style={{ fontSize: '13px', color: '#666', lineHeight: '1.6', marginBottom: '16px' }}>
        Możesz mieszać Server i Client Components, ale musisz zrozumieć granice.
      </div>

      <h3 style={{ fontSize: '14px', fontWeight: '600', marginBottom: '12px', color: '#1a1a2e' }}>Reguła hierarchii</h3>

      <div style={s.codeBlock}>
{`✓ Server Component
    ↓
    ├─→ Server Component (OK)
    └─→ Client Component (OK)
         ↓
         ├─→ Server Component (❌ BŁĄD - bezpośrednio!)
         └─→ Client Component (OK)`}
      </div>

      <h3 style={{ fontSize: '14px', fontWeight: '600', marginBottom: '12px', color: '#1a1a2e', marginTop: '20px' }}>Błąd: Server Component w Client Component</h3>

      <div style={s.codeBlock}>
{`// ❌ BŁĄD
'use client';
import ServerComponent from './server'; // Server Component

export default function Client() {
  return <ServerComponent />; // ❌ Nie działa!
}`}
      </div>

      <h3 style={{ fontSize: '14px', fontWeight: '600', marginBottom: '12px', color: '#1a1a2e', marginTop: '20px' }}>Rozwiązanie: Prop passing</h3>

      <div style={s.codeBlock}>
{`// ✅ POPRAWNIE
// app/page.tsx — Server Component
import Client from './client';
import Server from './server';

export default function Page() {
  return (
    <Client>
      <Server /> {/* ✓ Server wewnątrz jako children */}
    </Client>
  );
}

// app/client.tsx
'use client';

export default function Client({ children }) {
  return <div>{children}</div>;
}

// app/server.tsx
export default function Server() {
  return <div>Server content</div>;
}`}
      </div>
    </div>
  );

  const renderDemos = () => (
    <div style={s.content}>
      <h2 style={s.h2}>Demo — Client Components</h2>

      <h3 style={{ fontSize: '14px', fontWeight: '600', marginBottom: '12px', color: '#1a1a2e' }}>1. Licznik (useState)</h3>

      <div style={s.demo}>
        <p style={{ marginBottom: '12px', fontSize: '14px', fontWeight: '500' }}>Licznik: <strong style={{ color: '#0d6efd', fontSize: '16px' }}>{count}</strong></p>
        <button style={s.button} onClick={handleCounterIncrement}>+1</button>
        <button style={s.button} onClick={handleCounterDecrement}>-1</button>
        <button style={s.button} onClick={handleCounterReset}>Reset</button>
        <div style={{ marginTop: '12px', fontSize: '12px', color: '#666' }}>
          To jest Client Component — useState działa!
        </div>
      </div>

      <h3 style={{ fontSize: '14px', fontWeight: '600', marginBottom: '12px', color: '#1a1a2e', marginTop: '24px' }}>2. Formularz (walidacja)</h3>

      <div style={s.demo}>
        <form onSubmit={handleEmailSubmit}>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Twój email"
            style={s.input}
          />
          {emailError && <div style={s.error}>{emailError}</div>}
          {submitted && <div style={s.success}>✓ Email przesłany!</div>}
          <button type="submit" style={s.button}>Submit</button>
        </form>
        <div style={{ marginTop: '12px', fontSize: '12px', color: '#666' }}>
          To jest Client Component — event handlery i walidacja działają!
        </div>
      </div>

      <div style={{ marginTop: '24px', padding: '12px', backgroundColor: '#fff3cd', borderLeft: '4px solid #ffc107', borderRadius: '4px' }}>
        <strong style={{ color: '#856404' }}>Uwaga:</strong> Oba demo są Client Components, dlatego mogą mieć event handlers i useState.
      </div>
    </div>
  );

  return (
    <div style={s.container}>
      <h1 style={s.h1}>Komponenty klienckie i hydration</h1>

      <div style={s.tabs}>
        <button style={s.tab(tab === "client-components")} onClick={() => setTab("client-components")}>
          Client Components
        </button>
        <button style={s.tab(tab === "hydration")} onClick={() => setTab("hydration")}>
          Hydration
        </button>
        <button style={s.tab(tab === "granica")} onClick={() => setTab("granica")}>
          Granica Server/Client
        </button>
        <button style={s.tab(tab === "demos")} onClick={() => setTab("demos")}>
          Demo
        </button>
      </div>

      {tab === "client-components" && renderClientComponents()}
      {tab === "hydration" && renderHydration()}
      {tab === "granica" && renderGranica()}
      {tab === "demos" && renderDemos()}
    </div>
  );
}
