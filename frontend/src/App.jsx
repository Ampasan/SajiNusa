import { useEffect, useMemo, useState } from 'react'
import { createResep, deleteResep, getResep, updateResep } from './services/resepApi'
import FilterBar from './components/FilterBar'
import Pagination from './components/Pagination'
import RecipeForm from './components/RecipeForm'
import RecipeList from './components/RecipeList'
import './App.css'

const PAGE_SIZE = 4

function App() {
  const [recipes, setRecipes] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [selectedKategori, setSelectedKategori] = useState('Semua')
  const [selectedKesulitan, setSelectedKesulitan] = useState('Semua')
  const [currentPage, setCurrentPage] = useState(1)
  const [submitFeedback, setSubmitFeedback] = useState({ type: '', message: '' })
  const [listFeedback, setListFeedback] = useState({ type: '', message: '' })
  const [isFormModalOpen, setIsFormModalOpen] = useState(false)

  const loadRecipes = async () => {
    try {
      setLoading(true)
      setError('')
      const data = await getResep()
      setRecipes(Array.isArray(data) ? data : [])
    } catch (err) {
      setError(err?.response?.data?.message || 'Gagal mengambil data resep')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    let cancelled = false

    const fetchInitialData = async () => {
      try {
        const data = await getResep()
        if (!cancelled) {
          setRecipes(Array.isArray(data) ? data : [])
          setError('')
        }
      } catch (err) {
        if (!cancelled) {
          setError(err?.response?.data?.message || 'Gagal mengambil data resep')
        }
      } finally {
        if (!cancelled) {
          setLoading(false)
        }
      }
    }

    fetchInitialData()

    return () => {
      cancelled = true
    }
  }, [])

  const kategoriOptions = useMemo(() => {
    const values = new Set(recipes.map((item) => item.kategori).filter(Boolean))
    return ['Semua', ...Array.from(values)]
  }, [recipes])

  const kesulitanOptions = useMemo(() => {
    const values = new Set(recipes.map((item) => item.kesulitan).filter(Boolean))
    return ['Semua', ...Array.from(values)]
  }, [recipes])

  const filteredRecipes = useMemo(() => {
    return recipes.filter((recipe) => {
      const matchKategori =
        selectedKategori === 'Semua' || recipe.kategori === selectedKategori
      const matchKesulitan =
        selectedKesulitan === 'Semua' || recipe.kesulitan === selectedKesulitan
      return matchKategori && matchKesulitan
    })
  }, [recipes, selectedKategori, selectedKesulitan])

  const activeFilterCount = useMemo(() => {
    let count = 0
    if (selectedKategori !== 'Semua') count += 1
    if (selectedKesulitan !== 'Semua') count += 1
    return count
  }, [selectedKategori, selectedKesulitan])

  const totalPages = Math.max(1, Math.ceil(filteredRecipes.length / PAGE_SIZE))
  const safeCurrentPage = Math.min(currentPage, totalPages)

  const paginatedRecipes = useMemo(() => {
    const start = (safeCurrentPage - 1) * PAGE_SIZE
    return filteredRecipes.slice(start, start + PAGE_SIZE)
  }, [safeCurrentPage, filteredRecipes])

  const handleCreateRecipe = async (payload) => {
    try {
      setSubmitFeedback({ type: '', message: '' })
      await createResep(payload)
      setSubmitFeedback({ type: 'success', message: 'Resep berhasil ditambahkan.' })
      await loadRecipes()
    } catch (err) {
      setSubmitFeedback({
        type: 'error',
        message: err?.response?.data?.message || 'Gagal menambahkan resep.',
      })
    }
  }

  const handleDeleteRecipe = async (id) => {
    const confirmed = window.confirm('Yakin ingin menghapus resep ini?')
    if (!confirmed) return

    try {
      setListFeedback({ type: '', message: '' })
      await deleteResep(id)
      setListFeedback({ type: 'success', message: 'Resep berhasil dihapus.' })
      await loadRecipes()
    } catch (err) {
      setListFeedback({
        type: 'error',
        message: err?.response?.data?.message || 'Gagal menghapus resep.',
      })
    }
  }

  const handleEditRecipe = async (id, payload) => {
    const confirmed = window.confirm('Yakin ingin menyimpan perubahan resep ini?')
    if (!confirmed) return

    try {
      setListFeedback({ type: '', message: '' })
      await updateResep(id, payload)
      setListFeedback({ type: 'success', message: 'Resep berhasil diperbarui.' })
      await loadRecipes()
    } catch (err) {
      setListFeedback({
        type: 'error',
        message: err?.response?.data?.message || 'Gagal memperbarui resep.',
      })
      throw err
    }
  }

  return (
    <main className="app">
      <header className="page-header">
        <div className="header-copy">
          <p className="eyebrow">Recipe Workspace</p>
          <h1>SajiNusa</h1>
          <p>
            Koleksi resep nusantara dengan alur kerja yang ringkas. Kelola, filter, dan
            perbarui resep dalam satu dashboard.
          </p>
          <div className="header-stats">
            <span className="stat-pill">Total Resep: {recipes.length}</span>
            <span className="stat-pill">Filter Aktif: {activeFilterCount}</span>
          </div>
        </div>
        <button type="button" className="cta-add-btn" onClick={() => setIsFormModalOpen(true)}>
          <span className="cta-add-icon">+</span>
          Tambah Resep
        </button>
      </header>

      {isFormModalOpen && (
        <div className="modal-overlay" onClick={() => setIsFormModalOpen(false)}>
          <div className="modal-card section-card" onClick={(event) => event.stopPropagation()}>
            <div className="modal-header">
              <h2>Tambah Resep</h2>
              <button type="button" className="btn" onClick={() => setIsFormModalOpen(false)}>
                Tutup
              </button>
            </div>
            <RecipeForm
              onSubmitRecipe={handleCreateRecipe}
              feedback={submitFeedback}
              onSubmitSuccess={() => setIsFormModalOpen(false)}
            />
          </div>
        </div>
      )}

      <div className="content-grid">
        <section className="section-card filter-section">
          <div className="section-head">
            <h2>Filter Resep</h2>
            <p>Sesuaikan kategori dan tingkat kesulitan.</p>
          </div>
          <FilterBar
            kategoriOptions={kategoriOptions}
            kesulitanOptions={kesulitanOptions}
            selectedKategori={selectedKategori}
            selectedKesulitan={selectedKesulitan}
            onKategoriChange={(value) => {
              setSelectedKategori(value)
              setCurrentPage(1)
            }}
            onKesulitanChange={(value) => {
              setSelectedKesulitan(value)
              setCurrentPage(1)
            }}
          />
        </section>

        <section className="section-card list-section">
          <div className="section-head">
            <h2>Daftar Resep</h2>
            <p>
              Menampilkan {filteredRecipes.length} resep
              {filteredRecipes.length !== recipes.length ? ' setelah filter diterapkan.' : '.'}
            </p>
          </div>
          {loading && <p>Memuat data resep...</p>}
          {!loading && error && <p className="feedback error">{error}</p>}
          {!loading && !error && (
            <>
              {listFeedback.message && (
                <p className={`feedback ${listFeedback.type === 'success' ? 'success' : 'error'}`}>
                  {listFeedback.message}
                </p>
              )}
              <RecipeList
                recipes={paginatedRecipes}
                onDeleteRecipe={handleDeleteRecipe}
                onEditRecipe={handleEditRecipe}
              />
              <Pagination
                currentPage={safeCurrentPage}
                totalPages={totalPages}
                onPageChange={setCurrentPage}
              />
            </>
          )}
        </section>
      </div>
    </main>
  )
}

export default App
