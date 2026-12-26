import { useCallback, useState } from "react";

export function useKeyboardCounts() {
  const [counts, setCounts] = useState<Record<string, number>>({});
  const recordPress = useCallback((name: string) => {
    setCounts(previous => ({ ...previous, [name]: (previous[name] ?? 0) + 1 }));
  }, []);
  const total = Object.values(counts).reduce((sum, count) => sum + count, 0);
  return { counts, total, available: true, recordPress };
}
