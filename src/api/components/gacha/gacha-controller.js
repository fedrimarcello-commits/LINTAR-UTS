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

module.exports = {
  ngeGacha,
};