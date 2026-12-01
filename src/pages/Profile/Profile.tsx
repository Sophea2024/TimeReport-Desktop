import { useState } from "react";
import { useAuth } from "../../context/useAuth";
import "./Profile.css";

function Profile() {
  const { user } = useAuth();

  const [username, setUsername] = useState(user?.username ?? "");
  const [displayName, setDisplayName] = useState(user?.displayName ?? "");
  const [password, setPassword] = useState("");
  const [saving, setSaving] = useState(false);

  async function handleSave() {
    if (!username.trim() || !displayName.trim()) {
      alert("Bitte Benutzername und Anzeigename eingeben.");
      return;
    }

    if (
      password.trim() &&
      (password.trim().length < 12 || password.trim().length > 128)
    ) {
      alert("Das neue Passwort muss 12–128 Zeichen lang sein.");
      return;
    }

    try {
      setSaving(true);

      await window.database.updateOwnProfile({
        username: username.trim(),
        displayName: displayName.trim(),
        ...(password.trim() ? { password: password.trim() } : {}),
      });

      setPassword("");
      alert("Dein Profil wurde erfolgreich gespeichert.");
    } catch (error) {
      console.error("Profil konnte nicht gespeichert werden:", error);
      alert(
        "Dein Profil konnte nicht gespeichert werden. Bitte prüfe deine Eingaben.",
      );
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="profile-page">
      <section className="profile-card">
        <div className="profile-header">
          <h1>Mein Profil</h1>
          <p>Verwalte deine persönlichen Zugangsdaten.</p>
        </div>

        <div className="profile-form">
          <div className="form-group">
            <label htmlFor="profile-username">Benutzername</label>
            <input
              id="profile-username"
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              disabled={saving}
            />
          </div>

          <div className="form-group">
            <label htmlFor="profile-displayname">Anzeigename</label>
            <input
              id="profile-displayname"
              type="text"
              value={displayName}
              onChange={(e) => setDisplayName(e.target.value)}
              disabled={saving}
            />
          </div>

          <div className="form-group">
            <label htmlFor="profile-password">Neues Passwort</label>
            <input
              id="profile-password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Leer lassen = unverändert"
              disabled={saving}
            />
          </div>

          <p>Deine Rolle: {user?.role}</p>

          <button type="button" onClick={handleSave} disabled={saving}>
            {saving ? "Wird gespeichert..." : "Änderungen speichern"}
          </button>
        </div>
      </section>
    </div>
  );
}

export default Profile;
