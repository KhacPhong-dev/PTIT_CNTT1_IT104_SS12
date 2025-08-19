
function Header() {
  return (
    <header style={{ background: "#d1d5db", padding: "10px", textAlign: "center" }}>
      Header
    </header>
  );
}

function Menu() {
  return (
    <aside style={{ background: "#1e3a8a", color: "white", padding: "10px", width: "150px" }}>
      Menu
    </aside>
  );
}

function Main() {
  return (
    <main style={{ flex: 1, padding: "20px", textAlign: "center" }}>
      Main
    </main>
  );
}

function Footer() {
  return (
    <footer style={{ background: "#cbd5e1", padding: "10px", textAlign: "center" }}>
      Footer
    </footer>
  );
}

export default function B6() {
  return (
    <div style={{ display: "flex", flexDirection: "column", height: "100vh" }}>
      <Header />
      <div style={{ display: "flex", flex: 1 }}>
        <Menu />
        <Main />
      </div>
      <Footer />
    </div>
  );
}
