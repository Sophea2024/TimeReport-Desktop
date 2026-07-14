function App() {
  return (
    <div>
      <h1>TimeReport Desktop</h1>

      <p>Arbeitszeit erfassen</p>

      <label>
        Datum:
        <input type="date" />
      </label>

      <br /><br />

      <label>
        Arbeitsbeginn:
        <input type="time" />
      </label>

      <br /><br />

      <label>
        Arbeitsende:
        <input type="time" />
      </label>

      <br /><br />

      <label>
        Pause (Minuten):
        <input type="number" />
      </label>

      <br /><br />

      <button>
        Speichern
      </button>

    </div>
  );
}

export default App;