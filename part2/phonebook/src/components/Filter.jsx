const Filter = ({ search, onSearchChange }) => {
  return (
    <div>
      filter shown with <input
        value={search}
        onChange={onSearchChange}
      />
    </div>
  )
}

export default Filter
