import Header from "./components/Header";
import InputGroup from "./components/InputGroup";
import UserInput from "./components/UserInput";

function App() {
  return (
    <>
      <Header />
      <InputGroup>
        <UserInput />
        <UserInput />
        <UserInput />
        <UserInput />
      </InputGroup>
    </>
  );
}

export default App;
