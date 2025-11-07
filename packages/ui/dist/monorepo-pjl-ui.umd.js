(function(global, factory) {
  typeof exports === "object" && typeof module !== "undefined" ? factory(exports, require("@monorepo-pjl/button"), require("@monorepo-pjl/input")) : typeof define === "function" && define.amd ? define(["exports", "@monorepo-pjl/button", "@monorepo-pjl/input"], factory) : (global = typeof globalThis !== "undefined" ? globalThis : global || self, factory(global.monorepoPjlUi = {}, global.button, global.input));
})(this, (function(exports2, button, input) {
  "use strict";
  Object.keys(button).forEach((k) => {
    if (k !== "default" && !Object.prototype.hasOwnProperty.call(exports2, k)) Object.defineProperty(exports2, k, {
      enumerable: true,
      get: () => button[k]
    });
  });
  Object.keys(input).forEach((k) => {
    if (k !== "default" && !Object.prototype.hasOwnProperty.call(exports2, k)) Object.defineProperty(exports2, k, {
      enumerable: true,
      get: () => input[k]
    });
  });
  Object.defineProperty(exports2, Symbol.toStringTag, { value: "Module" });
}));
