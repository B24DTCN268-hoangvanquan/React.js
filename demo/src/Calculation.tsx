
import React from "react";

const Calculation: React.FC = () => {
  
  const add = (a: number, b: number): number => {
    return a + b;
  };

  const subtract = (a: number, b: number): number => {
    return a - b;
  };

  const multiply = (a: number, b: number): number => {
    return a * b;
  };

  const divide = (a: number, b: number): number => {
    return a / b;
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h2>Danh sách kết quả</h2>
      <ul style={{ listStyle: "disc", display: "inline-block", textAlign: "left" }}>
        <li>10 + 10 = {add(10, 10)}</li>
        <li>10 - 10 = {subtract(10, 10)}</li>
        <li>10 * 10 = {multiply(10, 10)}</li>
        <li>10 / 10 = {divide(10, 10)}</li>
      </ul>
    </div>
  );
};

export default Calculation;
