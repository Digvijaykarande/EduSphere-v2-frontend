"use client";

import { useCallback, useEffect, useRef, useState } from "react";

/**
 * Paginated + filterable list state with debounced fetching and
 * stale-response protection. `fetcher(params)` must return the API envelope.
 */
export function useListQuery(fetcher, initial = {}, { limit = 15 } = {}) {
  const [filters, setFilters] = useState({ page: 1, limit, ...initial });
  const [applied, setApplied] = useState(filters);
  const [data, setData] = useState({ items: [], total: 0, totalPages: 1 });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const ticket = useRef(0);

  // Debounce typing in the search box; everything else applies instantly.
  useEffect(() => {
    const t = setTimeout(() => setApplied(filters), 300);
    return () => clearTimeout(t);
  }, [filters]);

  const load = useCallback(async () => {
    const id = ++ticket.current;
    setLoading(true);
    try {
      const params = Object.fromEntries(
        Object.entries(applied).filter(([, v]) => v !== "" && v !== undefined && v !== null && v !== "ALL")
      );
      const res = await fetcher(params);
      if (id !== ticket.current) return;
      setData(res.data);
      setError(null);
    } catch (e) {
      if (id !== ticket.current) return;
      setError(e?.message || "Failed to load");
    } finally {
      if (id === ticket.current) setLoading(false);
    }
  }, [fetcher, applied]);

  useEffect(() => {
    load();
  }, [load]);

  const update = useCallback((patch) => setFilters((f) => ({ ...f, page: 1, ...patch })), []);
  const setPage = useCallback((page) => setFilters((f) => ({ ...f, page })), []);

  return {
    data,
    items: data.items || [],
    loading,
    error,
    filters,
    update,
    setPage,
    reload: load,
    pagination: {
      page: data.page || filters.page,
      totalPages: data.totalPages || 1,
      total: data.total || 0,
      limit: data.limit || limit,
      onPage: setPage,
    },
  };
}
