const gachaRepository = require('./gacha-repository');
const { errorResponder, errorTypes } = require('../../../core/errors');

async function lakukanGacha(idUser) {
  const jumlahMainHariIni = await gachaRepository.hitungGachaUserHariIni(idUser);
  
  if (jumlahMainHariIni >= 5) {
    throw errorResponder(
      errorTypes.FORBIDDEN, 
      'Gagal: Anda sudah mencapai batas maksimal 5 kali gacha hari ini.'
    );
  }

  const hadiahTersedia = await gachaRepository.ambilHadiahTersedia();

  const apakahMenang = Math.random() < 0.5; 

  if (!apakahMenang || hadiahTersedia.length === 0) {
    await gachaRepository.catatRiwayat(idUser, null);
    
    return { 
      status: 'kalah', 
      pesan: 'Yahh, Anda belum beruntung (Zonk). Silakan coba lagi!' 
    };
  }

  const indexAcak = Math.floor(Math.random() * hadiahTersedia.length);
  const hadiahDidapat = hadiahTersedia[indexAcak];

  await gachaRepository.kurangiKuotaHadiah(hadiahDidapat._id);
  await gachaRepository.catatRiwayat(idUser, hadiahDidapat._id);

  return {
    status: 'menang',
    pesan: 'SELAMAT! Anda memenangkan undian!',
    hadiah: hadiahDidapat.nama
  };
}

async function dapatkanHistoriUser(idUser) {
  const histori = await gachaRepository.ambilHistoriUser(idUser);
  return histori;
}

async function dapatkanDaftarHadiah() {
  const daftarHadiah = await gachaRepository.ambilSemuaHadiah();
  return daftarHadiah;
}

async function dapatkanPemenangDisamarkan() {
  const pemenangMentah = await gachaRepository.ambilDaftarPemenang();
  const hasilSensor = [];

  for (let i = 0; i < pemenangMentah.length; i++) {
    const data = pemenangMentah[i];
    
    if (data.id_user && data.id_user.fullName) {
      const namaAsli = data.id_user.fullName;
      let namaDisamarkan = '';

      for (let j = 0; j < namaAsli.length; j++) {
        const huruf = namaAsli[j];
        if (huruf === ' ') {
          namaDisamarkan += ' '; 
        } else if (Math.random() > 0.5) {
          namaDisamarkan += '*'; 
        } else {
          namaDisamarkan += huruf; 
        }
      }

      hasilSensor.push({
        nama_pemenang: namaDisamarkan
      });
    }
  }

  return hasilSensor;
}

module.exports = {
  lakukanGacha,
  dapatkanHistoriUser,
  dapatkanDaftarHadiah,
  dapatkanPemenangDisamarkan,
};