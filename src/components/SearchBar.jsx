import './SearchBar.css';

function SearchBar({ searchTerm, onSearchChange, totalRecords }) {
  return (
    <div className="search-bar-container">
      <div className="search-header">
        <h2>Member Records</h2>
        <span className="record-count">{totalRecords} {totalRecords === 1 ? 'Record' : 'Records'}</span>
      </div>
      <div className="search-input-wrapper">
        <svg className="search-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="11" cy="11" r="8" />
          <path d="M21 21l-4.35-4.35" />
        </svg>
        <input
          type="text"
          placeholder="Search by Insurance ID, First Name, or Last Name..."
          value={searchTerm}
          onChange={(e) => onSearchChange(e.target.value)}
          className="search-input"
        />
      </div>
    </div>
  );
}

export default SearchBar;
