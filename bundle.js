var __genofxBundle = (() => {
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __commonJS = (cb, mod) => function __require() {
    return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
  };

  // index.js
  var require_nodefn = __commonJS({
    "index.js"(exports) {
      exports.handler = async (event) => {
        const name = event.queryStringParameters && event.queryStringParameters.name || "world";
        return { statusCode: 200, headers: { "content-type": "application/json" }, body: JSON.stringify({ hello: name, runtime: "node" }) };
      };
    }
  });
  return require_nodefn();
})();
