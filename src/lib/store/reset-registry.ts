type Reset = () => void;

const resets = new Set<Reset>();

export function registerStoreReset(reset: Reset) {
  resets.add(reset);
  return () => {
    resets.delete(reset);
  };
}

export function resetAllStores() {
  resets.forEach((reset) => reset());
}
