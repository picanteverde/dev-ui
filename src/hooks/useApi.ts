import { useMutation, useQuery } from "@tanstack/react-query";

const baseUrl = 'http://192.168.1.18:3000';



export const useQueryApi = <T>(queryKey: Array<string>, path: string, staleTime: number = 1000 * 60 * 5) => 
  useQuery({
    queryKey,
    staleTime, 
    queryFn: () =>
      fetch(
        `${baseUrl}/${path}`,
        {
          ...(localStorage.getItem('token') && {
            headers: {
              'Authorization': `Bearer ${localStorage.getItem('token')}`
            }
          })
        }
      ).then((res) =>
        res.json() as Promise<T & { success: boolean, error?: string }>,
      ),
  });

  export const useTextApi = (queryKey: Array<string>, path: string, staleTime: number = 1000 * 60 * 5) => 
    useQuery({
      queryKey,
      staleTime, 
      queryFn: () =>
        fetch(
          `${baseUrl}/${path}`,
          {
            ...(localStorage.getItem('token') && {
              headers: {
                'Authorization': `Bearer ${localStorage.getItem('token')}`
              }
            })
          }
        ).then((res) =>
          res.text() as Promise<string>,
        ),
    });

export const useMutationApi = <TIN, TOUT>(
  path: string,
  onSuccess: (data: TOUT) => void = () => {},
  onError: (error: Error) => void = () => {}
) => {
  return useMutation({
    mutationFn: (data: TIN) =>
      fetch(
        `${baseUrl}/${path}`,
        {
          method: 'POST',
          body: JSON.stringify(data),
          headers: {
            'Content-Type': 'application/json',
            ...(localStorage.getItem('token') && {
              'Authorization': `Bearer ${localStorage.getItem('token')}`
            })
          },
        }
      ).then((res) => res.json() as Promise<TOUT & { success: boolean, error?: string }>),
    onSuccess: (data) => {
      if(data.success) {
        onSuccess(data);
      } else {
        onError(new Error(data.error || 'Unknown error'));
      }
    },
    onError,
  });
}

