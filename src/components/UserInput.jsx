import { useState } from "react";

function UserInput({ inputType, inputValue, onInputChange }) {
  const [userInput, setUserInput] = useState({
    initialInvestment: 10000,
    annualInvestment: 1200,
    expectedReturn: 6,
    duration: 10,
  });

  function handleChange(inputIdentifier, newValue) {
    setUserInput((prevInput) => ({
      ...prevInput,
      [inputIdentifier]: newValue,
    }));
  }

  return (
    <section id="user-input">
      <div className="input-group">
        <p>
          <label htmlFor={inputType}>Initial Investment</label>
          <input
            type="number"
            value={userInput.initialInvestment}
            onChange={(event) =>
              handleChange("initialInvestment", event.target.value)
            }
            required
            name="initialInvestment"
          />
        </p>
        <p>
          <label htmlFor={inputType}>Annual Investment</label>
          <input
            type="number"
            value={userInput.annualInvestment}
            onChange={(event) =>
              handleChange("annualInvestment", event.target.value)
            }
            required
            name="annualInvestment"
          />
        </p>
      </div>
      <div className="input-group">
        <p>
          <label htmlFor={inputType}>Expected Return</label>
          <input
            type="number"
            value={userInput.expectedReturn}
            onChange={(event) =>
              handleChange("expectedReturn", event.target.value)
            }
            required
            name="expectedReturn"
          />
        </p>
        <p>
          <label htmlFor={inputType}>Duration</label>
          <input
            type="number"
            value={userInput.duration}
            onChange={(event) => handleChange("duration", event.target.value)}
            name="duration"
            required
          />
        </p>
      </div>
    </section>
  );
}

export default UserInput;
