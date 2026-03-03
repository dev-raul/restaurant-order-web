import {
  DEFAULT_ERROR_MESSAGE,
  DEFAULT_ERROR_MESSAGE_SUFFIX,
} from "./constants";

export function getErrorMessage(err?: any) {
  const _error = err?.response?.data?.message as string;

  if (err?.response?.data?.status === 500)
    return `Ocorreu um erro interno no servidor. ${DEFAULT_ERROR_MESSAGE_SUFFIX}`;

  if (_error)
    return _error?.endsWith(".")
      ? `${_error} ${DEFAULT_ERROR_MESSAGE_SUFFIX}`
      : `${_error}. ${DEFAULT_ERROR_MESSAGE_SUFFIX}`;

  return DEFAULT_ERROR_MESSAGE;
}
