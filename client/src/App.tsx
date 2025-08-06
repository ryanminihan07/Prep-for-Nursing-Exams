import { Route, Switch } from "wouter";

function App() {
  return (
    <div style={{ padding: "20px", backgroundColor: "#f0f9ff" }}>
      <h1 style={{ color: "#16a34a", fontSize: "32px", marginBottom: "20px" }}>
        Prep for Nursing Exams
      </h1>
      <p style={{ fontSize: "18px", color: "#333", marginBottom: "10px" }}>
        ✅ React is loading successfully
      </p>
      <p style={{ fontSize: "18px", color: "#333", marginBottom: "10px" }}>
        ✅ App component is rendering
      </p>
      <p style={{ fontSize: "16px", color: "#666" }}>
        If you see this, the basic app is working. The issue was with complex imports.
      </p>
      <hr style={{ margin: "20px 0", border: "1px solid #ddd" }} />
      <Switch>
        <Route path="/">
          <div>
            <h2 style={{ color: "#16a34a" }}>Homepage Content</h2>
            <p>Welcome to the nursing exam preparation platform.</p>
          </div>
        </Route>
        <Route>
          <div>
            <h2>404 - Page Not Found</h2>
          </div>
        </Route>
      </Switch>
    </div>
  );
}

export default App;