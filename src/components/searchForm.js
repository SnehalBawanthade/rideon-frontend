import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/searchForm.css";

const SearchForm = () => {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    from: "",
    to: "",
    date: "",
    passengers: 1,
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSearch = (e) => {
    e.preventDefault();

    const { from, to, date, passengers } = form;
    navigate(`/rides?from=${from}&to=${to}&date=${date}&passengers=${passengers}`);
  };

  return (
    <form className="search-box" onSubmit={handleSearch}>
      <input
        name="from"
        placeholder="From"
        value={form.from}
        onChange={handleChange}
        required
      />
      <input
        name="to"
        placeholder="To"
        value={form.to}
        onChange={handleChange}
        required
      />
      <input
        type="date"
        name="date"
        value={form.date}
        onChange={handleChange}
        required
      />
      <input
        type="number"
        name="passengers"
        min="1"
        max="6"
        placeholder="No. of passengers (e.g. 1–4)"
        value={form.passengers}
        onChange={handleChange}
        required
      />
      <button type="submit">Search Ride</button>
    </form>
  );
};

export default SearchForm;
