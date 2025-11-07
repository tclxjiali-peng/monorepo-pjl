(function(global, factory) {
  typeof exports === "object" && typeof module !== "undefined" ? factory(exports, require("@monorepo-pjl/button")) : typeof define === "function" && define.amd ? define(["exports", "@monorepo-pjl/button"], factory) : (global = typeof globalThis !== "undefined" ? globalThis : global || self, factory(global.monorepoPjlUi = {}, global.button));
})(this, (function(exports2, button) {
  "use strict";
  Object.keys(button).forEach((k) => {
    if (k !== "default" && !Object.prototype.hasOwnProperty.call(exports2, k)) Object.defineProperty(exports2, k, {
      enumerable: true,
      get: () => button[k]
    });
  });
  Object.defineProperty(exports2, Symbol.toStringTag, { value: "Module" });
}));
