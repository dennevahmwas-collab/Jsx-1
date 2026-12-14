import { render, screen } from "@testing-library/react";
import App from "./App";

test("renders the shop product and personalized greeting", () => {
  render(<App />);

  expect(
    screen.getByRole("heading", { name: /my awesome shop/i })
  ).toBeInTheDocument();
  expect(
    screen.getByRole("heading", { name: /aurora x9 wireless headphones/i })
  ).toBeInTheDocument();
  expect(screen.getByText("Hello, Alex!")).toBeInTheDocument();
  expect(
    screen.getByRole("button", { name: /add to cart/i })
  ).toBeInTheDocument();
});
