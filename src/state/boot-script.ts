import { LANGUAGES } from "@/data/languages";
import { BASE_PATH } from "@/lib/base-path";
import { LANGUAGE_KEY, RTL_LANGUAGES, SPLASH_SESSION_KEY, THEME_KEY } from "./keys";

/**
 * Runs synchronously in <head> before first paint:
 * - theme: stored choice, else the system preference (stored, like the iOS app's first launch)
 * - language: stored choice, else the browser language, else English; sets lang/dir
 * - splash: plays only when the session's first page is "/"
 */
export const bootScript = `(function(){var d=document.documentElement;try{
var t=localStorage.getItem(${JSON.stringify(THEME_KEY)});
if(t!=="dark"&&t!=="light"){t=matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light";localStorage.setItem(${JSON.stringify(THEME_KEY)},t)}
d.setAttribute("data-theme",t);
var langs=${JSON.stringify(LANGUAGES.map((l) => l.code))};
var l=localStorage.getItem(${JSON.stringify(LANGUAGE_KEY)});
if(langs.indexOf(l)<0){l="en";var n=navigator.languages||[navigator.language];for(var i=0;i<n.length;i++){var c=String(n[i]).toLowerCase();if(langs.indexOf(c)>=0){l=c;break}c=c.split("-")[0];if(langs.indexOf(c)>=0){l=c;break}}}
if(l!=="en")d.setAttribute("data-lang-pending","");
d.lang=l;d.dir=${JSON.stringify(RTL_LANGUAGES)}.indexOf(l)>=0?"rtl":"ltr";
var s=sessionStorage.getItem(${JSON.stringify(SPLASH_SESSION_KEY)});
d.setAttribute("data-splash",!s&&location.pathname===${JSON.stringify(BASE_PATH + "/")}?"play":"skip");
sessionStorage.setItem(${JSON.stringify(SPLASH_SESSION_KEY)},"1");
}catch(e){d.setAttribute("data-splash","skip")}})()`;
