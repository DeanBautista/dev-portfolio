import { useEffect, useLayoutEffect, useRef } from "react";
import { useLocation, useNavigationType } from "react-router-dom";

const STORE = "scroll-positions";

const read = () => {
  try {
    return JSON.parse(sessionStorage.getItem(STORE)) || {};
  } catch {
    return {};
  }
};

const save = (key, y) => {
  try {
    sessionStorage.setItem(STORE, JSON.stringify({ ...read(), [key]: y }));
  } catch {
    /* storage blocked: scroll just won't be restored */
  }
};

export default function useScrollToHash() {
  const { pathname, hash, key } = useLocation();
  const navType = useNavigationType();
  const keyRef = useRef(key);
  const prevPath = useRef(null);

  useEffect(() => {
    keyRef.current = key;
  }, [key]);

  // remember the scroll position just before any navigation click (and on refresh)
  useEffect(() => {
    window.history.scrollRestoration = "manual";
    const remember = () => save(keyRef.current, window.scrollY);
    document.addEventListener("click", remember, true);
    window.addEventListener("pagehide", remember);
    return () => {
      document.removeEventListener("click", remember, true);
      window.removeEventListener("pagehide", remember);
    };
  }, []);

  useLayoutEffect(() => {
    const changedPage = prevPath.current !== pathname;
    prevPath.current = pathname;

    // back / forward: return to exactly where you were
    const saved = read()[key];
    if (navType === "POP" && saved != null) {
      window.scrollTo({ top: saved, behavior: "instant" });
      return;
    }

    if (hash) {
      document
        .getElementById(hash.slice(1))
        ?.scrollIntoView({ behavior: changedPage ? "instant" : "smooth" });
    } else if (changedPage) {
      window.scrollTo({ top: 0, behavior: "instant" });
    }
  }, [key, pathname, hash, navType]);
}