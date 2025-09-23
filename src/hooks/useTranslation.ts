import { useWalletStore } from '../store/walletStore';
import { t, type Language, type TranslationKey } from '../utils/i18n';
import { useEffect, useState } from 'react';

export function useTranslation() {
  const { settings } = useWalletStore();
  const currentLanguage = settings.language as Language;
  const [language, setLanguage] = useState(currentLanguage);

  // 监听语言切换事件
  useEffect(() => {
    const handleLanguageChange = (event: CustomEvent) => {
      setLanguage(event.detail as Language);
    };

    window.addEventListener('languageChanged', handleLanguageChange as EventListener);
    return () => {
      window.removeEventListener('languageChanged', handleLanguageChange as EventListener);
    };
  }, []);

  const translate = (key: TranslationKey, params?: Record<string, string | number>) => {
    let translation = t(key, language);
    
    // 如果提供了参数，则替换占位符
    if (params) {
      Object.keys(params).forEach(paramKey => {
        translation = translation.replace(`{${paramKey}}`, String(params[paramKey]));
      });
    }
    
    return translation;
  };

  return {
    t: translate,
    language
  };
}