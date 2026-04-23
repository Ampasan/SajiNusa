const ALLOWED_KATEGORI = ["Makanan", "Minuman"];
const ALLOWED_KESULITAN = ["Mudah", "Sedang", "Sulit"];

const validateResep = (req, res, next) => {
  const { nama, kategori, kesulitan, bahan, langkah } = req.body;

  if (!nama) {
    return res.status(400).json({ message: "Nama resep wajib diisi" });
  }

  if (!kategori || !ALLOWED_KATEGORI.includes(kategori)) {
    return res.status(400).json({
      message:
        "Kategori tidak valid. Pilih: Makanan atau Minuman",
    });
  }

  if (!kesulitan || !ALLOWED_KESULITAN.includes(kesulitan)) {
    return res.status(400).json({
      message: "Kesulitan tidak valid. Pilih: Mudah, Sedang, atau Sulit",
    });
  }

  if (!bahan || bahan.length < 1) {
    return res
      .status(400)
      .json({ message: "Minimal 1 bahan harus diisi" });
  }

  if (!langkah || langkah.length < 1) {
    return res
      .status(400)
      .json({ message: "Minimal 1 langkah harus diisi" });
  }

  next();
};

const validateUpdateResep = (req, res, next) => {
  const { nama, kategori, kesulitan, bahan, langkah } = req.body;

  const noFieldProvided =
    nama === undefined &&
    kategori === undefined &&
    kesulitan === undefined &&
    bahan === undefined &&
    langkah === undefined;

  if (noFieldProvided) {
    return res.status(400).json({
      message:
        "Minimal kirim satu field untuk diupdate: nama, kategori, kesulitan, bahan, atau langkah",
    });
  }

  if (kategori !== undefined && !ALLOWED_KATEGORI.includes(kategori)) {
    return res.status(400).json({
      message:
        "Kategori tidak valid. Pilih: Makanan, Minuman, Snack, atau Lainnya",
    });
  }

  if (kesulitan !== undefined && !ALLOWED_KESULITAN.includes(kesulitan)) {
    return res.status(400).json({
      message: "Kesulitan tidak valid. Pilih: Mudah, Sedang, atau Sulit",
    });
  }

  if (bahan !== undefined) {
    if (!Array.isArray(bahan) || bahan.length < 1) {
      return res.status(400).json({ message: "Minimal 1 bahan harus diisi" });
    }
  }

  if (langkah !== undefined) {
    if (!Array.isArray(langkah) || langkah.length < 1) {
      return res.status(400).json({ message: "Minimal 1 langkah harus diisi" });
    }
  }

  next();
};

module.exports = { validateResep, validateUpdateResep };