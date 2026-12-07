import { createContext, useContext } from "react";

export const UIContext = createContext(null);
export const TransitionContext = createContext(null);

export const LangContext = createContext(null);

export const useUI = () => useContext(UIContext);
export const useTransitionNav = () => useContext(TransitionContext);
/** { lang, setLang, toggleLang, content } */
export const useLang = () => useContext(LangContext);
/** All site copy in the current language (see data/content.js and data/content.hi.js). */
export const useContent = () => useContext(LangContext).content;
