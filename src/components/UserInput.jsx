function UserInput({ inputType, inputValue, onInputChange }) {
  return (
    <div id="user-input">
      <label htmlFor={inputType}>{inputType}</label>
      <input type={inputType} value={inputValue} onChange={onInputChange} />;
    </div>
  );
}

export default UserInput;
