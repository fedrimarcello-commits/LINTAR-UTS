module.exports = (db) =>
  db.model(
    'Riwayat',
    db.Schema({
      id_user: { type: db.Schema.Types.ObjectId, ref: 'Users', required: true },
      id_hadiah: { type: db.Schema.Types.ObjectId, ref: 'Hadiah', default: null },
      waktu_gacha: { type: Date, default: Date.now }
    }, { collection: 'riwayat' })
  );
  