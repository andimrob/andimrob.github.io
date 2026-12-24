import { act, fireEvent, render, screen } from "@testing-library/react";
import { XRayButton, XRayProvider } from "./XRay";

vi.mock("./source", () => ({
  loadSource: vi.fn(
    async () => '<span style="color:#cba6f7">const</span> page = 1;',
  ),
}));

function setUp() {
  return render(
    <XRayProvider>
      <XRayButton />
    </XRayProvider>,
  );
}

const pressX = () =>
  act(() => {
    window.dispatchEvent(new KeyboardEvent("keydown", { key: "x" }));
  });

describe("XRay", () => {
  it("is closed at first", () => {
    setUp();
    expect(screen.queryByTestId("xray-film")).not.toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: /x-ray this page/i }),
    ).toHaveAttribute("aria-pressed", "false");
  });

  it("opens on X and shows the page's source", async () => {
    setUp();
    pressX();
    expect(await screen.findByText("const")).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: /x-ray this page/i }),
    ).toHaveAttribute("aria-pressed", "true");
  });

  it("closes on Escape", async () => {
    setUp();
    pressX();
    await screen.findByText("const");
    act(() => {
      window.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape" }));
    });
    expect(screen.queryByTestId("xray-film")).not.toBeInTheDocument();
  });

  it("opens from the button, for touch screens", async () => {
    setUp();
    fireEvent.click(screen.getByRole("button", { name: /x-ray this page/i }));
    expect(await screen.findByText("const")).toBeInTheDocument();
  });

  it("offers a button to turn it off", async () => {
    setUp();
    pressX();
    fireEvent.click(
      await screen.findByRole("button", { name: "Turn off X-ray" }),
    );
    expect(screen.queryByTestId("xray-film")).not.toBeInTheDocument();
  });

  it("tells screen readers when it turns on and off", async () => {
    setUp();
    pressX();
    expect(await screen.findByRole("status")).toHaveTextContent("X-ray on");
    pressX();
    expect(screen.getByRole("status")).toHaveTextContent("X-ray off");
  });

  it("hides the code layer from screen readers", async () => {
    setUp();
    pressX();
    const film = await screen.findByTestId("xray-film");
    expect(film.closest("[aria-hidden='true']")).not.toBeNull();
  });

  it("follows the pointer", async () => {
    setUp();
    pressX();
    const lens = (await screen.findByTestId("xray-film")).parentElement!
      .parentElement!;
    const move = new MouseEvent("pointermove", { clientX: 200, clientY: 150 });
    act(() => {
      window.dispatchEvent(move);
    });
    expect(lens.style.getPropertyValue("--x")).toBe("200px");
    expect(lens.style.getPropertyValue("--y")).toBe("150px");
  });
});
