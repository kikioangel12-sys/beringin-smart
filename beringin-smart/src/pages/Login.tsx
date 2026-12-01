import React, { useState } from 'react';
import {
  IonContent,
  IonPage,
  IonInput,
  IonButton,
  IonItem,
  IonLabel,
  IonCard,
  IonCardContent,
  IonToast,
} from '@ionic/react';
import { useNavigate } from 'react-router-dom';
import API from '../services/api';

const Login: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const navigate = useNavigate();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');

    try {
      const response = await API.post('/login', { email, password });

      localStorage.setItem('token', response.data.token);
      localStorage.setItem('role', response.data.user.role);
      localStorage.setItem('user', JSON.stringify(response.data.user));

      navigate('/home');
      window.location.reload();
    } catch (error: any) {
      console.error('Login Error:', error);

      if (error.response?.data?.message) {
        setErrorMessage(error.response.data.message);
      } else {
        setErrorMessage('Gagal terhubung ke server Laravel!');
      }
    }
  };

  return (
    <IonPage>
      <IonContent
        fullscreen
        style={{
          '--background': 'linear-gradient(135deg, #fff0f5 0%, #ffffff 55%, #ffe4ef 100%)',
        } as React.CSSProperties}
      >
        <div
          style={{
            minHeight: '100%',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            padding: '24px 16px',
            boxSizing: 'border-box',
          }}
        >
          <IonCard
            style={{
              width: '100%',
              maxWidth: '420px',
              margin: '0',
              borderRadius: '24px',
              boxShadow: '0 12px 40px rgba(214, 80, 130, 0.13)',
              background: '#ffffff',
              overflow: 'hidden',
            }}
          >
            <IonCardContent style={{ padding: '32px 28px' }}>
              {/* Logo dan nama aplikasi */}
              <div style={{ textAlign: 'center', marginBottom: '30px' }}>
                <div
                  style={{
                    width: '82px',
                    height: '82px',
                    borderRadius: '26px',
                    background: 'linear-gradient(135deg, #f7a8c4, #e96b9b)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    margin: '0 auto 15px',
                    boxShadow: '0 8px 20px rgba(233, 107, 155, 0.25)',
                  }}
                >
                  <svg
                    width="48"
                    height="48"
                    viewBox="0 0 48 48"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M39 7C21 7 10 15 10 28C10 35 15 40 22 40C35 40 41 24 39 7Z"
                      fill="white"
                    />
                    <path
                      d="M8 42C15 29 23 21 34 14"
                      stroke="#E96B9B"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                    />
                  </svg>
                </div>

                <h1
                  style={{
                    fontSize: '27px',
                    fontWeight: '800',
                    color: '#c94f82',
                    margin: '0 0 8px',
                  }}
                >
                  Beringin Smart
                </h1>

                <p
                  style={{
                    color: '#99909a',
                    fontSize: '14px',
                    margin: '0',
                  }}
                >
                  Layanan Pengaduan Masyarakat
                </p>
              </div>

              {/* Judul login */}
              <div style={{ marginBottom: '22px' }}>
                <h2
                  style={{
                    fontSize: '21px',
                    color: '#39313a',
                    fontWeight: '700',
                    margin: '0 0 7px',
                  }}
                >
                  Selamat Datang!
                </h2>
                <p style={{ color: '#99909a', fontSize: '14px', margin: '0' }}>
                  Silakan masuk ke akun Anda
                </p>
              </div>

              {/* Form login */}
              <form onSubmit={handleLogin}>
                <div style={{ marginBottom: '18px' }}>
                  <IonLabel
                    style={{
                      display: 'block',
                      color: '#514650',
                      fontWeight: '600',
                      fontSize: '14px',
                      marginBottom: '9px',
                    }}
                  >
                    Email
                  </IonLabel>

                  <IonItem
                    lines="none"
                    style={{
                      '--background': '#fff5f8',
                      '--border-radius': '13px',
                      '--padding-start': '14px',
                      '--inner-padding-end': '14px',
                      border: '1px solid #f5d6e2',
                      borderRadius: '13px',
                    }}
                  >
                    <IonInput
                      type="email"
                      value={email}
                      onIonInput={(e) => setEmail(e.detail.value || '')}
                      placeholder="Masukkan email Anda"
                      required
                    />
                  </IonItem>
                </div>

                <div style={{ marginBottom: '25px' }}>
                  <IonLabel
                    style={{
                      display: 'block',
                      color: '#514650',
                      fontWeight: '600',
                      fontSize: '14px',
                      marginBottom: '9px',
                    }}
                  >
                    Password
                  </IonLabel>

                  <IonItem
                    lines="none"
                    style={{
                      '--background': '#fff5f8',
                      '--border-radius': '13px',
                      '--padding-start': '14px',
                      '--inner-padding-end': '14px',
                      border: '1px solid #f5d6e2',
                      borderRadius: '13px',
                    }}
                  >
                    <IonInput
                      type="password"
                      value={password}
                      onIonInput={(e) => setPassword(e.detail.value || '')}
                      placeholder="Masukkan password Anda"
                      required
                    />
                  </IonItem>
                </div>

                <IonButton
                  expand="block"
                  type="submit"
                  style={{
                    '--background': 'linear-gradient(135deg, #f29abb, #df5e91)',
                    '--background-hover': '#d94f87',
                    '--border-radius': '14px',
                    '--box-shadow': '0 7px 16px rgba(223, 94, 145, 0.25)',
                    height: '50px',
                    fontSize: '15px',
                    fontWeight: '700',
                    letterSpacing: '1px',
                    margin: '0',
                  }}
                >
                  MASUK
                </IonButton>
              </form>

              <p
                style={{
                  textAlign: 'center',
                  color: '#b0a5ad',
                  fontSize: '12px',
                  margin: '27px 0 0',
                }}
              >
                © 2026 Beringin Smart
              </p>
            </IonCardContent>
          </IonCard>
        </div>

        <IonToast
          isOpen={!!errorMessage}
          onDidDismiss={() => setErrorMessage('')}
          message={errorMessage}
          duration={3000}
          color="danger"
        />
      </IonContent>
    </IonPage>
  );
};

export default Login;
