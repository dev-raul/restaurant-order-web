import { act, fireEvent } from "@testing-library/react";
import { renderWithContexts } from "@/__test__/helper";
import { AppSidebar } from ".";
import {
  mockedNextAuthSignOut,
  mockedUsePathname,
  mockedUseSession,
} from "@/__test__/jest.setup";

mockedUsePathname.mockReturnValue("/");
mockedUseSession.mockReturnValue({
  status: "authenticated",
  data: { user: { id: 1, name: "Teste", email: "test@mail.com" } },
});

describe("AppSidebar", () => {
  it("should render menu items", async () => {
    const wrapper = renderWithContexts(<AppSidebar />, {
      isPrivateLayout: true,
    });

    expect(wrapper.getByText("Home")).toBeTruthy();
    expect(wrapper.getByText("Sair")).toBeTruthy();
  });

  it("should sign out", async () => {
    mockedNextAuthSignOut.mockResolvedValue(true);
    const wrapper = renderWithContexts(<AppSidebar />, {
      isPrivateLayout: true,
    });

    await act(() => fireEvent.click(wrapper.getByTestId("side-bar-sign-out")));

    expect(wrapper.getByTestId("modal-alert-content")).toBeTruthy();
    expect(wrapper.getByText("Tem certeza que deseja sair?")).toBeTruthy();
    await act(() =>
      fireEvent.click(wrapper.getByTestId("modal-alert-confirm-button"))
    );

    expect(mockedNextAuthSignOut).toHaveBeenCalledWith({
      callbackUrl: "/sign-in",
    });
  });
});
