import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { AccountMenu } from "@/components/account/account-menu";

const mocks = vi.hoisted(() => ({
  useSession: vi.fn(),
  signOut: vi.fn(),
  refresh: vi.fn(),
  toastSuccess: vi.fn(),
  toastError: vi.fn(),
}));

vi.mock("@/lib/auth-client", () => ({
  authClient: {
    useSession: mocks.useSession,
    signOut: mocks.signOut,
  },
}));

vi.mock("next/navigation", () => ({
  useRouter: () => ({ refresh: mocks.refresh }),
}));

vi.mock("sonner", () => ({
  toast: {
    success: mocks.toastSuccess,
    error: mocks.toastError,
  },
}));

describe("AccountMenu", () => {
  beforeEach(() => {
    mocks.useSession.mockReturnValue({ data: null, isPending: false });
    mocks.signOut.mockResolvedValue({ error: null });
  });

  it("opens a dropdown with sign-in for a signed-out visitor", async () => {
    const user = userEvent.setup();
    render(<AccountMenu />);

    await user.click(screen.getByRole("button", { name: "حساب کاربری" }));

    const menu = await screen.findByRole("menu");
    expect(menu).toBeInTheDocument();
    expect(menu).toHaveAttribute("aria-labelledby", screen.getByTestId("account-menu-trigger").id);
    expect(menu).toHaveAttribute("dir", "rtl");
    expect(screen.getByRole("menuitem", { name: "ورود یا ساخت حساب" })).toBeInTheDocument();
  });

  it("shows account links and signs out from the dropdown", async () => {
    mocks.useSession.mockReturnValue({
      data: { user: { name: "علی رضایی", email: "ali@example.com" } },
      isPending: false,
    });
    const user = userEvent.setup();
    render(<AccountMenu />);

    await user.click(screen.getByRole("button", { name: "حساب کاربری" }));

    expect(await screen.findByText("علی رضایی")).toBeInTheDocument();
    expect(screen.getByRole("menuitem", { name: "سفارش‌های من" })).toBeInTheDocument();
    await user.click(screen.getByRole("menuitem", { name: "خروج از حساب" }));

    await waitFor(() => expect(mocks.signOut).toHaveBeenCalledTimes(1));
    await waitFor(() => expect(mocks.toastSuccess).toHaveBeenCalledWith("از حساب خارج شدید"));
    expect(mocks.refresh).toHaveBeenCalled();
  });

  it("keeps the menu accessible while session state is loading", async () => {
    mocks.useSession.mockReturnValue({ data: null, isPending: true });
    const user = userEvent.setup();
    render(<AccountMenu />);

    await user.click(screen.getByRole("button", { name: "حساب کاربری" }));

    expect(await screen.findByRole("menuitem", { name: "در حال بررسی حساب…" })).toHaveAttribute("aria-disabled", "true");
  });
});
