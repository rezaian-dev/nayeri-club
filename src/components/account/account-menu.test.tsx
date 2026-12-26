import { render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { AccountMenu } from "@/components/account/account-menu";

const mocks = vi.hoisted(() => ({
  useSession: vi.fn(),
  signOut: vi.fn(),
  refresh: vi.fn(),
  pathname: vi.fn(),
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
  usePathname: () => mocks.pathname(),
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
    mocks.pathname.mockReturnValue("/");
    mocks.signOut.mockResolvedValue({ error: null });
  });

  it("takes guests directly to the auth panel without an auth dropdown", () => {
    render(<AccountMenu />);

    const authLink = screen.getByRole("link", { name: "ورود یا ساخت حساب" });
    expect(authLink).toHaveAttribute("href", "/account");
    expect(screen.queryByRole("menu")).not.toBeInTheDocument();
    expect(screen.queryByRole("menuitem", { name: "ورود یا ساخت حساب" })).not.toBeInTheDocument();
  });

  it("renders no account control for guests on auth pages", () => {
    mocks.pathname.mockReturnValue("/account");
    const { container } = render(<AccountMenu />);

    expect(container).toBeEmptyDOMElement();
    expect(screen.queryByRole("menu")).not.toBeInTheDocument();
    expect(screen.queryByRole("link", { name: "ورود یا ساخت حساب" })).not.toBeInTheDocument();
  });

  it("shows an avatar dropdown with account links and signs out", async () => {
    mocks.useSession.mockReturnValue({
      data: { user: { name: "علی رضایی", email: "ali@example.com", image: null } },
      isPending: false,
    });
    const user = userEvent.setup();
    render(<AccountMenu />);

    await user.click(screen.getByRole("button", { name: "حساب کاربری" }));

    const menu = await screen.findByRole("menu");
    expect(menu).toHaveAttribute("aria-labelledby", screen.getByTestId("account-menu-trigger").id);
    expect(menu).toHaveAttribute("dir", "rtl");
    expect(screen.getAllByTestId("account-avatar")).toHaveLength(2);
    expect(within(menu).getByRole("menuitem", { name: "سفارش‌های من" })).toHaveAttribute("href", "/account/orders");
    expect(within(menu).getByRole("menuitem", { name: "کیف پول و امتیازها" })).toHaveAttribute("href", "/account#club-wallet");
    expect(within(menu).getByRole("menuitem", { name: "علاقه‌مندی‌ها" })).toHaveAttribute("href", "/account/favorites");
    expect(within(menu).getByRole("menuitem", { name: "گارانتی و سرویس" })).toHaveAttribute("href", "/account/warranty");
    expect(within(menu).getByRole("menuitem", { name: "اعلان‌ها" })).toHaveAttribute("href", "/account/notifications");
    expect(within(menu).getByRole("menuitem", { name: "پروفایل و تنظیمات" })).toHaveAttribute("href", "/account/profile");
    expect(within(menu).queryByRole("menuitem", { name: "ورود یا ساخت حساب" })).not.toBeInTheDocument();

    await user.click(within(menu).getByRole("menuitem", { name: "خروج از حساب" }));

    await waitFor(() => expect(mocks.signOut).toHaveBeenCalledTimes(1));
    await waitFor(() => expect(mocks.toastSuccess).toHaveBeenCalledWith("از حساب خارج شدید"));
    expect(mocks.refresh).toHaveBeenCalled();
  });

  it("keeps a stable disabled trigger while session state is loading", () => {
    mocks.useSession.mockReturnValue({ data: null, isPending: true });
    render(<AccountMenu />);

    expect(screen.getByRole("button", { name: "حساب کاربری" })).toBeDisabled();
    expect(screen.queryByRole("menu")).not.toBeInTheDocument();
  });
});
