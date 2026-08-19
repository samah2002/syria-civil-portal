import { beforeEach, describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import { http } from "../src/api/http";
import { ServicesProvider, useServices } from "../src/context/ServicesContext";

vi.mock("../src/api/http", () => ({ http: { get: vi.fn() } }));
function Probe() {
  const { services, loading, error } = useServices();
  if (loading) return <span>loading</span>;
  if (error) return <span>{error}</span>;
  return <span>{services[0]?.title}</span>;
}

describe("services API integration", () => {
  beforeEach(() => vi.clearAllMocks());
  it("loads and normalizes services through Axios layer", async () => {
    http.get.mockResolvedValue({
      data: {
        items: [
          {
            id: "birth",
            title: "تسجيل واقعة ولادة",
            icon: "Baby",
            docs: [],
            steps: [],
          },
        ],
        count: 1,
      },
    });
    render(
      <ServicesProvider>
        <Probe />
      </ServicesProvider>,
    );
    expect(screen.getByText("loading")).toBeTruthy();
    expect(await screen.findByText("تسجيل واقعة ولادة")).toBeTruthy();
    expect(http.get).toHaveBeenCalledWith("/services");
  });
  it("surfaces a clear API error", async () => {
    http.get.mockRejectedValue({ message: "تعذر الاتصال بخادم الخدمات" });
    render(
      <ServicesProvider>
        <Probe />
      </ServicesProvider>,
    );
    expect(await screen.findByText("تعذر الاتصال بخادم الخدمات")).toBeTruthy();
  });
});
