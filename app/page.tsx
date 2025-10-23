// app/page.tsx
'use client'; // Pastikan ini ada jika Anda menggunakan Hooks atau interaktivitas klien di App Router

import React, { useState } from 'react';
import HomePage from "./form.jsx/register";
import HomePageTSX from "./form.tsx/register";

export default function Page() {
  const [selectedForm, setSelectedForm] = useState<'jsx' | 'tsx' | null>(null);

  const handleSelectForm = (formType: 'jsx' | 'tsx') => {
    setSelectedForm(formType);
  };

  const handleReset = () => {
    setSelectedForm(null);
  };

  return (
    <div style={{ fontFamily: 'Arial, sans-serif', padding: '40px', maxWidth: '800px', margin: '0 auto', backgroundColor: '#f0f2f5', borderRadius: '12px', boxShadow: '0 4px 15px rgba(0,0,0,0.1)' }}>
      <h1 style={{ color: '#333', textAlign: 'center', marginBottom: '30px' }}>
        🚀 Selamat Datang di Halaman Utama Next.js Anda!
      </h1>

      <p style={{ textAlign: 'center', fontSize: '1.1em', color: '#555', marginBottom: '40px' }}>
        Pilih jenis komponen form yang ingin Anda tampilkan:
      </p>

      {!selectedForm ? (
        <div style={{ display: 'flex', justifyContent: 'center', gap: '20px' }}>
          <button
            onClick={() => handleSelectForm('jsx')}
            style={{
              padding: '15px 30px',
              fontSize: '1.2em',
              fontWeight: 'bold',
              borderRadius: '10px',
              border: '2px solid #4CAF50',
              backgroundColor: '#4CAF50',
              color: 'white',
              cursor: 'pointer',
              transition: 'all 0.3s ease',
              boxShadow: '0 4px 8px rgba(0, 128, 0, 0.2)'
            }}
            onMouseOver={(e) => (e.currentTarget.style.backgroundColor = '#45a049')}
            onMouseOut={(e) => (e.currentTarget.style.backgroundColor = '#4CAF50')}
          >
            Tampilkan Form JSX
          </button>

          <button
            onClick={() => handleSelectForm('tsx')}
            style={{
              padding: '15px 30px',
              fontSize: '1.2em',
              fontWeight: 'bold',
              borderRadius: '10px',
              border: '2px solid #2196F3',
              backgroundColor: '#2196F3',
              color: 'white',
              cursor: 'pointer',
              transition: 'all 0.3s ease',
              boxShadow: '0 4px 8px rgba(33, 150, 243, 0.2)'
            }}
            onMouseOver={(e) => (e.currentTarget.style.backgroundColor = '#1976d2')}
            onMouseOut={(e) => (e.currentTarget.style.backgroundColor = '#2196F3')}
          >
            Tampilkan Form TSX
          </button>
        </div>
      ) : (
        <div style={{ marginTop: '30px' }}>
          {selectedForm === 'jsx' && <HomePage />}
          {selectedForm === 'tsx' && <HomePageTSX />}

          <button
            onClick={handleReset}
            style={{
              display: 'block',
              margin: '30px auto 0',
              padding: '10px 20px',
              fontSize: '1em',
              borderRadius: '8px',
              border: '1px solid #f44336',
              backgroundColor: '#f44336',
              color: 'white',
              cursor: 'pointer',
              transition: 'all 0.3s ease',
              boxShadow: '0 2px 5px rgba(244, 67, 54, 0.2)'
            }}
            onMouseOver={(e) => (e.currentTarget.style.backgroundColor = '#d32f2f')}
            onMouseOut={(e) => (e.currentTarget.style.backgroundColor = '#f44336')}
          >
            Pilih Ulang
          </button>
        </div>
      )}

      <p style={{ textAlign: 'center', marginTop: '50px', fontSize: '0.9em', color: '#888' }}>
        Powered by Next.js & React
      </p>
    </div>
  );
}