const gachaService = require('./gacha-service');

async function ngeGacha(request, response, next) {
  try {
    const idUser = request.body.id_user;

    if (!idUser) {
      return response.status(400).json({ 
        pesan: 'Error: id_user wajib dikirimkan di dalam request!' 
      });
    }

    const hasilGacha = await gachaService.lakukanGacha(idUser);

    return response.status(200).json(hasilGacha);

  } catch (error) {
    return next(error);
  }
}

async function lihatHistoriUser(request, response, next) {
  try {
    const idUser = request.params.id;

    const histori = await gachaService.dapatkanHistoriUser(idUser);
    
    return response.status(200).json({
      pesan: 'Berhasil mengambil histori gacha',
      data: histori
    });
  } catch (error) {
    return next(error);
  }
}

async function lihatDaftarHadiah(request, response, next) {
  try {
    const daftar = await gachaService.dapatkanDaftarHadiah();
    
    return response.status(200).json({
      pesan: 'Berhasil mengambil daftar hadiah',
      data: daftar
    });
  } catch (error) {
    return next(error);
  }
}

async function lihatPemenang(request, response, next) {
  try {
    const daftarPemenang = await gachaService.dapatkanPemenangDisamarkan();
    
    return response.status(200).json({
      pesan: 'Berhasil mengambil daftar pemenang',
      data: daftarPemenang
    });
  } catch (error) {
    return next(error);
  }
}
module.exports = {
  ngeGacha,
  lihatHistoriUser,
  lihatDaftarHadiah,
  lihatPemenang,
};