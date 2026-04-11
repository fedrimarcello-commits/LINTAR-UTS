module.exports = (db) =>
  db.model(
    'Hadiah', 
    db.Schema({
      nama: String,
      kuota: Number,
      total_pemenang: { type: Number, default: 0 }
    }, { collection: 'hadiah' })
  );