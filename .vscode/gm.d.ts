// Tampermonkey / ScriptCat Userscript API 类型声明（供 VS Code 智能补全与全量静态检查）
declare function GM_getValue<T = any>(name: string, defaultValue?: T): T;
declare function GM_setValue(name: string, value: any): void;
declare function GM_deleteValue(name: string): void;
declare function GM_addStyle(css: string): HTMLStyleElement;
declare function GM_xmlhttpRequest(details: Record<string, any>): { abort?: () => void };
declare function GM_registerMenuCommand(name: string, callback: () => void, accessKey?: string): number | string;
declare const GM_info: {
  script: { name: string; version: string; [key: string]: any };
  scriptHandler?: string;
  version?: string;
  [key: string]: any;
};
declare const unsafeWindow: Window & Record<string, any>;