import type { CSSProperties } from 'react';
import React, { useState, useContext } from 'react';
import {
  IonContent,
  IonHeader,
  IonPage,
  IonTitle,
  IonToolbar,
  IonCard,
  IonCardContent,
  IonInput,
  IonSearchbar,
  IonTextarea,
  IonSelect,
  IonSelectOption,
  IonButton,
  IonToast,
  IonBadge,
  IonGrid,
  IonRow,
  IonCol,
  IonIcon,
  IonList,
  IonChip,
  IonLabel,
  IonSpinner,
} from '@ionic/react';

import {
  documentTextOutline,
  sendOutline,
  businessOutline,
  personOutline,
  locationOutline,
  listOutline,
  statsChartOutline,
  checkmarkCircleOutline,
  timeOutline,
  chevronForwardOutline,
  leafOutline,
  searchOutline,
  refreshOutline,
} from 'ionicons/icons';

import { useIonRouter } from '@ionic/react';
import { LaporanContext } from '../context/LaporanContext';

const Home: React.FC = () => {
  const router = useIonRouter();
  const {laporanList, tambahLaporan, ubahStatusLaporan,} = useContext(LaporanContext);
  const userData = JSON.parse(localStorage.getItem('user') || '{}');
  const namaPengguna = userData.name || 'Pengguna';
  const handleLogout = () => {
  localStorage.removeItem('token');
  localStorage.removeItem('user');
  router.push('/login', 'root', 'replace');
};

const handleQuickStatus = async (
  id: number,
  status: 'Sedang Diproses' | 'Selesai'
) => {
  const berhasil = await ubahStatusLaporan(String(id), status);

  if (berhasil) {
    setToastMessage(
      status === 'Sedang Diproses'
        ? 'Laporan berhasil diproses.'
        : 'Laporan berhasil diselesaikan.'
    );
    setToastColor('success');
  } else {
    setToastMessage('Gagal mengubah status laporan.');
    setToastColor('danger');
  }

  setShowToast(true);
};

  const [nama, setNama] = useState('');
  const [lokasi, setLokasi] = useState('');
  const [kategori, setKategori] = useState('');
  const [deskripsi, setDeskripsi] = useState('');

// Pencarian dan filter laporan
  const [kataKunci, setKataKunci] = useState('');
  const [filterStatus, setFilterStatus] = useState('Semua');
  const [filterKategori, setFilterKategori] = useState('Semua');

  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  const [toastColor, setToastColor] = useState<'success' | 'danger'>('success');
  const [loading, setLoading] = useState(false);

  const totalLaporan = laporanList.length;
  const laporanSelesai = laporanList.filter(
    (item) => item.status === 'Selesai'
  ).length;
  const laporanPending = totalLaporan - laporanSelesai;

  const laporanTerfilter = laporanList.filter((item) => {
  const kata = kataKunci.toLowerCase();

  const cocokKata =
    item.lokasi.toLowerCase().includes(kata) ||
    item.nama.toLowerCase().includes(kata) ||
    item.deskripsi.toLowerCase().includes(kata);

  const cocokStatus =
    filterStatus === 'Semua' || item.status === filterStatus;

  const cocokKategori =
    filterKategori === 'Semua' || item.kategori === filterKategori;

  return cocokKata && cocokStatus && cocokKategori;
});

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!nama.trim() || !lokasi.trim() || !kategori || !deskripsi.trim()) {
      setToastMessage('Mohon isi seluruh formulir pengaduan!');
      setToastColor('danger');
      setShowToast(true);
      return;
    }

    setLoading(true);

    try {
      const berhasil = await tambahLaporan({
        nama,
        lokasi,
        kategori,
        deskripsi,
      });

      if (berhasil) {
        setNama('');
        setLokasi('');
        setKategori('');
        setDeskripsi('');

        setToastMessage('Laporan berhasil dikirim ke tim Sarpras!');
        setToastColor('success');
      } else {
        setToastMessage('Laporan gagal dikirim. Silakan coba kembali.');
        setToastColor('danger');
      }
    } catch {
      setToastMessage('Terjadi kesalahan saat mengirim laporan.');
      setToastColor('danger');
    } finally {
      setLoading(false);
      setShowToast(true);
    }
  };

  
const laporanMenunggu = laporanList.filter(
  (item) => item.status === 'Menunggu'
).length;

const laporanDalamProses = laporanList.filter(
  (item) => item.status === 'Sedang Diproses'
).length;

const statCards = userData.role === 'petugas'
  ? [
      {
        title: 'Total Pengaduan',
        value: totalLaporan,
        icon: statsChartOutline,
        color: '#d96b99',
        background: '#fff0f6',
      },
      {
        title: 'Menunggu',
        value: laporanMenunggu,
        icon: timeOutline,
        color: '#d69a42',
        background: '#fff7e9',
      },
      {
        title: 'Sedang Diproses',
        value: laporanDalamProses,
        icon: documentTextOutline,
        color: '#6489c7',
        background: '#edf3ff',
      },
      {
        title: 'Selesai Ditangani',
        value: laporanSelesai,
        icon: checkmarkCircleOutline,
        color: '#55a987',
        background: '#edf9f3',
      },
    ]
  : [
      {
        title: 'Total Pengaduan',
        value: totalLaporan,
        icon: statsChartOutline,
        color: '#d96b99',
        background: '#fff0f6',
      },
      {
        title: 'Dalam Proses',
        value: laporanPending,
        icon: timeOutline,
        color: '#d69a42',
        background: '#fff7e9',
      },
      {
        title: 'Selesai Ditangani',
        value: laporanSelesai,
        icon: checkmarkCircleOutline,
        color: '#55a987',
        background: '#edf9f3',
      },
    ];


  return (
    <IonPage>
      <IonHeader className="ion-no-border">
        <IonToolbar
          style={{
            '--background': '#ffffff',
            '--min-height': '76px',
            '--border-color': 'transparent',
            padding: '0 10px',
          }as React.CSSProperties}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '11px',
              padding: '8px 10px',
            }}
          >
            <div
              style={{
                width: '44px',
                height: '44px',
                borderRadius: '14px',
                background: 'linear-gradient(135deg, #f7a8c4, #e96b9b)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <IonIcon
                icon={leafOutline}
                style={{ color: '#ffffff', fontSize: '27px' }}
              />
            </div>

            <div>
              <IonTitle
                style={{
                  padding: 0,
                  fontSize: '19px',
                  fontWeight: '800',
                  color: '#c94f82',
                }}
              >
                Beringin Smart
              </IonTitle>
              <p
                style={{
                  margin: '3px 0 0',
                  fontSize: '11px',
                  color: '#a99aa2',
                }}
              >
                Layanan Pengaduan Masyarakat
              </p>
            </div>

            <div style={{ marginLeft: 'auto' }}>
              <IonChip
                style={{
                  background: '#fff0f6',
                  color: '#c94f82',
                  fontWeight: '600',
                  fontSize: '11px',
                }}
              >
                <IonIcon icon={checkmarkCircleOutline} />
                Aktif
              </IonChip>
              <IonButton
                  fill="clear"
                  size="small"
                  onClick={handleLogout}
                  style={{
                  '--color': '#d66b96',
                  fontWeight: '600',
                  fontSize: '12px',
                }}
              >
              Logout
            </IonButton>
            </div>
          </div>
        </IonToolbar>
      </IonHeader>

      <IonContent
        fullscreen
        style={{
          '--background': '#fff7fa',
        }as React.CSSProperties}
      >
        <div
          style={{
            maxWidth: '1000px',
            width: '100%',
            margin: '0 auto',
            padding: '30px 24px 45px',
          }}
        >
          
          {/* Sambutan */}
          <div style={{
            background: 'linear-gradient(120deg, #f5a5c1, #e66d9b)',
            borderRadius: '22px',
            padding: '25px 23px',
            marginBottom: '25px',
            color: '#ffffff',
            boxShadow: '0 8px 22px rgba(224, 105, 151, 0.18)',
          }}
        >
          <p style={{
            margin: '0 0 8px',
            fontSize: '13px',
            opacity: 0.9,
          }}
        >

          Selamat datang kembali,
          </p>
          <h1 style={{
            fontSize: '25px',
            fontWeight: '800',
            margin: '0 0 9px',
          }}
        >
    
          {userData.role === 'petugas'
            ? 'Halo, Pak! 👋🏻'
            : `Halo, ${namaPengguna}! 🌸`}
          </h1>

  <p
    style={{
      fontSize: '13px',
      lineHeight: '1.6',
      margin: 0,
      maxWidth: '550px',
    }}
  >
    {userData.role === 'petugas'
      ? 'Pantau dan tindak lanjuti laporan sarpras sekolah.'
      : 'Sampaikan pengaduan dan bantu kami menciptakan lingkungan yang lebih nyaman, aman, dan terawat.'}
  </p>
</div>


          {/* Statistik */}
          <div style={{ marginBottom: '12px' }}>
            <h2
              style={{
                fontSize: '18px',
                fontWeight: '750',
                color: '#55434c',
                margin: '0 0 14px 5px',
              }}
            >
              Ringkasan Pengaduan
            </h2>
          </div>

          <IonGrid style={{ padding: 0 }}>
            <IonRow>
              {statCards.map((stat) => (
                <IonCol size="12" sizeSm="4" key={stat.title}>
                  <IonCard
                    style={{
                      margin: '0 0 12px',
                      borderRadius: '18px',
                      background: '#ffffff',
                      boxShadow: '0 5px 18px rgba(190, 120, 150, 0.08)',
                    }}
                  >
                    <IonCardContent style={{ padding: '24px' }}>
                      <div
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: '13px',
                        }}
                      >
                        <div
                          style={{
                            width: '56px',
                            height: '56px',
                            borderRadius: '15px',
                            background: stat.background,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            flexShrink: 0,
                          }}
                        >
                          <IonIcon
                            icon={stat.icon}
                            style={{
                              fontSize: '30px',
                              color: stat.color,
                            }}
                          />
                        </div>

                        <div>
                          <p
                            style={{
                              color: '#9b8992',
                              fontSize: '12px',
                              margin: '0 0 5px',
                            }}
                          >
                            {stat.title}
                          </p>
                          <h2
                            style={{
                              color: '#51414a',
                              fontSize: '25px',
                              fontWeight: '800',
                              margin: 0,
                            }}
                          >
                            {stat.value}
                          </h2>
                        </div>
                      </div>
                    </IonCardContent>
                  </IonCard>
                </IonCol>
              ))}
            </IonRow>
          </IonGrid>

          {/* Form dan daftar laporan */}
          <IonGrid style={{ padding: 0, marginTop: '15px' }}>
            <IonRow>
              {userData.role !== 'petugas' && (
              <IonCol size="12" sizeLg="5">
                <IonCard
                  style={{
                    margin: '0 0 20px',
                    borderRadius: '20px',
                    background: '#ffffff',
                    boxShadow: '0 5px 20px rgba(190, 120, 150, 0.09)',
                  }}
                >
                  <div
                    style={{
                      padding: '22px 22px 8px',
                    }}
                  >
                    <div
                      style={{
                        width: '43px',
                        height: '43px',
                        borderRadius: '13px',
                        background: '#fff0f6',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        marginBottom: '13px',
                      }}
                    >
                      <IonIcon
                        icon={documentTextOutline}
                        style={{ fontSize: '23px', color: '#df6997' }}
                      />
                    </div>

                    <p
                      style={{
                        color: '#d66b96',
                        fontWeight: '700',
                        fontSize: '11px',
                        letterSpacing: '1px',
                        margin: '0 0 6px',
                      }}
                    >
                      FORM PENGADUAN SARPRAS
                    </p>
                    <h2
                      style={{
                        color: '#51414a',
                        fontWeight: '800',
                        fontSize: '21px',
                        margin: 0,
                      }}
                    >
                      Buat Laporan
                    </h2>
                    <p
                      style={{
                        color: '#a6969e',
                        fontSize: '12px',
                        lineHeight: '1.5',
                      }}
                    >
                      Isi informasi berikut untuk menyampaikan pengaduan.
                    </p>
                  </div>

                  <IonCardContent style={{ padding: '12px 22px 23px' }}>
                    <form onSubmit={handleSubmit}>
                      <div style={{ marginBottom: '17px' }}>
                        <IonLabel
                          style={{
                            display: 'block',
                            color: '#67535e',
                            fontWeight: '600',
                            fontSize: '13px',
                            marginBottom: '8px',
                          }}
                        >
                          Nama Pelapor
                        </IonLabel>
                        <IonInput
                          fill="outline"
                          placeholder="Masukkan nama lengkap"
                          value={nama}
                          onIonInput={(e) =>
                            setNama(e.detail.value || '')
                          }
                          required
                          style={{
                            '--border-radius': '12px',
                            '--border-color': '#f0d6e1',
                            '--highlight-color': '#df6997',
                            '--background': '#fffafd',
                            fontSize: '14px',
                          }as React.CSSProperties}
                        >
                          <IonIcon
                            slot="start"
                            icon={personOutline}
                            style={{ color: '#d98aaa' }}
                          />
                        </IonInput>
                      </div>

                      <div style={{ marginBottom: '17px' }}>
                        <IonLabel
                          style={{
                            display: 'block',
                            color: '#67535e',
                            fontWeight: '600',
                            fontSize: '13px',
                            marginBottom: '8px',
                          }}
                        >
                          Lokasi / Ruangan
                        </IonLabel>
                        <IonInput
                          fill="outline"
                          placeholder="Contoh: Lab PPLG 1"
                          value={lokasi}
                          onIonInput={(e) =>
                            setLokasi(e.detail.value || '')
                          }
                          required
                          style={{
                            '--border-radius': '12px',
                            '--border-color': '#f0d6e1',
                            '--highlight-color': '#df6997',
                            '--background': '#fffafd',
                            fontSize: '14px',
                          }as React.CSSProperties}
                        >
                          <IonIcon
                            slot="start"
                            icon={locationOutline}
                            style={{ color: '#d98aaa' }}
                          />
                        </IonInput>
                      </div>

                      <div style={{ marginBottom: '17px' }}>
                        <IonLabel
                          style={{
                            display: 'block',
                            color: '#67535e',
                            fontWeight: '600',
                            fontSize: '13px',
                            marginBottom: '8px',
                          }}
                        >
                          Kategori Laporan
                        </IonLabel>
                        <IonSelect
                          fill="outline"
                          placeholder="Pilih kategori"
                          value={kategori}
                          onIonChange={(e) =>
                            setKategori(e.detail.value)
                          }
                          style={{
                            '--border-radius': '12px',
                            '--border-color': '#f0d6e1',
                            '--highlight-color': '#df6997',
                            '--background': '#fffafd',
                            fontSize: '14px',
                          }as React.CSSProperties}
                        >
                          <IonIcon
                            slot="start"
                            icon={listOutline}
                            style={{ color: '#d98aaa' }}
                          />
                          <IonSelectOption value="Fasilitas Kelas">
                            Fasilitas Kelas
                          </IonSelectOption>
                          <IonSelectOption value="Laboratorium">
                            Laboratorium
                          </IonSelectOption>
                          <IonSelectOption value="Lingkungan/Taman">
                            Lingkungan/Taman
                          </IonSelectOption>
                        </IonSelect>
                      </div>

                      <div style={{ marginBottom: '22px' }}>
                        <IonLabel
                          style={{
                            display: 'block',
                            color: '#67535e',
                            fontWeight: '600',
                            fontSize: '13px',
                            marginBottom: '8px',
                          }}
                        >
                          Deskripsi Masalah
                        </IonLabel>
                        <IonTextarea
                          fill="outline"
                          rows={4}
                          placeholder="Jelaskan masalah yang ditemukan..."
                          value={deskripsi}
                          onIonInput={(e) =>
                            setDeskripsi(e.detail.value || '')
                          }
                          required
                          style={{
                            '--border-radius': '12px',
                            '--border-color': '#f0d6e1',
                            '--highlight-color': '#df6997',
                            '--background': '#fffafd',
                            fontSize: '14px',
                          }as React.CSSProperties}
                        />
                      </div>

                      <IonButton
                        expand="block"
                        type="submit"
                        disabled={loading}
                        style={{
                          '--background': 'linear-gradient(135deg, #f29abb, #df5e91)',
                          '--background-hover': '#d94f87',
                          '--border-radius': '13px',
                          '--box-shadow': '0 6px 15px rgba(223, 94, 145, 0.22)',
                          height: '49px',
                          fontWeight: '700',
                          fontSize: '14px',
                          margin: 0,
                        }}
                      >
                        {loading ? (
                          <>
                            <IonSpinner name="crescent" />
                            <span style={{ marginLeft: '9px' }}>
                              Mengirim...
                            </span>
                          </>
                        ) : (
                          <>
                            <IonIcon
                              slot="start"
                              icon={sendOutline}
                            />
                            Kirim Laporan
                          </>
                        )}
                      </IonButton>
                    </form>
                  </IonCardContent>
                </IonCard>
              </IonCol>
              )}

              {/* Daftar laporan */}
              <IonCol size="12" sizeLg="7">
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    flexWrap: 'wrap',
                    gap: '8px',
                    margin: '5px 5px 17px',
                  }}
                >
                  <div>
                    <h2
                      style={{
                        color: '#51414a',
                        fontWeight: '800',
                        fontSize: '19px',
                        margin: '0 0 5px',
                      }}
                    >
                      {userData.role === 'petugas'
                        ? 'Daftar Laporan Masuk'
                        : 'Riwayat Pengaduan'}
                    </h2>
                    <p
                      style={{
                        color: '#a6969e',
                        fontSize: '12px',
                        margin: 0,
                      }}
                    >
                      Laporan terbaru yang masuk
                    </p>
                  </div>

                  <IonChip
                    style={{
                      background: '#fff0f6',
                      color: '#cf648e',
                      fontWeight: '600',
                      fontSize: '11px',
                    }}
                  >
                    {totalLaporan} Laporan
                  </IonChip>
                </div>

                <div
  style={{
    background: '#ffffff',
    padding: '14px',
    borderRadius: '16px',
    marginBottom: '14px',
    boxShadow: '0 4px 15px rgba(190, 120, 150, 0.07)',
  }}
>
  <IonSearchbar
    value={kataKunci}
    onIonInput={(e) => setKataKunci(e.detail.value || '')}
    placeholder="Cari lokasi, pelapor, atau masalah..."
    debounce={300}
    style={{
      '--background': '#fff7fa',
      '--border-radius': '12px',
      '--box-shadow': 'none',
      '--placeholder-color': '#a6969e',
      '--color': '#51414a',
      padding: '0',
    } as CSSProperties}
  />

    <div
    style={{
      display: 'flex',
      justifyContent: 'flex-end',
      marginTop: '8px',
      marginBottom: '8px',
    }}
  >
    <IonButton
      fill="clear"
      size="small"
      onClick={() => {
        setKataKunci('');
        setFilterStatus('Semua');
        setFilterKategori('Semua');
      }}
      style={{
        '--color': '#d66b96',
        fontWeight: '600',
        fontSize: '13px',
      } as CSSProperties}
    >
      <IonIcon icon={refreshOutline} slot="start" />
      Reset Pencarian & Filter
    </IonButton>
  </div>

  <IonGrid style={{ padding: '8px 0 0' }}>
    <IonRow>
      <IonCol size="6">
        <IonSelect
          value={filterStatus}
          placeholder="Status"
          interface="popover"
          onIonChange={(e) => setFilterStatus(e.detail.value)}
          style={{
            background: '#fff7fa',
            borderRadius: '10px',
            padding: '10px',
            color: '#51414a',
            fontSize: '13px',
          }}
        >
          <IonSelectOption value="Semua">Semua Status</IonSelectOption>
          <IonSelectOption value="Menunggu">Menunggu</IonSelectOption>
          <IonSelectOption value="Sedang Diproses">Sedang Diproses</IonSelectOption>
          <IonSelectOption value="Selesai">Selesai</IonSelectOption>
        </IonSelect>
      </IonCol>

      <IonCol size="6">
        <IonSelect
          value={filterKategori}
          placeholder="Kategori"
          interface="popover"
          onIonChange={(e) => setFilterKategori(e.detail.value)}
          style={{
            background: '#fff7fa',
            borderRadius: '10px',
            padding: '10px',
            color: '#51414a',
            fontSize: '13px',
          }}
        >
          <IonSelectOption value="Semua">Semua Kategori</IonSelectOption>
          <IonSelectOption value="Fasilitas Kelas">Fasilitas Kelas</IonSelectOption>
          <IonSelectOption value="Laboratorium">Laboratorium</IonSelectOption>
          <IonSelectOption value="Lingkungan/Taman">Lingkungan/Taman</IonSelectOption>
        </IonSelect>
      </IonCol>
    </IonRow>
  </IonGrid>
</div>

                <IonList style={{ background: 'transparent', padding: 0 }}>
                  {laporanList.length === 0 ? (
                    <IonCard
                      style={{
                        margin: 0,
                        borderRadius: '18px',
                        background: '#ffffff',
                        boxShadow: '0 5px 18px rgba(190, 120, 150, 0.07)',
                      }}
                    >
                      <IonCardContent
                        style={{
                          textAlign: 'center',
                          padding: '40px 20px',
                        }}
                      >
                        <IonIcon
                          icon={documentTextOutline}
                          style={{
                            fontSize: '45px',
                            color: '#e6a3bd',
                          }}
                        />
                        <h3
                          style={{
                            color: '#67535e',
                            fontSize: '16px',
                            fontWeight: '700',
                          }}
                        >
                          Belum Ada Laporan
                        </h3>
                        <p
                          style={{
                            color: '#a6969e',
                            fontSize: '13px',
                          }}
                        >
                          Laporan yang dikirim akan muncul di sini.
                        </p>
                      </IonCardContent>
                    </IonCard>
                                    ) : laporanTerfilter.length === 0 ? (
                    <IonCard
                      style={{
                        margin: 0,
                        borderRadius: '18px',
                        background: '#ffffff',
                        boxShadow: '0 5px 18px rgba(190, 120, 150, 0.07)',
                      }}
                    >
                      <IonCardContent
                        style={{
                          textAlign: 'center',
                          padding: '40px 20px',
                        }}
                      >
                        <IonIcon
                          icon={searchOutline}
                          style={{
                            fontSize: '45px',
                            color: '#e6a3bd',
                          }}
                        />
                        <h3
                          style={{
                            color: '#67535e',
                            fontSize: '16px',
                            fontWeight: '700',
                          }}
                        >
                          Laporan Tidak Ditemukan
                        </h3>
                        <p
                          style={{
                            color: '#a6969e',
                            fontSize: '13px',
                          }}
                        >
                          Coba ubah kata pencarian atau filter laporan.
                        </p>
                      </IonCardContent>
                    </IonCard>
                  ) : (
                    laporanTerfilter.map((item) => (
                      <IonCard
                        key={item.id}
                        button
                        onClick={() => router.push(`/detail/${item.id}`)}
                        style={{
                          margin: '0 0 13px',
                          borderRadius: '17px',
                          background: '#ffffff',
                          boxShadow: '0 4px 15px rgba(190, 120, 150, 0.07)',
                        }}
                      >
                        <IonCardContent style={{ padding: '17px' }}>
                          <div
                            style={{
                              display: 'flex',
                              justifyContent: 'space-between',
                              alignItems: 'flex-start',
                              gap: '10px',
                            }}
                          >
                            <div style={{ minWidth: 0 }}>
                              <IonBadge
                                style={{
                                  '--background': '#fff0f6',
                                  '--color': '#c95f8c',
                                  borderRadius: '7px',
                                  padding: '6px 9px',
                                  fontWeight: '600',
                                }as React.CSSProperties}
                              >
                                <IonIcon
                                  icon={businessOutline}
                                  style={{
                                    marginRight: '4px',
                                    verticalAlign: 'middle',
                                  }}
                                />
                                {item.kategori}
                              </IonBadge>

                              <h3
                                style={{
                                  color: '#51414a',
                                  fontWeight: '750',
                                  fontSize: '16px',
                                  margin: '10px 0 5px',
                                  overflowWrap: 'anywhere',
                                }}
                              >
                                {item.lokasi}
                              </h3>

                              <p
                                style={{
                                  color: '#a6969e',
                                  fontSize: '12px',
                                  margin: 0,
                                }}
                              >
                                Pelapor: {item.nama}
                              </p>
                            </div>

                            <IonBadge
                              style={{
                                '--background':
                                  item.status === 'Selesai'
                                    ? '#eaf8f0'
                                    : item.status === 'Sedang Diproses'
                                      ? '#fff4df'
                                      : '#fff0f6',
                                '--color':
                                  item.status === 'Selesai'
                                    ? '#438d68'
                                    : item.status === 'Sedang Diproses'
                                      ? '#b98232'
                                      : '#c95f8c',
                                borderRadius: '8px',
                                padding: '7px 9px',
                                whiteSpace: 'nowrap',
                                fontSize: '10px',
                              }as React.CSSProperties}
                            >
                              {item.status}
                            </IonBadge>
                          </div>

                          <div
                            style={{
                              borderTop: '1px solid #f8eaf0',
                              marginTop: '14px',
                              paddingTop: '12px',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'space-between',
                              color: '#a6969e',
                              fontSize: '11px',
                            }}
                          >
                            <span>
                              {new Date(item.created_at).toLocaleDateString(
                                'id-ID'
                              )}
                            </span>
                            <span
                              style={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: '4px',
                                color: '#d16b96',
                                fontWeight: '600',
                              }}
                            >
                              Lihat detail
                              <IonIcon icon={chevronForwardOutline} />
                            </span>
                          </div>

                          {userData.role === 'petugas' && (
                            <div
                              style={{
                                marginTop: '14px',
                                display: 'flex',
                                justifyContent: 'flex-end',
                              }}
                            >
                              {item.status === 'Menunggu' ? (
                                <IonButton
                                  size="small"
                                  style={{
                                    '--background': '#df6997',
                                    '--border-radius': '10px',
                                  }}
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    void handleQuickStatus(
                                      item.id,
                                      'Sedang Diproses'
                                    );
                                  }}
                                >
                                  Proses Laporan
                                </IonButton>
                              ) : item.status === 'Sedang Diproses' ? (
                                <IonButton
                                  size="small"
                                  style={{
                                    '--background': '#55a987',
                                    '--border-radius': '10px',
                                  }}
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    void handleQuickStatus(
                                      item.id,
                                      'Selesai'
                                    );
                                  }}
                                >
                                  Selesaikan
                                </IonButton>
                              ) : (
                                <IonBadge color="success">
                                  Sudah Selesai
                                </IonBadge>
                              )}
                            </div>
                          )}

                        </IonCardContent>
                      </IonCard>
                    ))
                  )}
                </IonList>
              </IonCol>
            </IonRow>
          </IonGrid>

          <p
            style={{
              textAlign: 'center',
              color: '#b5a4ad',
              fontSize: '11px',
              margin: '25px 0 0',
            }}
          >
            © 2026 Beringin Smart · Layanan Pengaduan Masyarakat
          </p>
        </div>

        <IonToast
          isOpen={showToast}
          onDidDismiss={() => setShowToast(false)}
          message={toastMessage}
          duration={2500}
          color={toastColor}
          icon={toastColor === 'success' ? checkmarkCircleOutline : undefined}
        />
      </IonContent>
    </IonPage>
  );
};

export default Home;
