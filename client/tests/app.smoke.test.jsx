import { StrictMode } from "react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import App from "../src/App";
import { AppProvider } from "../src/context/AppContext";
import { ServicesProvider } from "../src/context/ServicesContext";
import { ErrorBoundary } from "../src/components/AppUtilities";

beforeEach(() => {
  localStorage.clear();
  window.scrollTo = vi.fn(() => Promise.resolve());
});
const renderRoute = (route) =>
  render(
    <StrictMode>
      <ErrorBoundary>
        <MemoryRouter initialEntries={[route]}>
          <ServicesProvider initialServices={[]}>
            <AppProvider>
              <App />
            </AppProvider>
          </ServicesProvider>
        </MemoryRouter>
      </ErrorBoundary>
    </StrictMode>,
  );

describe("application smoke tests", () => {
  it("renders the home page without falling into the error boundary", () => {
    renderRoute("/");
    expect(screen.getByText("معاملتك المدنية")).toBeTruthy();
    expect(screen.queryByText("حدث خطأ غير متوقع")).toBeNull();
  });
  it("renders login and services routes", () => {
    const { unmount } = renderRoute("/login");
    expect(screen.getByRole("heading", { name: "تسجيل الدخول" })).toBeTruthy();
    unmount();
    renderRoute("/services");
    expect(
      screen.getByRole("heading", { name: "الخدمات الإلكترونية" }),
    ).toBeTruthy();
  });
  it("recovers safely from an invalid legacy session", () => {
    localStorage.setItem("user", JSON.stringify({ role: "unknown" }));
    renderRoute("/");
    expect(screen.getByText("معاملتك المدنية")).toBeTruthy();
    expect(screen.queryByText("حدث خطأ غير متوقع")).toBeNull();
  });
  it("blocks clipboard operations at application level", () => {
    renderRoute("/");
    const event = new Event("copy", { bubbles: true, cancelable: true });
    document.dispatchEvent(event);
    expect(event.defaultPrevented).toBe(true);
  });
  it("requires an employee to study citizen data before a decision", () => {
    localStorage.setItem(
      "user",
      JSON.stringify({
        id: 2,
        name: "ليلى حسن",
        role: "employee",
        email: "employee@demo.sy",
      }),
    );
    renderRoute("/employee/requests/REQ-2026-00421");
    expect(
      screen.getByRole("heading", { name: "بيانات المواطن والطلب" }),
    ).toBeTruthy();
    expect(
      screen.getByRole("heading", { name: "الوثائق المرفقة" }),
    ).toBeTruthy();
    expect(screen.getByRole("heading", { name: "قائمة التحقق" })).toBeTruthy();
    const accept = screen.getByRole("button", { name: "قبول الطلب وإكماله" });
    expect(accept.disabled).toBe(true);
    screen.getAllByRole("checkbox").forEach((box) => fireEvent.click(box));
    expect(accept.disabled).toBe(false);
  });
});
