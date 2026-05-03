// App.test.tsx — Automated tests for the CircleCI Demo App
// Run these tests with: npm test
// These tests use Vitest + React Testing Library.

import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, it, expect } from "vitest";
import App from "./App";

describe("CircleCI Demo App", () => {
  // Test 1: The page title should be visible on load
  it("shows the page title", () => {
    render(<App />);
    expect(screen.getByText("CircleCI Demo App")).toBeTruthy();
  });

  // Test 2: The button should be visible on load
  it("shows the Click me button", () => {
    render(<App />);
    expect(screen.getByText("Click Me")).toBeTruthy();
  });

  // Test 3: The greeting should NOT be visible before clicking
  it("does not show greeting before button is clicked", () => {
    render(<App />);
    expect(screen.queryByTestId("greeting")).toBeNull();
  });

  // Test 4: After clicking the button, the success message should appear
  it("shows Button clicked successfully! after clicking the button", async () => {
    const user = userEvent.setup();
    render(<App />);

    // Click the "Click Me" button
    await user.click(screen.getByText("Click Me"));

    // The success message should now be visible
    const greeting = screen.getByTestId("greeting");
    expect(greeting.textContent).toBe("Button clicked successfully!");
  });
});
