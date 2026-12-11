"use client";

import styles from "./Home.module.css";

interface Props {
  value: string;
  onChange: (v: string) => void;
}

export default function SearchBar({ value, onChange }: Props) {
  return (
    <div className={styles.searchbar}>
      <input
        type="search"
        placeholder="Search products (watch, shirt...)"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        aria-label="Search products"
      />
    </div>
  );
}