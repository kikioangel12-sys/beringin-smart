import React, { useContext, useState } from 'react';
import {
  IonContent,
  IonHeader,
  IonPage,
  IonTitle,
  IonToolbar,
  IonCard,
  IonCardContent,
  IonBadge,
  IonButton,
  IonIcon,
  IonButtons,
  IonBackButton,
  IonToast,
  IonSpinner,
} from '@ionic/react';

import {
  checkmarkCircleOutline,
  timeOutline,
  personOutline,
  calendarOutline,
} from 'ionicons/icons';

import { useParams } from 'react-router-dom';
import { LaporanContext } from '../context/LaporanContext';

const Detail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const idLaporan = id || '';

  const { getLaporanById, ubahStatusLaporan } =
    useContext(LaporanContext);

  const [loading, setLoading] = useState(false);
  const [showToast, setShowToast] = useState(false);
  const [toastMsg, setToastMsg] = useState('');

  const laporan = getLaporanById(idLaporan);
  const role = localStorage.getItem('role');

  const handleSelesai = async () => {
    if (!idLaporan) return;

    setLoading(true);
    const success = await ubahStatusLaporan(
      idLaporan,
      'Selesai'
    );
    setLoading(false);

    if (success) {
      setToastMsg('Status laporan berhasil diubah menjadi Selesai!');
    } else {
      setToastMsg('Gagal memperbarui status. Periksa koneksi backend!');
    }

    setShowToast(true);
  };

  if (!laporan) {
    return (
      <IonPage>
        <IonHeader>
          <IonToolbar
            style={{
              '--background': '#ec4899',
              '--color': '#ffffff',
            } as React.CSSProperties}
          >
            <IonButtons slot="start">
              <IonBackButton
                defaultHref="/home"
                text="KEMBALI"
                color="light"
              />
            </IonButtons>
            <IonTitle>Rincian Tiket Laporan</IonTitle>
          </IonToolbar>
        </IonHeader>

        <IonContent
          className="ion-padding ion-text-center"
          style={{ '--background': '#fff5f9' } as React.CSSProperties}
        >
          <p>Laporan tidak ditemukan.</p>
        </IonContent>
      </IonPage>
    );
  }

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar
          style={{
            '--background': '#ec4899',
            '--color': '#ffffff',
          } as React.CSSProperties}
        >
          <IonButtons slot="start">
            <IonBackButton
              defaultHref="/home"
              text="KEMBALI"
              color="light"
            />
          </IonButtons>

          <IonTitle style={{ fontWeight: 700 }}>
            Rincian Tiket Laporan
          </IonTitle>
        </IonToolbar>
      </IonHeader>

      <IonContent
        className="ion-padding"
        style={{ '--background': '#fff5f9' } as React.CSSProperties}
      >
        <div style={{ maxWidth: '600px', margin: '20px auto' }}>
          <IonCard
            style={{
              background: '#ffffff',
              borderRadius: '20px',
              boxShadow: '0 5px 20px rgba(236, 72, 153, 0.10)',
              margin: '0',
            }}
          >
            <IonCardContent className="ion-padding">
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  marginBottom: '12px',
                }}
              >
                <span
                  style={{
                    color: '#db2777',
                    fontWeight: 700,
                    fontSize: '0.95rem',
                  }}
                >
                  {laporan.kategori}
                </span>

                <IonBadge
                  style={{
                    padding: '7px 12px',
                    borderRadius: '20px',
                    background:
                      laporan.status === 'Selesai'
                        ? '#fce7f3'
                        : '#fff1f7',
                    color: '#be185d',
                    fontWeight: 700,
                  }}
                >
                  {laporan.status}
                </IonBadge>
              </div>

              <h1
                style={{
                  margin: '0 0 16px 0',
                  fontWeight: 800,
                  fontSize: '1.8rem',
                  color: '#831843',
                }}
              >
                {laporan.lokasi}
              </h1>

              <div
                style={{
                  color: '#6b5360',
                  fontSize: '0.9rem',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '10px',
                  marginBottom: '20px',
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                  }}
                >
                  <IonIcon
                    icon={personOutline}
                    style={{ color: '#db2777' }}
                  />
                  <span>
                    Pelapor: <strong>{laporan.nama}</strong>
                  </span>
                </div>

                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                  }}
                >
                  <IonIcon
                    icon={calendarOutline}
                    style={{ color: '#db2777' }}
                  />
                  <span>
                    Tanggal Masuk:{' '}
                    {laporan.created_at
                      ? new Date(laporan.created_at).toLocaleDateString('id-ID')
                      : '-'}
                  </span>
                </div>
              </div>

              <hr
                style={{
                  border: 'none',
                  borderTop: '1px solid #fce7f3',
                  margin: '16px 0',
                }}
              />

              <h4
                style={{
                  fontWeight: 700,
                  color: '#831843',
                  marginBottom: '8px',
                }}
              >
                Deskripsi Masalah:
              </h4>

              <div
                style={{
                  background: '#fff7fb',
                  padding: '14px',
                  borderRadius: '12px',
                  border: '1px solid #fbcfe8',
                  color: '#6b5360',
                  marginBottom: '24px',
                }}
              >
                {laporan.deskripsi}
              </div>

              {laporan.status === 'Selesai' ? (
                <div
                  style={{
                    textAlign: 'center',
                    padding: '14px',
                    background: '#fce7f3',
                    color: '#9d174d',
                    borderRadius: '12px',
                    fontWeight: 600,
                  }}
                >
                  <IonIcon
                    icon={checkmarkCircleOutline}
                    style={{
                      verticalAlign: 'middle',
                      marginRight: '6px',
                      fontSize: '1.2rem',
                    }}
                  />
                  Laporan Ini Sudah Ditangani
                </div>
              ) : role === 'petugas' ? (
                <IonButton
                  expand="block"
                  onClick={handleSelesai}
                  disabled={loading}
                  style={{
                    height: '48px',
                    fontWeight: 700,
                    '--background': '#ec4899',
                    '--background-hover': '#db2777',
                    '--color': '#ffffff',
                    '--border-radius': '12px',
                  } as React.CSSProperties}
                >
                  {loading ? (
                    <IonSpinner name="crescent" />
                  ) : (
                    <>
                      <IonIcon
                        slot="start"
                        icon={checkmarkCircleOutline}
                      />
                      TANDAI LAPORAN SELESAI
                    </>
                  )}
                </IonButton>
              ) : (
                <div
                  style={{
                    textAlign: 'center',
                    padding: '14px',
                    background: '#fff1f7',
                    color: '#be185d',
                    borderRadius: '12px',
                    fontSize: '0.85rem',
                  }}
                >
                  <IonIcon
                    icon={timeOutline}
                    style={{
                      verticalAlign: 'middle',
                      marginRight: '6px',
                    }}
                  />
                  *Laporan sedang ditangani oleh Petugas Sarpras.
                </div>
              )}
            </IonCardContent>
          </IonCard>
        </div>

        <IonToast
          isOpen={showToast}
          onDidDismiss={() => setShowToast(false)}
          message={toastMsg}
          duration={2500}
          color="light"
        />
      </IonContent>
    </IonPage>
  );
};

export default Detail;
