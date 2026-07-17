import "./Header.css";

function Header() {
  const today = new Date().toLocaleDateString("de-DE");

  return (
    <header className="header">
      <div>
        <h2>TimeReport Desktop</h2>
      </div>

      <div className="header-right">
        <span>{today}</span>

        <div className="user">
          👤 Gast
        </div>
      </div>
    </header>
  );
}

export default Header;