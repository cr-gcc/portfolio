import { QueryClient } from "@tanstack/react-query";

export const queryClient = new QueryClient({
    defaultOptions: {
        queries: {
            staleTime: 1000 * 60 * 5,        // 5 minutos "fresco"
            gcTime: 1000 * 60 * 30,          // 30 minutos en memoria
            retry: 1,                        // 1 reintento si falla
            refetchOnWindowFocus: false,     // no refetchear al volver a la pestaña
        },
    },
});