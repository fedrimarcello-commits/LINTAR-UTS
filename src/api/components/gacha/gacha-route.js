const express = require('express');

const gachaController = require('./gacha-controller');

const route = express.Router();

module.exports = (app) => {
  app.use('/gacha', route);

  route.post('/', gachaController.ngeGacha);

  route.get('/histori/:id', gachaController.lihatHistoriUser);

  route.get('/hadiah', gachaController.lihatDaftarHadiah);

  route.get('/pemenang', gachaController.lihatPemenang);
};