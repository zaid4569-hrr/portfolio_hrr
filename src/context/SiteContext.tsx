import React, { createContext, useContext } from 'react';
import type { SiteConfig } from '../types';
import { siteConfig } from '../config/site';

interface SiteContextType {
  config: SiteConfig;
}

const SiteContext = createContext<SiteContextType>({ config: siteConfig });

export const SiteProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <SiteContext.Provider value={{ config: siteConfig }}>
      {children}
    </SiteContext.Provider>
  );
};

export const useSiteConfig = () => useContext(SiteContext);
