function Pagination({ currentPage, totalPages, onPageChange }) {
  return (
    <div className="pagination">
      <button
        type="button"
        className="btn"
        onClick={() => onPageChange(Math.max(1, currentPage - 1))}
        disabled={currentPage === 1}
      >
        Sebelumnya
      </button>
      <span>
        Halaman {currentPage} / {totalPages}
      </span>
      <button
        type="button"
        className="btn"
        onClick={() => onPageChange(Math.min(totalPages, currentPage + 1))}
        disabled={currentPage === totalPages}
      >
        Berikutnya
      </button>
    </div>
  )
}

export default Pagination
