import {
  bundleListArticles,
  bundleGetArticle,
  bundleGetTrending,
  bundleGetEditions,
  bundleGetEdition,
  bundleGetRoles,
  bundleGetCategoryCounts,
} from "./reader-bundle";

export const getArticles        = bundleListArticles;
export const getArticle         = bundleGetArticle;
export const getTrending        = bundleGetTrending;
export const getEditions        = bundleGetEditions;
export const getEdition         = bundleGetEdition;
export const getRoles           = bundleGetRoles;
export const getCategoryCounts  = bundleGetCategoryCounts;
