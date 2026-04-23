import Accordion from './Accordion'
import { useState } from 'react'

const kategoriOptions = ['Makanan', 'Minuman']
const kesulitanOptions = ['Mudah', 'Sedang', 'Sulit']

function RecipeList({ recipes, onDeleteRecipe, onEditRecipe }) {
  const [editingId, setEditingId] = useState(null)
  const [editForm, setEditForm] = useState({
    nama: '',
    kategori: '',
    kesulitan: '',
    bahan: '',
    langkah: '',
  })

  if (recipes.length === 0) {
    return (
      <div className="empty-state">
        <p className="empty-state-title">Belum ada resep yang cocok</p>
        <p className="empty-state-description">
          Coba ubah filter kategori atau kesulitan untuk melihat resep lainnya.
        </p>
      </div>
    )
  }

  const startEdit = (recipe) => {
    setEditingId(recipe.id)
    setEditForm({
      nama: recipe.nama || '',
      kategori: recipe.kategori || 'Makanan',
      kesulitan: recipe.kesulitan || 'Mudah',
      bahan: (recipe.bahan || []).join(', '),
      langkah: (recipe.langkah || []).map((item) => item.deskripsi).join('\n'),
    })
  }

  const cancelEdit = () => {
    setEditingId(null)
  }

  const submitEdit = async (id) => {
    const bahanArray = editForm.bahan
      .split(',')
      .map((item) => item.trim())
      .filter(Boolean)
    const langkahArray = editForm.langkah
      .split('\n')
      .map((item) => item.trim())
      .filter(Boolean)

    if (!editForm.nama.trim()) {
      window.alert('Nama resep wajib diisi')
      return
    }
    if (bahanArray.length < 1) {
      window.alert('Minimal 1 bahan harus diisi')
      return
    }
    if (langkahArray.length < 1) {
      window.alert('Minimal 1 langkah harus diisi')
      return
    }

    await onEditRecipe(id, {
      nama: editForm.nama.trim(),
      kategori: editForm.kategori,
      kesulitan: editForm.kesulitan,
      bahan: bahanArray,
      langkah: langkahArray,
    })
    setEditingId(null)
  }

  return (
    <div className="recipe-list">
      {recipes.map((recipe) => (
        <article key={recipe.id} className="recipe-card">
          <h3>{recipe.nama}</h3>
          <div className="recipe-meta">
            <span className="badge badge-kategori">{recipe.kategori}</span>
            <span className={`badge badge-kesulitan ${recipe.kesulitan?.toLowerCase()}`}>
              {recipe.kesulitan}
            </span>
          </div>

          <strong className="subheading">Bahan</strong>
          <ul className="ingredient-list">
            {recipe.bahan.map((item) => (
              <li key={`${recipe.id}-${item}`}>{item}</li>
            ))}
          </ul>

          <Accordion title="Langkah Memasak" steps={recipe.langkah || []} />
          <div className="recipe-actions">
            <button type="button" className="btn secondary" onClick={() => startEdit(recipe)}>
              Edit
            </button>
            <button
              type="button"
              className="btn danger"
              onClick={() => onDeleteRecipe(recipe.id)}
            >
              Hapus
            </button>
          </div>

          {editingId === recipe.id && (
            <div className="edit-panel">
              <div className="form-group">
                <label>Nama</label>
                <input
                  value={editForm.nama}
                  onChange={(event) =>
                    setEditForm((prev) => ({ ...prev, nama: event.target.value }))
                  }
                />
              </div>
              <div className="form-group">
                <label>Kategori</label>
                <select
                  value={editForm.kategori}
                  onChange={(event) =>
                    setEditForm((prev) => ({ ...prev, kategori: event.target.value }))
                  }
                >
                  {kategoriOptions.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </div>
              <div className="form-group">
                <label>Kesulitan</label>
                <select
                  value={editForm.kesulitan}
                  onChange={(event) =>
                    setEditForm((prev) => ({ ...prev, kesulitan: event.target.value }))
                  }
                >
                  {kesulitanOptions.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </div>
              <div className="form-group">
                <label>Bahan (pisahkan dengan koma)</label>
                <textarea
                  rows={2}
                  value={editForm.bahan}
                  onChange={(event) =>
                    setEditForm((prev) => ({ ...prev, bahan: event.target.value }))
                  }
                />
              </div>
              <div className="form-group">
                <label>Langkah (1 baris = 1 langkah)</label>
                <textarea
                  rows={4}
                  value={editForm.langkah}
                  onChange={(event) =>
                    setEditForm((prev) => ({ ...prev, langkah: event.target.value }))
                  }
                />
              </div>
              <div className="form-actions">
                <button type="button" className="btn primary" onClick={() => submitEdit(recipe.id)}>
                  Simpan Edit
                </button>
                <button type="button" className="btn" onClick={cancelEdit}>
                  Batal
                </button>
              </div>
            </div>
          )}
        </article>
      ))}
    </div>
  )
}

export default RecipeList
