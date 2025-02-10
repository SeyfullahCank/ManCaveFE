import { useInfiniteQuery } from '@tanstack/react-query';
import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { User } from '../types/users-types';

interface PageResponse {
  page: number;
  per_page: number;
  total: number;
  total_pages: number;
  data: User[];
}

function useUsers() {
  const [users, setUsers] = useState<User[]>([]);

  const getNextPageParam = (lastPage: PageResponse) => {
    if (!lastPage) return undefined;

    if (lastPage.total_pages > lastPage.page) {
      return lastPage.page + 1;
    }
    if (lastPage.total_pages === lastPage.page) {
      return undefined;
    }
  };

  const fetchUsers = async ({ pageParam = 1 }) => {
    const params = new URLSearchParams({
      page: pageParam.toString(),
      per_page: '3',
    }).toString();

    const response = await fetch('https://reqres.in/api/users?' + params, {
      method: 'GET',
    });

    const responseJson = await response.json();

    if (!response.ok) {
      toast.error(responseJson);
      return Promise.reject(new Error(''));
    }

    return responseJson as PageResponse;
  };

  const { data, fetchNextPage, hasNextPage, isFetching, refetch } = useInfiniteQuery({
    queryKey: ['users'],
    queryFn: fetchUsers,
    initialPageParam: 1,
    refetchOnWindowFocus: false,
    staleTime: 0,
    getNextPageParam: (lastPage, pages) => getNextPageParam(lastPage),
  });

  useEffect(() => {
    setUsers(data?.pages?.flatMap(x => x.data) || []);
  }, [data]);

  return { users, hasNextPage, fetchNextPage };
}

export default useUsers;
