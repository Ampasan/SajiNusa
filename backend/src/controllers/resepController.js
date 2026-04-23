const db = require("../config/db");

const {
  getAllResep,
  insertResep,
  insertBahan,
  insertLangkah,
  softDeleteResep,
  patchResep,
} = require("../models/resepModel");

const getResep = (req, res) => {
  getAllResep((err, results) => {
    if (err) return res.status(500).json({ message: err });

    const map = {};

    results.forEach((row) => {
      if (!map[row.id]) {
        map[row.id] = {
          id: row.id,
          nama: row.nama,
          kategori: row.kategori,
          kesulitan: row.kesulitan,
          bahan: [],
          langkah: [],
        };
      }

      if (
        row.nama_bahan &&
        !map[row.id].bahan.includes(row.nama_bahan)
      ) {
        map[row.id].bahan.push(row.nama_bahan);
      }

      const isExist = map[row.id].langkah.some(
        (l) =>
          l.urutan === row.urutan &&
          l.deskripsi === row.deskripsi
      );

      if (row.deskripsi && !isExist) {
        map[row.id].langkah.push({
          urutan: row.urutan,
          deskripsi: row.deskripsi,
        });
      }
    });

    Object.values(map).forEach((resep) => {
      resep.langkah.sort((a, b) => a.urutan - b.urutan);
    });

    res.json(Object.values(map));
  });
};

const createResep = (req, res) => {
  const { nama, kategori, kesulitan, bahan, langkah } = req.body;

  insertResep({ nama, kategori, kesulitan }, (err, result) => {
    if (err) return res.status(500).json({ message: err });

    const resepId = result.insertId;

    insertBahan(resepId, bahan, (err) => {
      if (err) return res.status(500).json({ message: err });

      insertLangkah(resepId, langkah, (err) => {
        if (err) return res.status(500).json({ message: err });

        res.status(201).json({
          message: "Resep berhasil ditambahkan!",
        });
      });
    });
  });
};

const deleteResep = (req, res) => {
  const { id } = req.params;

  softDeleteResep(id, (err) => {
    if (err) return res.status(500).json({ message: err });

    res.json({ message: "Resep berhasil dihapus (soft delete)" });
  });
};

const updateResep = (req, res) => {
  const { id } = req.params;
  let { nama, kategori, kesulitan, bahan, langkah } = req.body;

  if (nama === "" || nama === null) nama = undefined;
  if (kategori === "" || kategori === null) kategori = undefined;
  if (kesulitan === "" || kesulitan === null) kesulitan = undefined;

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

  patchResep(
    id,
    { nama, kategori, kesulitan, bahan, langkah },
    (err) => {
      if (err) {
        if (err.message === "Resep tidak ditemukan") {
          return res.status(404).json({ message: err.message });
        }
        if (
          err.message === "Minimal 1 bahan harus diisi" ||
          err.message === "Minimal 1 langkah harus diisi"
        ) {
          return res.status(400).json({ message: err.message });
        }
        return res.status(500).json({ message: err.message });
      }

      return res.json({ message: "Resep berhasil diperbarui" });
    }
  );
};

module.exports = {
  getResep,
  createResep,
  deleteResep,
  updateResep,
};