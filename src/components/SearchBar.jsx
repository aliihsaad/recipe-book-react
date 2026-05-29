function SearchBar({ searchTerm, onSearchChange }) {
  return (
    <div className="search-bar">
      <input
        type="search"
        value={searchTerm}
        onChange={function(event) {
          onSearchChange(event.target.value);
        }}
        placeholder="Search recipes..."
      />
    </div>
  );
}

export default SearchBar;
