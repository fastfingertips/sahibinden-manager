import { useCallback, useEffect, useState } from 'react';
import { checkLatestRelease, type ReleaseCheckResult } from '@/utils/releaseCheck';

export const useReleaseStatus = () => {
  const currentVersion = browser.runtime?.getManifest?.()?.version || '1.0.0';
  const [releaseInfo, setReleaseInfo] = useState<ReleaseCheckResult | null>(null);
  const [isChecking, setIsChecking] = useState(false);

  const checkForUpdates = useCallback(
    async (force = false) => {
      setIsChecking(true);
      try {
        const result = await checkLatestRelease(currentVersion, { force });
        setReleaseInfo(result);
      } finally {
        setIsChecking(false);
      }
    },
    [currentVersion],
  );

  useEffect(() => {
    let active = true;
    void checkLatestRelease(currentVersion, { force: false }).then((result) => {
      if (active) {
        setReleaseInfo(result);
      }
    });
    return () => {
      active = false;
    };
  }, [currentVersion]);

  return {
    currentVersion,
    releaseInfo,
    isChecking,
    checkForUpdates,
  };
};
