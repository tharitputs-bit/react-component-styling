import "./App.css";
import Alert from "./components/Alert";
import Button from "./components/Button";

function App() {
  return (
    <div className="App">
      <div className="button-components-section">
        <Button variant="primary">Large</Button>
        <Button variant="secondary">Large</Button>
      </div>
      <hr />
      <div className="alert-components-section">
        <Alert severity="error" />
        <Alert severity="warning" />
        <Alert severity="info" />
        <Alert severity="success" />
      </div>
    </div>
  );
}

export default App;
