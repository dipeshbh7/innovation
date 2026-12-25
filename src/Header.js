import React from "react";
import { Link } from "react-router-dom";
export default function Header() {
  return (
    <header>
      <h2>My Website</h2>

      <nav>
        <a href="/">Home</a>
        <a href="/about">About</a>
        <a href="/contact">Contact</a>
      </nav>
    </header>
  );
}