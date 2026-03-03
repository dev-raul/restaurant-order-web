import "@testing-library/jest-dom";

// window
window.HTMLElement.prototype.scrollIntoView = jest.fn();
global.ResizeObserver = class MockedResizeObserver {
  observe = jest.fn();
  unobserve = jest.fn();
  disconnect = jest.fn();
};

Object.defineProperty(navigator, "clipboard", {
  writable: true,
  value: {
    writeText: jest.fn().mockResolvedValue(undefined),
  },
});
Object.defineProperty(window, "matchMedia", {
  writable: true,
  value: jest.fn().mockImplementation((query) => ({
    matches: false,
    media: query,
    onchange: null,
    addListener: jest.fn(), // Deprecated
    removeListener: jest.fn(), // Deprecated
    addEventListener: jest.fn(),
    removeEventListener: jest.fn(),
    dispatchEvent: jest.fn(),
  })),
});
jest.mock("sonner");

export const mockedUseRouter = jest.fn();
export const mockedUseSearchParams = jest.fn();
export const mockedSearchParamsGet = jest.fn();
export const mockedUsePathname = jest.fn();
export const mockedUseParams = jest.fn();

mockedUseSearchParams.mockReturnValue({
  get: mockedSearchParamsGet,
  toString: jest.fn().mockReturnValue(""),
});
jest.mock("next/navigation", () => ({
  useRouter: mockedUseRouter,
  useSearchParams: mockedUseSearchParams,
  useParams: mockedUseParams,
  usePathname: mockedUsePathname,
}));

export const mockedUseSession = jest.fn();
export const mockedNextAuthSignIn = jest.fn();
export const mockedNextAuthSignOut = jest.fn();

jest.mock("next-auth/react", () => ({
  ...jest.requireActual("next-auth/react"),
  useSession: mockedUseSession,
  signIn: mockedNextAuthSignIn,
  signOut: mockedNextAuthSignOut,
  SessionProvider: ({ children }: { children?: React.ReactNode }) => {
    return <div>{children}</div>;
  },
}));

export const mockedUseQuery = jest.fn();
jest.mock("@tanstack/react-query", () => ({
  ...jest.requireActual("@tanstack/react-query"),
  useQuery: mockedUseQuery,
}));

export const mockGetUniqueNumberId = jest.fn();
jest.mock("../src/utils/number", () => ({
  ...jest.requireActual("../src/utils/number"),
  getUniqueNumberId: mockGetUniqueNumberId,
}));
