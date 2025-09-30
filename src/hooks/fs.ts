import { useMutationApi, useQueryApi, useTextApi } from "./useApi";

export const useLs = (path: string) => {
  return useQueryApi<{
    files: Array<string>,
    directories: Array<string>,
  }>(
    ['ls', path],
    `fs/ls?path=${path}`
  );
}

export const useReadFile = (path: string) => {
  return useTextApi(
    ['read', path],
    `fs/read?path=${path}`
  );
}

export const useCreateFile = (
  onSuccess: (data: { success: boolean, error?: string }) => void = () => {},
  onError: (error: Error) => void = () => {}
) => {
  const props = useMutationApi<
  { path: string, content: string },
  { success: boolean, error?: string }>(
    'fs/write',
    onSuccess,
    onError
  );
  return {
    ...props,
    write: props.mutate
  };
}