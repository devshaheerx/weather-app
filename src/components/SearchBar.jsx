import { useEffect, useState } from "react";
import { searchCities } from "../lib/api.js";

export default function SearchBar({ onSelect, onSearch }) {
  const [text, setText] = useState("");
  const [cities, setCities] = useState([]);
  const [active, setActive] = useState(-1); // the suggestion highlighted with the arrow keys
  const query = text.trim();

  // Wait until typing pauses, then look up matching cities.
  useEffect(() => {
    if (query.length < 2) return;
    const controller = new AbortController();
    const timer = setTimeout(() => {
      searchCities(query, controller.signal)
        .then((found) => {
          setCities(found);
          setActive(-1);
        })
        .catch(() => {}); // suggestions are optional, pressing Search still works
    }, 300);
    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [query]);

  const open = query.length >= 2 && cities.length > 0;

  function reset() {
    setText("");
    setCities([]);
    setActive(-1);
  }

  function pick(city) {
    reset();
    onSelect(city);
  }

  function handleChange(e) {
    setText(e.target.value);
    setActive(-1);
    if (e.target.value.trim().length < 2) setCities([]);
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (open && active >= 0) pick(cities[active]);
    else if (query) {
      reset();
      onSearch(query);
    }
  }

  function handleKeyDown(e) {
    if (e.key === "Escape") setCities([]);
    if (!open) return;
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive((active + 1) % cities.length);
    }
    if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive(active <= 0 ? cities.length - 1 : active - 1);
    }
  }

  return (
    <form role="search" onSubmit={handleSubmit} className="relative min-w-0 flex-1 basis-full sm:max-w-md sm:basis-auto">
      <label htmlFor="city" className="sr-only">City</label>
      <input
        id="city"
        type="text"
        value={text}
        onChange={handleChange}
        onKeyDown={handleKeyDown}
        onBlur={() => setCities([])}
        placeholder="Search for a city"
        autoComplete="off"
        spellCheck="false"
        maxLength={80}
        role="combobox"
        aria-expanded={open}
        aria-controls="suggestions"
        aria-autocomplete="list"
        aria-activedescendant={open && active >= 0 ? `city-${active}` : undefined}
        className="h-12 w-full rounded-lg bg-white pl-4 pr-24 text-base font-medium text-ink placeholder:text-slate"
      />
      <button className="absolute right-1.5 top-1.5 h-9 rounded-md bg-zenith px-3.5 text-sm font-bold hover:bg-[#173f87]">Search</button>

      <ul
        id="suggestions"
        role="listbox"
        aria-label="Matching cities"
        hidden={!open}
        className="absolute inset-x-0 top-14 z-10 overflow-hidden rounded-lg bg-white py-1 text-ink shadow-xl"
      >
        {cities.map((city, i) => (
          <li
            key={city.id}
            id={`city-${i}`}
            role="option"
            aria-selected={i === active}
            // onMouseDown runs before the input loses focus, so the click always lands
            onMouseDown={(e) => {
              e.preventDefault();
              pick(city);
            }}
            className="cursor-pointer px-4 py-2.5 hover:bg-ground aria-selected:bg-ground"
          >
            <span className="font-bold">{city.name}</span>{" "}
            <span className="text-slate">{[city.region, city.country].filter(Boolean).join(", ")}</span>
          </li>
        ))}
      </ul>
    </form>
  );
}
