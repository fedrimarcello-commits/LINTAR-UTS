const { Hadiah, Riwayat } = require('../../../models');


async function hitungGachaUserHariIni(idUser) {
  const hariIni = new Date();
  hariIni.setHours(0, 0, 0, 0); 

  return Riwayat.countDocuments({
    id_user: idUser,
    waktu_gacha: { $gte: hariIni } 
  });
}

async function ambilHadiahTersedia() {
  return Hadiah.find({ kuota: { $gt: 0 } }); 
}


async function catatRiwayat(idUser, idHadiah) {
  return Riwayat.create({
    id_user: idUser,
    id_hadiah: idHadiah
  });
}

async function kurangiKuotaHadiah(idHadiah) {
  return Hadiah.updateOne(
    { _id: idHadiah },
    { 
      $inc: { kuota: -1, total_pemenang: 1 }
    }
  );
}

async function ambilHistoriUser(idUser) {
  return Riwayat.find({ id_user: idUser }).populate('id_hadiah');
}

async function ambilSemuaHadiah() {
  return Hadiah.find({});
}

async function ambilDaftarPemenang() {
  return Riwayat.find({ id_hadiah: { $ne: null } })
    .populate('id_user')
    .populate('id_hadiah');
}

module.exports = {
  hitungGachaUserHariIni,
  ambilHadiahTersedia,
  catatRiwayat,
  kurangiKuotaHadiah,
  ambilHistoriUser,
  ambilSemuaHadiah,
  ambilDaftarPemenang,
};