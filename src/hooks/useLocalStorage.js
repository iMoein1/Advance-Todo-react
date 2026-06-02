import { useState, useEffect } from "react";

export function useLocalStorage(key, initialValue) {
  // ۱. مقداردهی اولیه به صورت Lazy (فقط یک بار هنگام لود اولیه اجرا می‌شود)
  const [storedValue, setStoredValue] = useState(() => {
    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch (error) {
      console.error("خطا در خواندن از localStorage:", error);
      return initialValue;
    }
  });

  // ۲. همگام‌سازی State با localStorage در صورت تغییر مقدار
  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(storedValue));
    } catch (error) {
      console.error("خطا در ذخیره در localStorage:", error);
    }
  }, [key, storedValue]);

  return [storedValue, setStoredValue];
}