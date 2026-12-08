import { calculateInvestmentResults, formatter } from "../util/investment";

export default function Results({ userInput }) {
  const resultData = calculateInvestmentResults(userInput);

  console.log({ userInput });
  console.log({ resultData });
  return (
    <table id="result">
      <thead>
        <tr>
          <th>Year</th>
          <th>Investment Value</th>
          <th>Interest (Year)</th>
          <th>TotalInterest</th>
          <th>Invested Capital</th>
        </tr>
      </thead>
      <tbody>
        {resultData.map((yearData) => (
          <tr key={yearData.year}>
            <td>{yearData.year}</td>
            <td>{formatter.format(yearData.valueEndOfYear)}</td>
            <td>{formatter.format(yearData.interest)}</td>
            <td>
              {formatter.format(
                resultData
                  .slice(0, yearData.year)
                  .reduce((acc, data) => acc + data.interest, 0),
              )}
            </td>
            <td>
              {formatter.format(
                resultData
                  .slice(0, yearData.year)
                  .reduce((acc, data) => acc + data.annualInvestment, 0),
              )}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
