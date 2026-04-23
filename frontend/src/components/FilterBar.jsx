function FilterBar({
  kategoriOptions,
  kesulitanOptions,
  selectedKategori,
  selectedKesulitan,
  onKategoriChange,
  onKesulitanChange,
}) {
  return (
    <div className="filter-bar">
      <div className="filter-field">
        <label htmlFor="kategori">Kategori</label>
        <select
          id="kategori"
          value={selectedKategori}
          onChange={(event) => onKategoriChange(event.target.value)}
        >
          {kategoriOptions.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>
      </div>

      <div className="filter-field">
        <label htmlFor="kesulitan">Kesulitan</label>
        <select
          id="kesulitan"
          value={selectedKesulitan}
          onChange={(event) => onKesulitanChange(event.target.value)}
        >
          {kesulitanOptions.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>
      </div>
    </div>
  )
}

export default FilterBar
