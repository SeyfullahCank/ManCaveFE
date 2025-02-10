import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

interface CurrentPage {
  name: string;
  route: string;
}

type CurrentLayoutState = {
  currentPage: CurrentPage | null;
  actions: LayoutActions;
};

type LayoutActions = {
  setCurrentPage: (page: CurrentPage) => void;
  clearCurrentPage: () => void;
};

const useLayoutStore = create<CurrentLayoutState>()(
  persist(
    (set, get) => ({
      currentPage: null,
      actions: {
        setCurrentPage: (page: CurrentPage | null) => {
          set({
            currentPage: page,
          });
        },
        clearCurrentPage: () => {
          set({ currentPage: null });
        },
      },
    }),
    {
      name: 'current-page',
      partialize: state => ({
        currentPage: state.currentPage,
      }),
      storage: createJSONStorage(() => sessionStorage),
    }
  )
);

export const useCurrentPage = () => useLayoutStore(state => state.currentPage);

export const useLayoutActions = () => useLayoutStore(state => state.actions);
