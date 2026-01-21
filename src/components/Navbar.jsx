const Navbar = () => {
  return (
    <nav style={{ padding: "1rem", background: "#eee" }}>
      <h2>Navbar</h2>
      <ul style={{ display: "flex", gap: "1rem", listStyle: "none" }}>
        <li><a href="#about">About</a></li>
        <li><a href="#skills">Skills</a></li>
        <li><a href="#projects">Projects</a></li>
        <li><a href="#contact">Contact</a></li>
      </ul>
    </nav>
  );
};

export default Navbar;
