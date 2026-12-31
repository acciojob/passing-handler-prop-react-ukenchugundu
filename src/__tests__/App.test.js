import React from "react";
import { cleanup, fireEvent, render } from "@testing-library/react";
import App from "../components/App";

afterEach(cleanup);

describe("Passing Handler Prop in React", () => {
  test("renders heading, three colour buttons, and three fix-box selections", () => {
    const { container } = render(<App />);

    const heading = container.querySelector("h5.heading");
    expect(heading).not.toBeNull();
    expect(heading.textContent).toBe(
      "Select the gradient and then the Box to change the color"
    );

    const blueBtn = container.querySelector("button.btn-blue");
    const orangeBtn = container.querySelector("button.btn-orange");
    const greenBtn = container.querySelector("button.btn-green");
    expect(blueBtn && blueBtn.textContent).toBe("Blue");
    expect(orangeBtn && orangeBtn.textContent).toBe("Orange");
    expect(greenBtn && greenBtn.textContent).toBe("Green");

    const boxes = container.querySelectorAll(".fix-box");
    expect(boxes.length).toBe(3);
  });

  test("applies selected colour to clicked fix-box independently", () => {
    const { container } = render(<App />);
    const blueBtn = container.querySelector("button.btn-blue");
    const orangeBtn = container.querySelector("button.btn-orange");
    const greenBtn = container.querySelector("button.btn-green");
    const boxes = container.querySelectorAll(".fix-box");

    fireEvent.click(blueBtn);
    fireEvent.click(boxes[0]);
    expect(boxes[0].style.background).toBe("rgb(34, 193, 195)");
    expect(boxes[1].style.background).toBe("");
    expect(boxes[2].style.background).toBe("");

    fireEvent.click(orangeBtn);
    fireEvent.click(boxes[1]);
    expect(boxes[0].style.background).toBe("rgb(34, 193, 195)");
    expect(boxes[1].style.background).toBe("rgb(221, 112, 18)");

    fireEvent.click(greenBtn);
    fireEvent.click(boxes[2]);
    expect(boxes[2].style.background).toBe("rgb(44, 209, 88)");

    fireEvent.click(boxes[0]);
    expect(boxes[0].style.background).toBe("rgb(44, 209, 88)");
  });
});
