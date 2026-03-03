import { renderWithContexts } from "@/__test__/helper";
import { AppHeader } from ".";
import { mockedNextAuthSignOut, mockedUseSession } from "@/__test__/jest.setup";
import { act, fireEvent } from "@testing-library/react";

mockedUseSession.mockReturnValue({
  status: "authenticated",
  data: { user: { id: 1, name: "Teste", email: "test@mail.com" } },
});

describe("AppHeader", () => {
  it("should sign out", async () => {
    mockedNextAuthSignOut.mockResolvedValue(true);
    const wrapper = renderWithContexts(<AppHeader />, {
      isPrivateLayout: true,
    });

    await act(() =>
      fireEvent.click(wrapper.getByTestId("app-header-btn-logout"))
    );

    expect(wrapper.getByTestId("modal-alert-content")).toBeTruthy();
    expect(wrapper.getByText("Tem certeza que deseja sair?")).toBeTruthy();

    fireEvent.click(wrapper.getByTestId("modal-alert-confirm-button"));

    expect(mockedNextAuthSignOut).toHaveBeenCalledWith({
      callbackUrl: "/sign-in",
    });
  });
});
