const db = require("../config/db");

const getAllResep = (callback) => {
  const query = `
    SELECT r.id, r.nama, r.kategori, r.kesulitan,
           b.nama_bahan,
           l.deskripsi, l.urutan
    FROM resep r
    LEFT JOIN bahan b ON r.id = b.resep_id
    LEFT JOIN langkah l ON r.id = l.resep_id
    WHERE r.is_deleted = FALSE
    ORDER BY r.id, l.urutan
  `;

  db.query(query, callback);
};

const insertResep = (data, callback) => {
  const { nama, kategori, kesulitan } = data;

  const query = `
    INSERT INTO resep (nama, kategori, kesulitan)
    VALUES (?, ?, ?)
  `;

  db.query(query, [nama, kategori, kesulitan], callback);
};

const insertBahan = (resepId, bahanList, callback) => {
  const values = bahanList.map((b) => [resepId, b]);

  const query = `
    INSERT INTO bahan (resep_id, nama_bahan)
    VALUES ?
  `;

  db.query(query, [values], callback);
};

const insertLangkah = (resepId, langkahList, callback) => {
  const values = langkahList.map((l, index) => [
    resepId,
    l,
    index + 1,
  ]);

  const query = `
    INSERT INTO langkah (resep_id, deskripsi, urutan)
    VALUES ?
  `;

  db.query(query, [values], callback);
};

const softDeleteResep = (id, callback) => {
  const query = `
    UPDATE resep 
    SET is_deleted = TRUE
    WHERE id = ?
  `;

  db.query(query, [id], callback);
};

const patchResep = (id, data, callback) => {
  const { nama, kategori, kesulitan, bahan, langkah } = data;

  db.beginTransaction((trxErr) => {
    if (trxErr) return callback(trxErr);

    const finalizeSuccess = () => {
      db.commit((commitErr) => {
        if (commitErr) {
          return db.rollback(() => callback(commitErr));
        }
        return callback(null);
      });
    };

    const rollbackWithError = (error) => db.rollback(() => callback(error));

    const fields = [];
    const values = [];

    if (nama !== undefined) {
      fields.push("nama = ?");
      values.push(nama);
    }
    if (kategori !== undefined) {
      fields.push("kategori = ?");
      values.push(kategori);
    }
    if (kesulitan !== undefined) {
      fields.push("kesulitan = ?");
      values.push(kesulitan);
    }
    const continueAfterHeaderUpdate = () => {
      const updateBahan = (done) => {
        if (bahan === undefined) return done();
        if (!Array.isArray(bahan) || bahan.length < 1) {
          return rollbackWithError(new Error("Minimal 1 bahan harus diisi"));
        }

        db.query("DELETE FROM bahan WHERE resep_id = ?", [id], (delErr) => {
          if (delErr) return rollbackWithError(delErr);

          const bahanValues = bahan.map((item) => [id, item]);
          db.query(
            "INSERT INTO bahan (resep_id, nama_bahan) VALUES ?",
            [bahanValues],
            (insertErr) => {
              if (insertErr) return rollbackWithError(insertErr);
              return done();
            }
          );
        });
      };

      const updateLangkah = () => {
        if (langkah === undefined) return finalizeSuccess();
        if (!Array.isArray(langkah) || langkah.length < 1) {
          return rollbackWithError(new Error("Minimal 1 langkah harus diisi"));
        }

        db.query("DELETE FROM langkah WHERE resep_id = ?", [id], (delErr) => {
          if (delErr) return rollbackWithError(delErr);

          const langkahValues = langkah.map((item, index) => [
            id,
            item,
            index + 1,
          ]);
          db.query(
            "INSERT INTO langkah (resep_id, deskripsi, urutan) VALUES ?",
            [langkahValues],
            (insertErr) => {
              if (insertErr) return rollbackWithError(insertErr);
              return finalizeSuccess();
            }
          );
        });
      };

      return updateBahan(updateLangkah);
    };

    if (fields.length > 0) {
      const updateQuery = `UPDATE resep SET ${fields.join(", ")} WHERE id = ?`;
      values.push(id);

      db.query(updateQuery, values, (updateErr, updateResult) => {
        if (updateErr) return rollbackWithError(updateErr);
        if (updateResult.affectedRows === 0) {
          return rollbackWithError(new Error("Resep tidak ditemukan"));
        }
        return continueAfterHeaderUpdate();
      });
    } else {
      db.query("SELECT id FROM resep WHERE id = ?", [id], (checkErr, checkRows) => {
        if (checkErr) return rollbackWithError(checkErr);
        if (!checkRows || checkRows.length === 0) {
          return rollbackWithError(new Error("Resep tidak ditemukan"));
        }
        return continueAfterHeaderUpdate();
      });
    }
  });
};

module.exports = {
  getAllResep,
  insertResep,
  insertBahan,
  insertLangkah,
  softDeleteResep,
  patchResep,
};