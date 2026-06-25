import "./App.css";
import Button from "./components/Button";
import Alert from "./components/Alert";

function App() {
  return (
    <div className="App">
      <div className="button-components-section">
        <Button type="Primary"/>
        <br/>
        <Button type="Secondary"/>
      </div>
      <hr />
      <div className="alert-components-section">
        <Alert type="Error" />
        <Alert type="Warning" />
        <Alert type="Info" />
        <Alert type="Success" />
      </div>
    </div>
  );
}

export default App;
