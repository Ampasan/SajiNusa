import { useState } from 'react'

const kategoriOptions = ['Makanan', 'Minuman']
const kesulitanOptions = ['Mudah', 'Sedang', 'Sulit']

const initialForm = {
  nama: '',
  kategori: 'Makanan',
  kesulitan: 'Mudah',
  bahan: [''],
  langkah: [''],
}

function RecipeForm({ onSubmitRecipe, feedback, onSubmitSuccess }) {
  const [form, setForm] = useState(initialForm)
  const [submitting, setSubmitting] = useState(false)
  const [validationError, setValidationError] = useState('')

  const updateField = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }))
  }

  const updateListField = (field, index, value) => {
    const next = [...form[field]]
    next[index] = value
    setForm((prev) => ({ ...prev, [field]: next }))
  }

  const addListField = (field) => {
    setForm((prev) => ({ ...prev, [field]: [...prev[field], ''] }))
  }

  const removeListField = (field, index) => {
    setForm((prev) => ({
      ...prev,
      [field]: prev[field].filter((_, idx) => idx !== index),
    }))
  }

  const resetForm = () => {
    setForm(initialForm)
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setValidationError('')

    const cleanedBahan = form.bahan.map((item) => item.trim()).filter(Boolean)
    const cleanedLangkah = form.langkah.map((item) => item.trim()).filter(Boolean)

    if (!form.nama.trim()) {
      setValidationError('Nama resep wajib diisi.')
      return
    }

    if (cleanedBahan.length < 1) {
      setValidationError('Minimal ada 1 bahan.')
      return
    }

    if (cleanedLangkah.length < 1) {
      setValidationError('Minimal ada 1 langkah.')
      return
    }

    const confirmed = window.confirm('Yakin ingin menambahkan resep ini?')
    if (!confirmed) {
      return
    }

    try {
      setSubmitting(true)
      await onSubmitRecipe({
        nama: form.nama.trim(),
        kategori: form.kategori,
        kesulitan: form.kesulitan,
        bahan: cleanedBahan,
        langkah: cleanedLangkah,
      })
      resetForm()
      if (onSubmitSuccess) {
        onSubmitSuccess()
      }
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <section className="form-section">
      <p className="form-intro">Isi detail resep dengan lengkap agar mudah dipahami tim.</p>
      <form className="form-grid" onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="nama">Nama Resep</label>
          <input
            id="nama"
            value={form.nama}
            onChange={(event) => updateField('nama', event.target.value)}
            placeholder="Contoh: Nasi Goreng"
          />
        </div>

        <div className="form-group">
          <label htmlFor="kategori-input">Kategori</label>
          <select
            id="kategori-input"
            value={form.kategori}
            onChange={(event) => updateField('kategori', event.target.value)}
          >
            {kategoriOptions.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="kesulitan-input">Tingkat Kesulitan</label>
          <select
            id="kesulitan-input"
            value={form.kesulitan}
            onChange={(event) => updateField('kesulitan', event.target.value)}
          >
            {kesulitanOptions.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label>Bahan</label>
          <p className="field-hint">Tambahkan bahan satu per baris input.</p>
          <div className="dynamic-list">
            {form.bahan.map((item, index) => (
              <div className="dynamic-item" key={`bahan-${index + 1}`}>
                <input
                  value={item}
                  onChange={(event) =>
                    updateListField('bahan', index, event.target.value)
                  }
                  placeholder={`Bahan ${index + 1}`}
                />
                <button
                  type="button"
                  className="btn danger"
                  onClick={() => removeListField('bahan', index)}
                  disabled={form.bahan.length === 1}
                >
                  Hapus
                </button>
              </div>
            ))}
          </div>
          <button type="button" className="btn" onClick={() => addListField('bahan')}>
            + Tambah Bahan
          </button>
        </div>

        <div className="form-group">
          <label>Langkah</label>
          <p className="field-hint">Tulis langkah secara ringkas dan berurutan.</p>
          <div className="dynamic-list">
            {form.langkah.map((item, index) => (
              <div className="dynamic-item" key={`langkah-${index + 1}`}>
                <textarea
                  value={item}
                  onChange={(event) =>
                    updateListField('langkah', index, event.target.value)
                  }
                  placeholder={`Langkah ${index + 1}`}
                  rows={2}
                />
                <button
                  type="button"
                  className="btn danger"
                  onClick={() => removeListField('langkah', index)}
                  disabled={form.langkah.length === 1}
                >
                  Hapus
                </button>
              </div>
            ))}
          </div>
          <button
            type="button"
            className="btn"
            onClick={() => addListField('langkah')}
          >
            + Tambah Langkah
          </button>
        </div>

        <div className="form-actions">
          <button type="submit" className="btn primary" disabled={submitting}>
            {submitting ? 'Menyimpan...' : 'Simpan Resep'}
          </button>
          <button type="button" className="btn secondary" onClick={resetForm}>
            Reset
          </button>
        </div>

        {validationError && <p className="feedback error">{validationError}</p>}
        {feedback.message && (
          <p className={`feedback ${feedback.type === 'success' ? 'success' : 'error'}`}>
            {feedback.message}
          </p>
        )}
      </form>
    </section>
  )
}

export default RecipeForm
