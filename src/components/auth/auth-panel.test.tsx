import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { AuthPanel } from "@/components/auth/auth-panel";

const mocks = vi.hoisted(() => ({
  signIn: vi.fn(),
  signUp: vi.fn(),
  refresh: vi.fn(),
  toastSuccess: vi.fn(),
  toastError: vi.fn(),
}));

vi.mock("@/lib/auth-client", () => ({
  authClient: {
    signIn: { email: mocks.signIn },
    signUp: { email: mocks.signUp },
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

function fillSignIn() {
  fireEvent.change(screen.getByLabelText("ایمیل"), { target: { value: "ali@example.com" } });
  fireEvent.change(screen.getByLabelText("رمز عبور"), { target: { value: "password123" } });
}

describe("AuthPanel", () => {
  beforeEach(() => {
    mocks.signIn.mockResolvedValue({ error: null });
    mocks.signUp.mockResolvedValue({ error: null });
  });

  it("shows the Persian success toast after a successful sign-in", async () => {
    render(<AuthPanel />);
    fillSignIn();

    fireEvent.click(screen.getByRole("button", { name: "ورود به حساب" }));

    await waitFor(() =>
      expect(mocks.signIn).toHaveBeenCalledWith({ email: "ali@example.com", password: "password123" }),
    );
    await waitFor(() => expect(mocks.toastSuccess).toHaveBeenCalledWith("با موفقیت وارد شدید"));
    expect(mocks.refresh).toHaveBeenCalled();
    expect(screen.getByRole("button", { name: "ورود به حساب" })).toBeEnabled();
  });

  it("shows a Persian server error without a success toast", async () => {
    mocks.signIn.mockResolvedValue({ error: { code: "INVALID_EMAIL_OR_PASSWORD" } });
    render(<AuthPanel />);
    fillSignIn();

    fireEvent.click(screen.getByRole("button", { name: "ورود به حساب" }));

    expect(await screen.findByRole("alert")).toHaveTextContent("ایمیل یا رمز عبور درست نیست.");
    expect(mocks.toastSuccess).not.toHaveBeenCalled();
    expect(screen.getByRole("button", { name: "ورود به حساب" })).toBeEnabled();
  });

  it("recovers from a network failure", async () => {
    mocks.signIn.mockRejectedValue(new Error("offline"));
    render(<AuthPanel />);
    fillSignIn();

    fireEvent.click(screen.getByRole("button", { name: "ورود به حساب" }));

    expect(await screen.findByRole("alert")).toHaveTextContent("خطای شبکه");
    expect(mocks.toastSuccess).not.toHaveBeenCalled();
    expect(screen.getByRole("button", { name: "ورود به حساب" })).toBeEnabled();
  });

  it("shows the success toast after sign-up", async () => {
    render(<AuthPanel />);
    fireEvent.click(screen.getByRole("button", { name: "ثبت‌نام" }));
    fireEvent.change(screen.getByLabelText("نام و نام خانوادگی"), { target: { value: "علی رضایی" } });
    fireEvent.change(screen.getByLabelText("ایمیل"), { target: { value: "ali@example.com" } });
    fireEvent.change(screen.getByLabelText("رمز عبور (دست‌کم ۸ نویسه)"), { target: { value: "password123" } });
    fireEvent.change(screen.getByLabelText("تکرار رمز عبور"), { target: { value: "password123" } });

    fireEvent.click(screen.getByRole("button", { name: "ساخت حساب" }));

    await waitFor(() =>
      expect(mocks.signUp).toHaveBeenCalledWith({
        name: "علی رضایی",
        email: "ali@example.com",
        password: "password123",
      }),
    );
    await waitFor(() => expect(mocks.toastSuccess).toHaveBeenCalledWith("با موفقیت وارد شدید"));
  });
});
