
import SceneViewport from
  "./components/editor/SceneViewport";

import "./App.css";

function App() {
  return (
    <main className="studio">
      <header className="topbar">
        <h2>SaMoToons</h2>
        <span>3D Movie Studio</span>
      </header>

      <section className="workspace">
        <aside className="sidebar">
          <h3>Scene Hierarchy</h3>
          <p>Village</p>
          <p>House</p>
          <p>Trees</p>
          <p>Camera</p>
        </aside>

        <div className="viewport">
          <SceneViewport />
        </div>

        <aside className="inspector">
          <h3>Inspector</h3>
          <p>Select an object to inspect</p>
        </aside>
      </section>

      <footer className="timeline">
        Animation Timeline
      </footer>
    </main>
  );
}

export default App;
