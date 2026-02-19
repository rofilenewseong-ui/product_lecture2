
import {Buffer} from "node:buffer";
globalThis.Buffer = Buffer;

import {AsyncLocalStorage} from "node:async_hooks";
globalThis.AsyncLocalStorage = AsyncLocalStorage;


const defaultDefineProperty = Object.defineProperty;
Object.defineProperty = function(o, p, a) {
  if(p=== '__import_unsupported' && Boolean(globalThis.__import_unsupported)) {
    return;
  }
  return defaultDefineProperty(o, p, a);
};

  
  
  globalThis.openNextDebug = false;globalThis.openNextVersion = "3.9.16";
var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __esm = (fn, res) => function __init() {
  return fn && (res = (0, fn[__getOwnPropNames(fn)[0]])(fn = 0)), res;
};
var __commonJS = (cb, mod) => function __require() {
  return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
};
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __reExport = (target, mod, secondTarget) => (__copyProps(target, mod, "default"), secondTarget && __copyProps(secondTarget, mod, "default"));
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// node_modules/@opennextjs/aws/dist/utils/error.js
function isOpenNextError(e) {
  try {
    return "__openNextInternal" in e;
  } catch {
    return false;
  }
}
var init_error = __esm({
  "node_modules/@opennextjs/aws/dist/utils/error.js"() {
  }
});

// node_modules/@opennextjs/aws/dist/adapters/logger.js
function debug(...args) {
  if (globalThis.openNextDebug) {
    console.log(...args);
  }
}
function warn(...args) {
  console.warn(...args);
}
function error(...args) {
  if (args.some((arg) => isDownplayedErrorLog(arg))) {
    return debug(...args);
  }
  if (args.some((arg) => isOpenNextError(arg))) {
    const error2 = args.find((arg) => isOpenNextError(arg));
    if (error2.logLevel < getOpenNextErrorLogLevel()) {
      return;
    }
    if (error2.logLevel === 0) {
      return console.log(...args.map((arg) => isOpenNextError(arg) ? `${arg.name}: ${arg.message}` : arg));
    }
    if (error2.logLevel === 1) {
      return warn(...args.map((arg) => isOpenNextError(arg) ? `${arg.name}: ${arg.message}` : arg));
    }
    return console.error(...args);
  }
  console.error(...args);
}
function getOpenNextErrorLogLevel() {
  const strLevel = process.env.OPEN_NEXT_ERROR_LOG_LEVEL ?? "1";
  switch (strLevel.toLowerCase()) {
    case "debug":
    case "0":
      return 0;
    case "error":
    case "2":
      return 2;
    default:
      return 1;
  }
}
var DOWNPLAYED_ERROR_LOGS, isDownplayedErrorLog;
var init_logger = __esm({
  "node_modules/@opennextjs/aws/dist/adapters/logger.js"() {
    init_error();
    DOWNPLAYED_ERROR_LOGS = [
      {
        clientName: "S3Client",
        commandName: "GetObjectCommand",
        errorName: "NoSuchKey"
      }
    ];
    isDownplayedErrorLog = (errorLog) => DOWNPLAYED_ERROR_LOGS.some((downplayedInput) => downplayedInput.clientName === errorLog?.clientName && downplayedInput.commandName === errorLog?.commandName && (downplayedInput.errorName === errorLog?.error?.name || downplayedInput.errorName === errorLog?.error?.Code));
  }
});

// node_modules/cookie/dist/index.js
var require_dist = __commonJS({
  "node_modules/cookie/dist/index.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.parseCookie = parseCookie;
    exports.parse = parseCookie;
    exports.stringifyCookie = stringifyCookie;
    exports.stringifySetCookie = stringifySetCookie;
    exports.serialize = stringifySetCookie;
    exports.parseSetCookie = parseSetCookie;
    exports.stringifySetCookie = stringifySetCookie;
    exports.serialize = stringifySetCookie;
    var cookieNameRegExp = /^[\u0021-\u003A\u003C\u003E-\u007E]+$/;
    var cookieValueRegExp = /^[\u0021-\u003A\u003C-\u007E]*$/;
    var domainValueRegExp = /^([.]?[a-z0-9]([a-z0-9-]{0,61}[a-z0-9])?)([.][a-z0-9]([a-z0-9-]{0,61}[a-z0-9])?)*$/i;
    var pathValueRegExp = /^[\u0020-\u003A\u003D-\u007E]*$/;
    var maxAgeRegExp = /^-?\d+$/;
    var __toString = Object.prototype.toString;
    var NullObject = /* @__PURE__ */ (() => {
      const C = function() {
      };
      C.prototype = /* @__PURE__ */ Object.create(null);
      return C;
    })();
    function parseCookie(str, options) {
      const obj = new NullObject();
      const len = str.length;
      if (len < 2)
        return obj;
      const dec = options?.decode || decode;
      let index = 0;
      do {
        const eqIdx = eqIndex(str, index, len);
        if (eqIdx === -1)
          break;
        const endIdx = endIndex(str, index, len);
        if (eqIdx > endIdx) {
          index = str.lastIndexOf(";", eqIdx - 1) + 1;
          continue;
        }
        const key = valueSlice(str, index, eqIdx);
        if (obj[key] === void 0) {
          obj[key] = dec(valueSlice(str, eqIdx + 1, endIdx));
        }
        index = endIdx + 1;
      } while (index < len);
      return obj;
    }
    function stringifyCookie(cookie, options) {
      const enc = options?.encode || encodeURIComponent;
      const cookieStrings = [];
      for (const name of Object.keys(cookie)) {
        const val = cookie[name];
        if (val === void 0)
          continue;
        if (!cookieNameRegExp.test(name)) {
          throw new TypeError(`cookie name is invalid: ${name}`);
        }
        const value = enc(val);
        if (!cookieValueRegExp.test(value)) {
          throw new TypeError(`cookie val is invalid: ${val}`);
        }
        cookieStrings.push(`${name}=${value}`);
      }
      return cookieStrings.join("; ");
    }
    function stringifySetCookie(_name, _val, _opts) {
      const cookie = typeof _name === "object" ? _name : { ..._opts, name: _name, value: String(_val) };
      const options = typeof _val === "object" ? _val : _opts;
      const enc = options?.encode || encodeURIComponent;
      if (!cookieNameRegExp.test(cookie.name)) {
        throw new TypeError(`argument name is invalid: ${cookie.name}`);
      }
      const value = cookie.value ? enc(cookie.value) : "";
      if (!cookieValueRegExp.test(value)) {
        throw new TypeError(`argument val is invalid: ${cookie.value}`);
      }
      let str = cookie.name + "=" + value;
      if (cookie.maxAge !== void 0) {
        if (!Number.isInteger(cookie.maxAge)) {
          throw new TypeError(`option maxAge is invalid: ${cookie.maxAge}`);
        }
        str += "; Max-Age=" + cookie.maxAge;
      }
      if (cookie.domain) {
        if (!domainValueRegExp.test(cookie.domain)) {
          throw new TypeError(`option domain is invalid: ${cookie.domain}`);
        }
        str += "; Domain=" + cookie.domain;
      }
      if (cookie.path) {
        if (!pathValueRegExp.test(cookie.path)) {
          throw new TypeError(`option path is invalid: ${cookie.path}`);
        }
        str += "; Path=" + cookie.path;
      }
      if (cookie.expires) {
        if (!isDate(cookie.expires) || !Number.isFinite(cookie.expires.valueOf())) {
          throw new TypeError(`option expires is invalid: ${cookie.expires}`);
        }
        str += "; Expires=" + cookie.expires.toUTCString();
      }
      if (cookie.httpOnly) {
        str += "; HttpOnly";
      }
      if (cookie.secure) {
        str += "; Secure";
      }
      if (cookie.partitioned) {
        str += "; Partitioned";
      }
      if (cookie.priority) {
        const priority = typeof cookie.priority === "string" ? cookie.priority.toLowerCase() : void 0;
        switch (priority) {
          case "low":
            str += "; Priority=Low";
            break;
          case "medium":
            str += "; Priority=Medium";
            break;
          case "high":
            str += "; Priority=High";
            break;
          default:
            throw new TypeError(`option priority is invalid: ${cookie.priority}`);
        }
      }
      if (cookie.sameSite) {
        const sameSite = typeof cookie.sameSite === "string" ? cookie.sameSite.toLowerCase() : cookie.sameSite;
        switch (sameSite) {
          case true:
          case "strict":
            str += "; SameSite=Strict";
            break;
          case "lax":
            str += "; SameSite=Lax";
            break;
          case "none":
            str += "; SameSite=None";
            break;
          default:
            throw new TypeError(`option sameSite is invalid: ${cookie.sameSite}`);
        }
      }
      return str;
    }
    function parseSetCookie(str, options) {
      const dec = options?.decode || decode;
      const len = str.length;
      const endIdx = endIndex(str, 0, len);
      const eqIdx = eqIndex(str, 0, endIdx);
      const setCookie = eqIdx === -1 ? { name: "", value: dec(valueSlice(str, 0, endIdx)) } : {
        name: valueSlice(str, 0, eqIdx),
        value: dec(valueSlice(str, eqIdx + 1, endIdx))
      };
      let index = endIdx + 1;
      while (index < len) {
        const endIdx2 = endIndex(str, index, len);
        const eqIdx2 = eqIndex(str, index, endIdx2);
        const attr = eqIdx2 === -1 ? valueSlice(str, index, endIdx2) : valueSlice(str, index, eqIdx2);
        const val = eqIdx2 === -1 ? void 0 : valueSlice(str, eqIdx2 + 1, endIdx2);
        switch (attr.toLowerCase()) {
          case "httponly":
            setCookie.httpOnly = true;
            break;
          case "secure":
            setCookie.secure = true;
            break;
          case "partitioned":
            setCookie.partitioned = true;
            break;
          case "domain":
            setCookie.domain = val;
            break;
          case "path":
            setCookie.path = val;
            break;
          case "max-age":
            if (val && maxAgeRegExp.test(val))
              setCookie.maxAge = Number(val);
            break;
          case "expires":
            if (!val)
              break;
            const date = new Date(val);
            if (Number.isFinite(date.valueOf()))
              setCookie.expires = date;
            break;
          case "priority":
            if (!val)
              break;
            const priority = val.toLowerCase();
            if (priority === "low" || priority === "medium" || priority === "high") {
              setCookie.priority = priority;
            }
            break;
          case "samesite":
            if (!val)
              break;
            const sameSite = val.toLowerCase();
            if (sameSite === "lax" || sameSite === "strict" || sameSite === "none") {
              setCookie.sameSite = sameSite;
            }
            break;
        }
        index = endIdx2 + 1;
      }
      return setCookie;
    }
    function endIndex(str, min, len) {
      const index = str.indexOf(";", min);
      return index === -1 ? len : index;
    }
    function eqIndex(str, min, max) {
      const index = str.indexOf("=", min);
      return index < max ? index : -1;
    }
    function valueSlice(str, min, max) {
      let start = min;
      let end = max;
      do {
        const code = str.charCodeAt(start);
        if (code !== 32 && code !== 9)
          break;
      } while (++start < end);
      while (end > start) {
        const code = str.charCodeAt(end - 1);
        if (code !== 32 && code !== 9)
          break;
        end--;
      }
      return str.slice(start, end);
    }
    function decode(str) {
      if (str.indexOf("%") === -1)
        return str;
      try {
        return decodeURIComponent(str);
      } catch (e) {
        return str;
      }
    }
    function isDate(val) {
      return __toString.call(val) === "[object Date]";
    }
  }
});

// node_modules/@opennextjs/aws/dist/http/util.js
function parseSetCookieHeader(cookies) {
  if (!cookies) {
    return [];
  }
  if (typeof cookies === "string") {
    return cookies.split(/(?<!Expires=\w+),/i).map((c) => c.trim());
  }
  return cookies;
}
function getQueryFromIterator(it) {
  const query = {};
  for (const [key, value] of it) {
    if (key in query) {
      if (Array.isArray(query[key])) {
        query[key].push(value);
      } else {
        query[key] = [query[key], value];
      }
    } else {
      query[key] = value;
    }
  }
  return query;
}
var init_util = __esm({
  "node_modules/@opennextjs/aws/dist/http/util.js"() {
    init_logger();
  }
});

// node_modules/@opennextjs/aws/dist/overrides/converters/utils.js
function getQueryFromSearchParams(searchParams) {
  return getQueryFromIterator(searchParams.entries());
}
var init_utils = __esm({
  "node_modules/@opennextjs/aws/dist/overrides/converters/utils.js"() {
    init_util();
  }
});

// node_modules/@opennextjs/aws/dist/overrides/converters/edge.js
var edge_exports = {};
__export(edge_exports, {
  default: () => edge_default
});
import { Buffer as Buffer2 } from "node:buffer";
var import_cookie, NULL_BODY_STATUSES, converter, edge_default;
var init_edge = __esm({
  "node_modules/@opennextjs/aws/dist/overrides/converters/edge.js"() {
    import_cookie = __toESM(require_dist(), 1);
    init_util();
    init_utils();
    NULL_BODY_STATUSES = /* @__PURE__ */ new Set([101, 103, 204, 205, 304]);
    converter = {
      convertFrom: async (event) => {
        const url = new URL(event.url);
        const searchParams = url.searchParams;
        const query = getQueryFromSearchParams(searchParams);
        const headers = {};
        event.headers.forEach((value, key) => {
          headers[key] = value;
        });
        const rawPath = url.pathname;
        const method = event.method;
        const shouldHaveBody = method !== "GET" && method !== "HEAD";
        const body = shouldHaveBody ? Buffer2.from(await event.arrayBuffer()) : void 0;
        const cookieHeader = event.headers.get("cookie");
        const cookies = cookieHeader ? import_cookie.default.parse(cookieHeader) : {};
        return {
          type: "core",
          method,
          rawPath,
          url: event.url,
          body,
          headers,
          remoteAddress: event.headers.get("x-forwarded-for") ?? "::1",
          query,
          cookies
        };
      },
      convertTo: async (result) => {
        if ("internalEvent" in result) {
          const request = new Request(result.internalEvent.url, {
            body: result.internalEvent.body,
            method: result.internalEvent.method,
            headers: {
              ...result.internalEvent.headers,
              "x-forwarded-host": result.internalEvent.headers.host
            }
          });
          if (globalThis.__dangerous_ON_edge_converter_returns_request === true) {
            return request;
          }
          const cfCache = (result.isISR || result.internalEvent.rawPath.startsWith("/_next/image")) && process.env.DISABLE_CACHE !== "true" ? { cacheEverything: true } : {};
          return fetch(request, {
            // This is a hack to make sure that the response is cached by Cloudflare
            // See https://developers.cloudflare.com/workers/examples/cache-using-fetch/#caching-html-resources
            // @ts-expect-error - This is a Cloudflare specific option
            cf: cfCache
          });
        }
        const headers = new Headers();
        for (const [key, value] of Object.entries(result.headers)) {
          if (key === "set-cookie" && typeof value === "string") {
            const cookies = parseSetCookieHeader(value);
            for (const cookie of cookies) {
              headers.append(key, cookie);
            }
            continue;
          }
          if (Array.isArray(value)) {
            for (const v of value) {
              headers.append(key, v);
            }
          } else {
            headers.set(key, value);
          }
        }
        const body = NULL_BODY_STATUSES.has(result.statusCode) ? null : result.body;
        return new Response(body, {
          status: result.statusCode,
          headers
        });
      },
      name: "edge"
    };
    edge_default = converter;
  }
});

// node_modules/@opennextjs/aws/dist/overrides/wrappers/cloudflare-edge.js
var cloudflare_edge_exports = {};
__export(cloudflare_edge_exports, {
  default: () => cloudflare_edge_default
});
var cfPropNameMapping, handler, cloudflare_edge_default;
var init_cloudflare_edge = __esm({
  "node_modules/@opennextjs/aws/dist/overrides/wrappers/cloudflare-edge.js"() {
    cfPropNameMapping = {
      // The city name is percent-encoded.
      // See https://github.com/vercel/vercel/blob/4cb6143/packages/functions/src/headers.ts#L94C19-L94C37
      city: [encodeURIComponent, "x-open-next-city"],
      country: "x-open-next-country",
      regionCode: "x-open-next-region",
      latitude: "x-open-next-latitude",
      longitude: "x-open-next-longitude"
    };
    handler = async (handler3, converter2) => async (request, env, ctx) => {
      globalThis.process = process;
      for (const [key, value] of Object.entries(env)) {
        if (typeof value === "string") {
          process.env[key] = value;
        }
      }
      const internalEvent = await converter2.convertFrom(request);
      const cfProperties = request.cf;
      for (const [propName, mapping] of Object.entries(cfPropNameMapping)) {
        const propValue = cfProperties?.[propName];
        if (propValue != null) {
          const [encode, headerName] = Array.isArray(mapping) ? mapping : [null, mapping];
          internalEvent.headers[headerName] = encode ? encode(propValue) : propValue;
        }
      }
      const response = await handler3(internalEvent, {
        waitUntil: ctx.waitUntil.bind(ctx)
      });
      const result = await converter2.convertTo(response);
      return result;
    };
    cloudflare_edge_default = {
      wrapper: handler,
      name: "cloudflare-edge",
      supportStreaming: true,
      edgeRuntime: true
    };
  }
});

// node_modules/@opennextjs/aws/dist/overrides/originResolver/pattern-env.js
var pattern_env_exports = {};
__export(pattern_env_exports, {
  default: () => pattern_env_default
});
function initializeOnce() {
  if (initialized)
    return;
  cachedOrigins = JSON.parse(process.env.OPEN_NEXT_ORIGIN ?? "{}");
  const functions = globalThis.openNextConfig.functions ?? {};
  for (const key in functions) {
    if (key !== "default") {
      const value = functions[key];
      const regexes = [];
      for (const pattern of value.patterns) {
        const regexPattern = `/${pattern.replace(/\*\*/g, "(.*)").replace(/\*/g, "([^/]*)").replace(/\//g, "\\/").replace(/\?/g, ".")}`;
        regexes.push(new RegExp(regexPattern));
      }
      cachedPatterns.push({
        key,
        patterns: value.patterns,
        regexes
      });
    }
  }
  initialized = true;
}
var cachedOrigins, cachedPatterns, initialized, envLoader, pattern_env_default;
var init_pattern_env = __esm({
  "node_modules/@opennextjs/aws/dist/overrides/originResolver/pattern-env.js"() {
    init_logger();
    cachedPatterns = [];
    initialized = false;
    envLoader = {
      name: "env",
      resolve: async (_path) => {
        try {
          initializeOnce();
          for (const { key, patterns, regexes } of cachedPatterns) {
            for (const regex of regexes) {
              if (regex.test(_path)) {
                debug("Using origin", key, patterns);
                return cachedOrigins[key];
              }
            }
          }
          if (_path.startsWith("/_next/image") && cachedOrigins.imageOptimizer) {
            debug("Using origin", "imageOptimizer", _path);
            return cachedOrigins.imageOptimizer;
          }
          if (cachedOrigins.default) {
            debug("Using default origin", cachedOrigins.default, _path);
            return cachedOrigins.default;
          }
          return false;
        } catch (e) {
          error("Error while resolving origin", e);
          return false;
        }
      }
    };
    pattern_env_default = envLoader;
  }
});

// node_modules/@opennextjs/aws/dist/overrides/assetResolver/dummy.js
var dummy_exports = {};
__export(dummy_exports, {
  default: () => dummy_default
});
var resolver, dummy_default;
var init_dummy = __esm({
  "node_modules/@opennextjs/aws/dist/overrides/assetResolver/dummy.js"() {
    resolver = {
      name: "dummy"
    };
    dummy_default = resolver;
  }
});

// node_modules/@opennextjs/aws/dist/utils/stream.js
import { ReadableStream as ReadableStream2 } from "node:stream/web";
function toReadableStream(value, isBase64) {
  return new ReadableStream2({
    pull(controller) {
      controller.enqueue(Buffer.from(value, isBase64 ? "base64" : "utf8"));
      controller.close();
    }
  }, { highWaterMark: 0 });
}
function emptyReadableStream() {
  if (process.env.OPEN_NEXT_FORCE_NON_EMPTY_RESPONSE === "true") {
    return new ReadableStream2({
      pull(controller) {
        maybeSomethingBuffer ??= Buffer.from("SOMETHING");
        controller.enqueue(maybeSomethingBuffer);
        controller.close();
      }
    }, { highWaterMark: 0 });
  }
  return new ReadableStream2({
    start(controller) {
      controller.close();
    }
  });
}
var maybeSomethingBuffer;
var init_stream = __esm({
  "node_modules/@opennextjs/aws/dist/utils/stream.js"() {
  }
});

// node_modules/@opennextjs/aws/dist/overrides/proxyExternalRequest/fetch.js
var fetch_exports = {};
__export(fetch_exports, {
  default: () => fetch_default
});
var fetchProxy, fetch_default;
var init_fetch = __esm({
  "node_modules/@opennextjs/aws/dist/overrides/proxyExternalRequest/fetch.js"() {
    init_stream();
    fetchProxy = {
      name: "fetch-proxy",
      // @ts-ignore
      proxy: async (internalEvent) => {
        const { url, headers: eventHeaders, method, body } = internalEvent;
        const headers = Object.fromEntries(Object.entries(eventHeaders).filter(([key]) => key.toLowerCase() !== "cf-connecting-ip"));
        const response = await fetch(url, {
          method,
          headers,
          body
        });
        const responseHeaders = {};
        response.headers.forEach((value, key) => {
          responseHeaders[key] = value;
        });
        return {
          type: "core",
          headers: responseHeaders,
          statusCode: response.status,
          isBase64Encoded: true,
          body: response.body ?? emptyReadableStream()
        };
      }
    };
    fetch_default = fetchProxy;
  }
});

// .next/server/edge-runtime-webpack.js
var require_edge_runtime_webpack = __commonJS({
  ".next/server/edge-runtime-webpack.js"() {
    "use strict";
    (() => {
      "use strict";
      var e = {}, r = {};
      function t(o) {
        var n = r[o];
        if (void 0 !== n) return n.exports;
        var i = r[o] = { id: o, loaded: false, exports: {} }, a = true;
        try {
          e[o](i, i.exports, t), a = false;
        } finally {
          a && delete r[o];
        }
        return i.loaded = true, i.exports;
      }
      t.m = e, t.amdO = {}, (() => {
        var e2 = [];
        t.O = (r2, o, n, i) => {
          if (o) {
            i = i || 0;
            for (var a = e2.length; a > 0 && e2[a - 1][2] > i; a--) e2[a] = e2[a - 1];
            e2[a] = [o, n, i];
            return;
          }
          for (var l = 1 / 0, a = 0; a < e2.length; a++) {
            for (var [o, n, i] = e2[a], f = true, u = 0; u < o.length; u++) l >= i && Object.keys(t.O).every((e3) => t.O[e3](o[u])) ? o.splice(u--, 1) : (f = false, i < l && (l = i));
            if (f) {
              e2.splice(a--, 1);
              var c = n();
              void 0 !== c && (r2 = c);
            }
          }
          return r2;
        };
      })(), (() => {
        var e2, r2 = Object.getPrototypeOf ? (e3) => Object.getPrototypeOf(e3) : (e3) => e3.__proto__;
        t.t = function(o, n) {
          if (1 & n && (o = this(o)), 8 & n || "object" == typeof o && o && (4 & n && o.__esModule || 16 & n && "function" == typeof o.then)) return o;
          var i = /* @__PURE__ */ Object.create(null);
          t.r(i);
          var a = {};
          e2 = e2 || [null, r2({}), r2([]), r2(r2)];
          for (var l = 2 & n && o; "object" == typeof l && !~e2.indexOf(l); l = r2(l)) Object.getOwnPropertyNames(l).forEach((e3) => a[e3] = () => o[e3]);
          return a.default = () => o, t.d(i, a), i;
        };
      })(), t.d = (e2, r2) => {
        for (var o in r2) t.o(r2, o) && !t.o(e2, o) && Object.defineProperty(e2, o, { enumerable: true, get: r2[o] });
      }, t.g = function() {
        if ("object" == typeof globalThis) return globalThis;
        try {
          return this || Function("return this")();
        } catch (e2) {
          if ("object" == typeof window) return window;
        }
      }(), t.o = (e2, r2) => Object.prototype.hasOwnProperty.call(e2, r2), t.r = (e2) => {
        "undefined" != typeof Symbol && Symbol.toStringTag && Object.defineProperty(e2, Symbol.toStringTag, { value: "Module" }), Object.defineProperty(e2, "__esModule", { value: true });
      }, t.nmd = (e2) => (e2.paths = [], e2.children || (e2.children = []), e2), (() => {
        var e2 = { 993: 0 };
        t.O.j = (r3) => 0 === e2[r3];
        var r2 = (r3, o2) => {
          var n, i, [a, l, f] = o2, u = 0;
          if (a.some((r4) => 0 !== e2[r4])) {
            for (n in l) t.o(l, n) && (t.m[n] = l[n]);
            if (f) var c = f(t);
          }
          for (r3 && r3(o2); u < a.length; u++) i = a[u], t.o(e2, i) && e2[i] && e2[i][0](), e2[i] = 0;
          return t.O(c);
        }, o = self.webpackChunk_N_E = self.webpackChunk_N_E || [];
        o.forEach(r2.bind(null, 0)), o.push = r2.bind(null, o.push.bind(o));
      })();
    })();
  }
});

// node-built-in-modules:node:async_hooks
var node_async_hooks_exports = {};
import * as node_async_hooks_star from "node:async_hooks";
var init_node_async_hooks = __esm({
  "node-built-in-modules:node:async_hooks"() {
    __reExport(node_async_hooks_exports, node_async_hooks_star);
  }
});

// node-built-in-modules:node:buffer
var node_buffer_exports = {};
import * as node_buffer_star from "node:buffer";
var init_node_buffer = __esm({
  "node-built-in-modules:node:buffer"() {
    __reExport(node_buffer_exports, node_buffer_star);
  }
});

// .next/server/src/middleware.js
var require_middleware = __commonJS({
  ".next/server/src/middleware.js"() {
    "use strict";
    (self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([[727], { 67: (e) => {
      "use strict";
      e.exports = (init_node_async_hooks(), __toCommonJS(node_async_hooks_exports));
    }, 195: (e) => {
      "use strict";
      e.exports = (init_node_buffer(), __toCommonJS(node_buffer_exports));
    }, 785: (e, t, r) => {
      "use strict";
      let n, i, a, o, s, l, c;
      r.r(t), r.d(t, { default: () => sB });
      var u, d, p = {};
      r.r(p), r.d(p, { parse: () => r7, serialize: () => nr });
      var h = {};
      async function f() {
        let e10 = "_ENTRIES" in globalThis && _ENTRIES.middleware_instrumentation && (await _ENTRIES.middleware_instrumentation).register;
        if (e10) try {
          await e10();
        } catch (e11) {
          throw e11.message = `An error occurred while loading instrumentation hook: ${e11.message}`, e11;
        }
      }
      r.r(h), r.d(h, { config: () => sH, default: () => sq });
      let g = null;
      function m() {
        return g || (g = f()), g;
      }
      function y(e10) {
        return `The edge runtime does not support Node.js '${e10}' module.
Learn More: https://nextjs.org/docs/messages/node-module-in-edge-runtime`;
      }
      process !== r.g.process && (process.env = r.g.process.env, r.g.process = process), Object.defineProperty(globalThis, "__import_unsupported", { value: function(e10) {
        let t10 = new Proxy(function() {
        }, { get(t11, r10) {
          if ("then" === r10) return {};
          throw Error(y(e10));
        }, construct() {
          throw Error(y(e10));
        }, apply(r10, n10, i10) {
          if ("function" == typeof i10[0]) return i10[0](t10);
          throw Error(y(e10));
        } });
        return new Proxy({}, { get: () => t10 });
      }, enumerable: false, configurable: false }), m();
      class w extends Error {
        constructor({ page: e10 }) {
          super(`The middleware "${e10}" accepts an async API directly with the form:
  
  export function middleware(request, event) {
    return NextResponse.redirect('/new-location')
  }
  
  Read more: https://nextjs.org/docs/messages/middleware-new-signature
  `);
        }
      }
      class b extends Error {
        constructor() {
          super(`The request.page has been deprecated in favour of \`URLPattern\`.
  Read more: https://nextjs.org/docs/messages/middleware-request-page
  `);
        }
      }
      class _ extends Error {
        constructor() {
          super(`The request.ua has been removed in favour of \`userAgent\` function.
  Read more: https://nextjs.org/docs/messages/middleware-parse-user-agent
  `);
        }
      }
      let v = { shared: "shared", reactServerComponents: "rsc", serverSideRendering: "ssr", actionBrowser: "action-browser", api: "api", middleware: "middleware", instrument: "instrument", edgeAsset: "edge-asset", appPagesBrowser: "app-pages-browser", appMetadataRoute: "app-metadata-route", appRouteHandler: "app-route-handler" };
      function S(e10) {
        var t10, r10, n10, i10, a10, o10 = [], s2 = 0;
        function l2() {
          for (; s2 < e10.length && /\s/.test(e10.charAt(s2)); ) s2 += 1;
          return s2 < e10.length;
        }
        for (; s2 < e10.length; ) {
          for (t10 = s2, a10 = false; l2(); ) if ("," === (r10 = e10.charAt(s2))) {
            for (n10 = s2, s2 += 1, l2(), i10 = s2; s2 < e10.length && "=" !== (r10 = e10.charAt(s2)) && ";" !== r10 && "," !== r10; ) s2 += 1;
            s2 < e10.length && "=" === e10.charAt(s2) ? (a10 = true, s2 = i10, o10.push(e10.substring(t10, n10)), t10 = s2) : s2 = n10 + 1;
          } else s2 += 1;
          (!a10 || s2 >= e10.length) && o10.push(e10.substring(t10, e10.length));
        }
        return o10;
      }
      function E(e10) {
        let t10 = {}, r10 = [];
        if (e10) for (let [n10, i10] of e10.entries()) "set-cookie" === n10.toLowerCase() ? (r10.push(...S(i10)), t10[n10] = 1 === r10.length ? r10[0] : r10) : t10[n10] = i10;
        return t10;
      }
      function A(e10) {
        try {
          return String(new URL(String(e10)));
        } catch (t10) {
          throw Error(`URL is malformed "${String(e10)}". Please use only absolute URLs - https://nextjs.org/docs/messages/middleware-relative-urls`, { cause: t10 });
        }
      }
      ({ ...v, GROUP: { serverOnly: [v.reactServerComponents, v.actionBrowser, v.appMetadataRoute, v.appRouteHandler, v.instrument], clientOnly: [v.serverSideRendering, v.appPagesBrowser], nonClientServerTarget: [v.middleware, v.api], app: [v.reactServerComponents, v.actionBrowser, v.appMetadataRoute, v.appRouteHandler, v.serverSideRendering, v.appPagesBrowser, v.shared, v.instrument] } });
      let k = Symbol("response"), x = Symbol("passThrough"), P = Symbol("waitUntil");
      class T {
        constructor(e10) {
          this[P] = [], this[x] = false;
        }
        respondWith(e10) {
          this[k] || (this[k] = Promise.resolve(e10));
        }
        passThroughOnException() {
          this[x] = true;
        }
        waitUntil(e10) {
          this[P].push(e10);
        }
      }
      class C extends T {
        constructor(e10) {
          super(e10.request), this.sourcePage = e10.page;
        }
        get request() {
          throw new w({ page: this.sourcePage });
        }
        respondWith() {
          throw new w({ page: this.sourcePage });
        }
      }
      function O(e10) {
        return e10.replace(/\/$/, "") || "/";
      }
      function R(e10) {
        let t10 = e10.indexOf("#"), r10 = e10.indexOf("?"), n10 = r10 > -1 && (t10 < 0 || r10 < t10);
        return n10 || t10 > -1 ? { pathname: e10.substring(0, n10 ? r10 : t10), query: n10 ? e10.substring(r10, t10 > -1 ? t10 : void 0) : "", hash: t10 > -1 ? e10.slice(t10) : "" } : { pathname: e10, query: "", hash: "" };
      }
      function I(e10, t10) {
        if (!e10.startsWith("/") || !t10) return e10;
        let { pathname: r10, query: n10, hash: i10 } = R(e10);
        return "" + t10 + r10 + n10 + i10;
      }
      function N(e10, t10) {
        if (!e10.startsWith("/") || !t10) return e10;
        let { pathname: r10, query: n10, hash: i10 } = R(e10);
        return "" + r10 + t10 + n10 + i10;
      }
      function $(e10, t10) {
        if ("string" != typeof e10) return false;
        let { pathname: r10 } = R(e10);
        return r10 === t10 || r10.startsWith(t10 + "/");
      }
      function U(e10, t10) {
        let r10;
        let n10 = e10.split("/");
        return (t10 || []).some((t11) => !!n10[1] && n10[1].toLowerCase() === t11.toLowerCase() && (r10 = t11, n10.splice(1, 1), e10 = n10.join("/") || "/", true)), { pathname: e10, detectedLocale: r10 };
      }
      let D = /(?!^https?:\/\/)(127(?:\.(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)){3}|\[::1\]|localhost)/;
      function M(e10, t10) {
        return new URL(String(e10).replace(D, "localhost"), t10 && String(t10).replace(D, "localhost"));
      }
      let j = Symbol("NextURLInternal");
      class L {
        constructor(e10, t10, r10) {
          let n10, i10;
          "object" == typeof t10 && "pathname" in t10 || "string" == typeof t10 ? (n10 = t10, i10 = r10 || {}) : i10 = r10 || t10 || {}, this[j] = { url: M(e10, n10 ?? i10.base), options: i10, basePath: "" }, this.analyze();
        }
        analyze() {
          var e10, t10, r10, n10, i10;
          let a10 = function(e11, t11) {
            var r11, n11;
            let { basePath: i11, i18n: a11, trailingSlash: o11 } = null != (r11 = t11.nextConfig) ? r11 : {}, s3 = { pathname: e11, trailingSlash: "/" !== e11 ? e11.endsWith("/") : o11 };
            i11 && $(s3.pathname, i11) && (s3.pathname = function(e12, t12) {
              if (!$(e12, t12)) return e12;
              let r12 = e12.slice(t12.length);
              return r12.startsWith("/") ? r12 : "/" + r12;
            }(s3.pathname, i11), s3.basePath = i11);
            let l2 = s3.pathname;
            if (s3.pathname.startsWith("/_next/data/") && s3.pathname.endsWith(".json")) {
              let e12 = s3.pathname.replace(/^\/_next\/data\//, "").replace(/\.json$/, "").split("/"), r12 = e12[0];
              s3.buildId = r12, l2 = "index" !== e12[1] ? "/" + e12.slice(1).join("/") : "/", true === t11.parseData && (s3.pathname = l2);
            }
            if (a11) {
              let e12 = t11.i18nProvider ? t11.i18nProvider.analyze(s3.pathname) : U(s3.pathname, a11.locales);
              s3.locale = e12.detectedLocale, s3.pathname = null != (n11 = e12.pathname) ? n11 : s3.pathname, !e12.detectedLocale && s3.buildId && (e12 = t11.i18nProvider ? t11.i18nProvider.analyze(l2) : U(l2, a11.locales)).detectedLocale && (s3.locale = e12.detectedLocale);
            }
            return s3;
          }(this[j].url.pathname, { nextConfig: this[j].options.nextConfig, parseData: true, i18nProvider: this[j].options.i18nProvider }), o10 = function(e11, t11) {
            let r11;
            if ((null == t11 ? void 0 : t11.host) && !Array.isArray(t11.host)) r11 = t11.host.toString().split(":", 1)[0];
            else {
              if (!e11.hostname) return;
              r11 = e11.hostname;
            }
            return r11.toLowerCase();
          }(this[j].url, this[j].options.headers);
          this[j].domainLocale = this[j].options.i18nProvider ? this[j].options.i18nProvider.detectDomainLocale(o10) : function(e11, t11, r11) {
            if (e11) for (let a11 of (r11 && (r11 = r11.toLowerCase()), e11)) {
              var n11, i11;
              if (t11 === (null == (n11 = a11.domain) ? void 0 : n11.split(":", 1)[0].toLowerCase()) || r11 === a11.defaultLocale.toLowerCase() || (null == (i11 = a11.locales) ? void 0 : i11.some((e12) => e12.toLowerCase() === r11))) return a11;
            }
          }(null == (t10 = this[j].options.nextConfig) ? void 0 : null == (e10 = t10.i18n) ? void 0 : e10.domains, o10);
          let s2 = (null == (r10 = this[j].domainLocale) ? void 0 : r10.defaultLocale) || (null == (i10 = this[j].options.nextConfig) ? void 0 : null == (n10 = i10.i18n) ? void 0 : n10.defaultLocale);
          this[j].url.pathname = a10.pathname, this[j].defaultLocale = s2, this[j].basePath = a10.basePath ?? "", this[j].buildId = a10.buildId, this[j].locale = a10.locale ?? s2, this[j].trailingSlash = a10.trailingSlash;
        }
        formatPathname() {
          var e10;
          let t10;
          return t10 = function(e11, t11, r10, n10) {
            if (!t11 || t11 === r10) return e11;
            let i10 = e11.toLowerCase();
            return !n10 && ($(i10, "/api") || $(i10, "/" + t11.toLowerCase())) ? e11 : I(e11, "/" + t11);
          }((e10 = { basePath: this[j].basePath, buildId: this[j].buildId, defaultLocale: this[j].options.forceLocale ? void 0 : this[j].defaultLocale, locale: this[j].locale, pathname: this[j].url.pathname, trailingSlash: this[j].trailingSlash }).pathname, e10.locale, e10.buildId ? void 0 : e10.defaultLocale, e10.ignorePrefix), (e10.buildId || !e10.trailingSlash) && (t10 = O(t10)), e10.buildId && (t10 = N(I(t10, "/_next/data/" + e10.buildId), "/" === e10.pathname ? "index.json" : ".json")), t10 = I(t10, e10.basePath), !e10.buildId && e10.trailingSlash ? t10.endsWith("/") ? t10 : N(t10, "/") : O(t10);
        }
        formatSearch() {
          return this[j].url.search;
        }
        get buildId() {
          return this[j].buildId;
        }
        set buildId(e10) {
          this[j].buildId = e10;
        }
        get locale() {
          return this[j].locale ?? "";
        }
        set locale(e10) {
          var t10, r10;
          if (!this[j].locale || !(null == (r10 = this[j].options.nextConfig) ? void 0 : null == (t10 = r10.i18n) ? void 0 : t10.locales.includes(e10))) throw TypeError(`The NextURL configuration includes no locale "${e10}"`);
          this[j].locale = e10;
        }
        get defaultLocale() {
          return this[j].defaultLocale;
        }
        get domainLocale() {
          return this[j].domainLocale;
        }
        get searchParams() {
          return this[j].url.searchParams;
        }
        get host() {
          return this[j].url.host;
        }
        set host(e10) {
          this[j].url.host = e10;
        }
        get hostname() {
          return this[j].url.hostname;
        }
        set hostname(e10) {
          this[j].url.hostname = e10;
        }
        get port() {
          return this[j].url.port;
        }
        set port(e10) {
          this[j].url.port = e10;
        }
        get protocol() {
          return this[j].url.protocol;
        }
        set protocol(e10) {
          this[j].url.protocol = e10;
        }
        get href() {
          let e10 = this.formatPathname(), t10 = this.formatSearch();
          return `${this.protocol}//${this.host}${e10}${t10}${this.hash}`;
        }
        set href(e10) {
          this[j].url = M(e10), this.analyze();
        }
        get origin() {
          return this[j].url.origin;
        }
        get pathname() {
          return this[j].url.pathname;
        }
        set pathname(e10) {
          this[j].url.pathname = e10;
        }
        get hash() {
          return this[j].url.hash;
        }
        set hash(e10) {
          this[j].url.hash = e10;
        }
        get search() {
          return this[j].url.search;
        }
        set search(e10) {
          this[j].url.search = e10;
        }
        get password() {
          return this[j].url.password;
        }
        set password(e10) {
          this[j].url.password = e10;
        }
        get username() {
          return this[j].url.username;
        }
        set username(e10) {
          this[j].url.username = e10;
        }
        get basePath() {
          return this[j].basePath;
        }
        set basePath(e10) {
          this[j].basePath = e10.startsWith("/") ? e10 : `/${e10}`;
        }
        toString() {
          return this.href;
        }
        toJSON() {
          return this.href;
        }
        [Symbol.for("edge-runtime.inspect.custom")]() {
          return { href: this.href, origin: this.origin, protocol: this.protocol, username: this.username, password: this.password, host: this.host, hostname: this.hostname, port: this.port, pathname: this.pathname, search: this.search, searchParams: this.searchParams, hash: this.hash };
        }
        clone() {
          return new L(String(this), this[j].options);
        }
      }
      var q = r(945);
      let H = Symbol("internal request");
      class V extends Request {
        constructor(e10, t10 = {}) {
          let r10 = "string" != typeof e10 && "url" in e10 ? e10.url : String(e10);
          A(r10), e10 instanceof Request ? super(e10, t10) : super(r10, t10);
          let n10 = new L(r10, { headers: E(this.headers), nextConfig: t10.nextConfig });
          this[H] = { cookies: new q.RequestCookies(this.headers), geo: t10.geo || {}, ip: t10.ip, nextUrl: n10, url: n10.toString() };
        }
        [Symbol.for("edge-runtime.inspect.custom")]() {
          return { cookies: this.cookies, geo: this.geo, ip: this.ip, nextUrl: this.nextUrl, url: this.url, bodyUsed: this.bodyUsed, cache: this.cache, credentials: this.credentials, destination: this.destination, headers: Object.fromEntries(this.headers), integrity: this.integrity, keepalive: this.keepalive, method: this.method, mode: this.mode, redirect: this.redirect, referrer: this.referrer, referrerPolicy: this.referrerPolicy, signal: this.signal };
        }
        get cookies() {
          return this[H].cookies;
        }
        get geo() {
          return this[H].geo;
        }
        get ip() {
          return this[H].ip;
        }
        get nextUrl() {
          return this[H].nextUrl;
        }
        get page() {
          throw new b();
        }
        get ua() {
          throw new _();
        }
        get url() {
          return this[H].url;
        }
      }
      class F {
        static get(e10, t10, r10) {
          let n10 = Reflect.get(e10, t10, r10);
          return "function" == typeof n10 ? n10.bind(e10) : n10;
        }
        static set(e10, t10, r10, n10) {
          return Reflect.set(e10, t10, r10, n10);
        }
        static has(e10, t10) {
          return Reflect.has(e10, t10);
        }
        static deleteProperty(e10, t10) {
          return Reflect.deleteProperty(e10, t10);
        }
      }
      let W = Symbol("internal response"), B = /* @__PURE__ */ new Set([301, 302, 303, 307, 308]);
      function K(e10, t10) {
        var r10;
        if (null == e10 ? void 0 : null == (r10 = e10.request) ? void 0 : r10.headers) {
          if (!(e10.request.headers instanceof Headers)) throw Error("request.headers must be an instance of Headers");
          let r11 = [];
          for (let [n10, i10] of e10.request.headers) t10.set("x-middleware-request-" + n10, i10), r11.push(n10);
          t10.set("x-middleware-override-headers", r11.join(","));
        }
      }
      class J extends Response {
        constructor(e10, t10 = {}) {
          super(e10, t10);
          let r10 = this.headers, n10 = new Proxy(new q.ResponseCookies(r10), { get(e11, n11, i10) {
            switch (n11) {
              case "delete":
              case "set":
                return (...i11) => {
                  let a10 = Reflect.apply(e11[n11], e11, i11), o10 = new Headers(r10);
                  return a10 instanceof q.ResponseCookies && r10.set("x-middleware-set-cookie", a10.getAll().map((e12) => (0, q.stringifyCookie)(e12)).join(",")), K(t10, o10), a10;
                };
              default:
                return F.get(e11, n11, i10);
            }
          } });
          this[W] = { cookies: n10, url: t10.url ? new L(t10.url, { headers: E(r10), nextConfig: t10.nextConfig }) : void 0 };
        }
        [Symbol.for("edge-runtime.inspect.custom")]() {
          return { cookies: this.cookies, url: this.url, body: this.body, bodyUsed: this.bodyUsed, headers: Object.fromEntries(this.headers), ok: this.ok, redirected: this.redirected, status: this.status, statusText: this.statusText, type: this.type };
        }
        get cookies() {
          return this[W].cookies;
        }
        static json(e10, t10) {
          let r10 = Response.json(e10, t10);
          return new J(r10.body, r10);
        }
        static redirect(e10, t10) {
          let r10 = "number" == typeof t10 ? t10 : (null == t10 ? void 0 : t10.status) ?? 307;
          if (!B.has(r10)) throw RangeError('Failed to execute "redirect" on "response": Invalid status code');
          let n10 = "object" == typeof t10 ? t10 : {}, i10 = new Headers(null == n10 ? void 0 : n10.headers);
          return i10.set("Location", A(e10)), new J(null, { ...n10, headers: i10, status: r10 });
        }
        static rewrite(e10, t10) {
          let r10 = new Headers(null == t10 ? void 0 : t10.headers);
          return r10.set("x-middleware-rewrite", A(e10)), K(t10, r10), new J(null, { ...t10, headers: r10 });
        }
        static next(e10) {
          let t10 = new Headers(null == e10 ? void 0 : e10.headers);
          return t10.set("x-middleware-next", "1"), K(e10, t10), new J(null, { ...e10, headers: t10 });
        }
      }
      function G(e10, t10) {
        let r10 = "string" == typeof t10 ? new URL(t10) : t10, n10 = new URL(e10, t10), i10 = r10.protocol + "//" + r10.host;
        return n10.protocol + "//" + n10.host === i10 ? n10.toString().replace(i10, "") : n10.toString();
      }
      let z = [["RSC"], ["Next-Router-State-Tree"], ["Next-Router-Prefetch"]], Q = ["__nextFallback", "__nextLocale", "__nextInferredLocaleFromDefault", "__nextDefaultLocale", "__nextIsNotFound", "_rsc"], X = ["__nextDataReq"];
      class Y extends Error {
        constructor() {
          super("Headers cannot be modified. Read more: https://nextjs.org/docs/app/api-reference/functions/headers");
        }
        static callable() {
          throw new Y();
        }
      }
      class Z extends Headers {
        constructor(e10) {
          super(), this.headers = new Proxy(e10, { get(t10, r10, n10) {
            if ("symbol" == typeof r10) return F.get(t10, r10, n10);
            let i10 = r10.toLowerCase(), a10 = Object.keys(e10).find((e11) => e11.toLowerCase() === i10);
            if (void 0 !== a10) return F.get(t10, a10, n10);
          }, set(t10, r10, n10, i10) {
            if ("symbol" == typeof r10) return F.set(t10, r10, n10, i10);
            let a10 = r10.toLowerCase(), o10 = Object.keys(e10).find((e11) => e11.toLowerCase() === a10);
            return F.set(t10, o10 ?? r10, n10, i10);
          }, has(t10, r10) {
            if ("symbol" == typeof r10) return F.has(t10, r10);
            let n10 = r10.toLowerCase(), i10 = Object.keys(e10).find((e11) => e11.toLowerCase() === n10);
            return void 0 !== i10 && F.has(t10, i10);
          }, deleteProperty(t10, r10) {
            if ("symbol" == typeof r10) return F.deleteProperty(t10, r10);
            let n10 = r10.toLowerCase(), i10 = Object.keys(e10).find((e11) => e11.toLowerCase() === n10);
            return void 0 === i10 || F.deleteProperty(t10, i10);
          } });
        }
        static seal(e10) {
          return new Proxy(e10, { get(e11, t10, r10) {
            switch (t10) {
              case "append":
              case "delete":
              case "set":
                return Y.callable;
              default:
                return F.get(e11, t10, r10);
            }
          } });
        }
        merge(e10) {
          return Array.isArray(e10) ? e10.join(", ") : e10;
        }
        static from(e10) {
          return e10 instanceof Headers ? e10 : new Z(e10);
        }
        append(e10, t10) {
          let r10 = this.headers[e10];
          "string" == typeof r10 ? this.headers[e10] = [r10, t10] : Array.isArray(r10) ? r10.push(t10) : this.headers[e10] = t10;
        }
        delete(e10) {
          delete this.headers[e10];
        }
        get(e10) {
          let t10 = this.headers[e10];
          return void 0 !== t10 ? this.merge(t10) : null;
        }
        has(e10) {
          return void 0 !== this.headers[e10];
        }
        set(e10, t10) {
          this.headers[e10] = t10;
        }
        forEach(e10, t10) {
          for (let [r10, n10] of this.entries()) e10.call(t10, n10, r10, this);
        }
        *entries() {
          for (let e10 of Object.keys(this.headers)) {
            let t10 = e10.toLowerCase(), r10 = this.get(t10);
            yield [t10, r10];
          }
        }
        *keys() {
          for (let e10 of Object.keys(this.headers)) {
            let t10 = e10.toLowerCase();
            yield t10;
          }
        }
        *values() {
          for (let e10 of Object.keys(this.headers)) {
            let t10 = this.get(e10);
            yield t10;
          }
        }
        [Symbol.iterator]() {
          return this.entries();
        }
      }
      var ee = r(452);
      class et extends Error {
        constructor() {
          super("Cookies can only be modified in a Server Action or Route Handler. Read more: https://nextjs.org/docs/app/api-reference/functions/cookies#cookiessetname-value-options");
        }
        static callable() {
          throw new et();
        }
      }
      class er {
        static seal(e10) {
          return new Proxy(e10, { get(e11, t10, r10) {
            switch (t10) {
              case "clear":
              case "delete":
              case "set":
                return et.callable;
              default:
                return F.get(e11, t10, r10);
            }
          } });
        }
      }
      let en = Symbol.for("next.mutated.cookies");
      class ei {
        static wrap(e10, t10) {
          let r10 = new q.ResponseCookies(new Headers());
          for (let t11 of e10.getAll()) r10.set(t11);
          let n10 = [], i10 = /* @__PURE__ */ new Set(), a10 = () => {
            let e11 = ee.A.getStore();
            if (e11 && (e11.pathWasRevalidated = true), n10 = r10.getAll().filter((e12) => i10.has(e12.name)), t10) {
              let e12 = [];
              for (let t11 of n10) {
                let r11 = new q.ResponseCookies(new Headers());
                r11.set(t11), e12.push(r11.toString());
              }
              t10(e12);
            }
          };
          return new Proxy(r10, { get(e11, t11, r11) {
            switch (t11) {
              case en:
                return n10;
              case "delete":
                return function(...t12) {
                  i10.add("string" == typeof t12[0] ? t12[0] : t12[0].name);
                  try {
                    e11.delete(...t12);
                  } finally {
                    a10();
                  }
                };
              case "set":
                return function(...t12) {
                  i10.add("string" == typeof t12[0] ? t12[0] : t12[0].name);
                  try {
                    return e11.set(...t12);
                  } finally {
                    a10();
                  }
                };
              default:
                return F.get(e11, t11, r11);
            }
          } });
        }
      }
      !function(e10) {
        e10.handleRequest = "BaseServer.handleRequest", e10.run = "BaseServer.run", e10.pipe = "BaseServer.pipe", e10.getStaticHTML = "BaseServer.getStaticHTML", e10.render = "BaseServer.render", e10.renderToResponseWithComponents = "BaseServer.renderToResponseWithComponents", e10.renderToResponse = "BaseServer.renderToResponse", e10.renderToHTML = "BaseServer.renderToHTML", e10.renderError = "BaseServer.renderError", e10.renderErrorToResponse = "BaseServer.renderErrorToResponse", e10.renderErrorToHTML = "BaseServer.renderErrorToHTML", e10.render404 = "BaseServer.render404";
      }(nM || (nM = {})), function(e10) {
        e10.loadDefaultErrorComponents = "LoadComponents.loadDefaultErrorComponents", e10.loadComponents = "LoadComponents.loadComponents";
      }(nj || (nj = {})), function(e10) {
        e10.getRequestHandler = "NextServer.getRequestHandler", e10.getServer = "NextServer.getServer", e10.getServerRequestHandler = "NextServer.getServerRequestHandler", e10.createServer = "createServer.createServer";
      }(nL || (nL = {})), function(e10) {
        e10.compression = "NextNodeServer.compression", e10.getBuildId = "NextNodeServer.getBuildId", e10.createComponentTree = "NextNodeServer.createComponentTree", e10.clientComponentLoading = "NextNodeServer.clientComponentLoading", e10.getLayoutOrPageModule = "NextNodeServer.getLayoutOrPageModule", e10.generateStaticRoutes = "NextNodeServer.generateStaticRoutes", e10.generateFsStaticRoutes = "NextNodeServer.generateFsStaticRoutes", e10.generatePublicRoutes = "NextNodeServer.generatePublicRoutes", e10.generateImageRoutes = "NextNodeServer.generateImageRoutes.route", e10.sendRenderResult = "NextNodeServer.sendRenderResult", e10.proxyRequest = "NextNodeServer.proxyRequest", e10.runApi = "NextNodeServer.runApi", e10.render = "NextNodeServer.render", e10.renderHTML = "NextNodeServer.renderHTML", e10.imageOptimizer = "NextNodeServer.imageOptimizer", e10.getPagePath = "NextNodeServer.getPagePath", e10.getRoutesManifest = "NextNodeServer.getRoutesManifest", e10.findPageComponents = "NextNodeServer.findPageComponents", e10.getFontManifest = "NextNodeServer.getFontManifest", e10.getServerComponentManifest = "NextNodeServer.getServerComponentManifest", e10.getRequestHandler = "NextNodeServer.getRequestHandler", e10.renderToHTML = "NextNodeServer.renderToHTML", e10.renderError = "NextNodeServer.renderError", e10.renderErrorToHTML = "NextNodeServer.renderErrorToHTML", e10.render404 = "NextNodeServer.render404", e10.startResponse = "NextNodeServer.startResponse", e10.route = "route", e10.onProxyReq = "onProxyReq", e10.apiResolver = "apiResolver", e10.internalFetch = "internalFetch";
      }(nq || (nq = {})), (nH || (nH = {})).startServer = "startServer.startServer", function(e10) {
        e10.getServerSideProps = "Render.getServerSideProps", e10.getStaticProps = "Render.getStaticProps", e10.renderToString = "Render.renderToString", e10.renderDocument = "Render.renderDocument", e10.createBodyResult = "Render.createBodyResult";
      }(nV || (nV = {})), function(e10) {
        e10.renderToString = "AppRender.renderToString", e10.renderToReadableStream = "AppRender.renderToReadableStream", e10.getBodyResult = "AppRender.getBodyResult", e10.fetch = "AppRender.fetch";
      }(nF || (nF = {})), (nW || (nW = {})).executeRoute = "Router.executeRoute", (nB || (nB = {})).runHandler = "Node.runHandler", (nK || (nK = {})).runHandler = "AppRouteRouteHandlers.runHandler", function(e10) {
        e10.generateMetadata = "ResolveMetadata.generateMetadata", e10.generateViewport = "ResolveMetadata.generateViewport";
      }(nJ || (nJ = {})), (nG || (nG = {})).execute = "Middleware.execute";
      let ea = ["Middleware.execute", "BaseServer.handleRequest", "Render.getServerSideProps", "Render.getStaticProps", "AppRender.fetch", "AppRender.getBodyResult", "Render.renderDocument", "Node.runHandler", "AppRouteRouteHandlers.runHandler", "ResolveMetadata.generateMetadata", "ResolveMetadata.generateViewport", "NextNodeServer.createComponentTree", "NextNodeServer.findPageComponents", "NextNodeServer.getLayoutOrPageModule", "NextNodeServer.startResponse", "NextNodeServer.clientComponentLoading"], eo = ["NextNodeServer.findPageComponents", "NextNodeServer.createComponentTree", "NextNodeServer.clientComponentLoading"], { context: es, propagation: el, trace: ec, SpanStatusCode: eu, SpanKind: ed, ROOT_CONTEXT: ep } = n = r(439), eh = (e10) => null !== e10 && "object" == typeof e10 && "function" == typeof e10.then, ef = (e10, t10) => {
        (null == t10 ? void 0 : t10.bubble) === true ? e10.setAttribute("next.bubble", true) : (t10 && e10.recordException(t10), e10.setStatus({ code: eu.ERROR, message: null == t10 ? void 0 : t10.message })), e10.end();
      }, eg = /* @__PURE__ */ new Map(), em = n.createContextKey("next.rootSpanId"), ey = 0, ew = () => ey++;
      class eb {
        getTracerInstance() {
          return ec.getTracer("next.js", "0.0.1");
        }
        getContext() {
          return es;
        }
        getActiveScopeSpan() {
          return ec.getSpan(null == es ? void 0 : es.active());
        }
        withPropagatedContext(e10, t10, r10) {
          let n10 = es.active();
          if (ec.getSpanContext(n10)) return t10();
          let i10 = el.extract(n10, e10, r10);
          return es.with(i10, t10);
        }
        trace(...e10) {
          var t10;
          let [r10, n10, i10] = e10, { fn: a10, options: o10 } = "function" == typeof n10 ? { fn: n10, options: {} } : { fn: i10, options: { ...n10 } }, s2 = o10.spanName ?? r10;
          if (!ea.includes(r10) && "1" !== process.env.NEXT_OTEL_VERBOSE || o10.hideSpan) return a10();
          let l2 = this.getSpanContext((null == o10 ? void 0 : o10.parentSpan) ?? this.getActiveScopeSpan()), c2 = false;
          l2 ? (null == (t10 = ec.getSpanContext(l2)) ? void 0 : t10.isRemote) && (c2 = true) : (l2 = (null == es ? void 0 : es.active()) ?? ep, c2 = true);
          let u2 = ew();
          return o10.attributes = { "next.span_name": s2, "next.span_type": r10, ...o10.attributes }, es.with(l2.setValue(em, u2), () => this.getTracerInstance().startActiveSpan(s2, o10, (e11) => {
            let t11 = "performance" in globalThis ? globalThis.performance.now() : void 0, n11 = () => {
              eg.delete(u2), t11 && process.env.NEXT_OTEL_PERFORMANCE_PREFIX && eo.includes(r10 || "") && performance.measure(`${process.env.NEXT_OTEL_PERFORMANCE_PREFIX}:next-${(r10.split(".").pop() || "").replace(/[A-Z]/g, (e12) => "-" + e12.toLowerCase())}`, { start: t11, end: performance.now() });
            };
            c2 && eg.set(u2, new Map(Object.entries(o10.attributes ?? {})));
            try {
              if (a10.length > 1) return a10(e11, (t13) => ef(e11, t13));
              let t12 = a10(e11);
              if (eh(t12)) return t12.then((t13) => (e11.end(), t13)).catch((t13) => {
                throw ef(e11, t13), t13;
              }).finally(n11);
              return e11.end(), n11(), t12;
            } catch (t12) {
              throw ef(e11, t12), n11(), t12;
            }
          }));
        }
        wrap(...e10) {
          let t10 = this, [r10, n10, i10] = 3 === e10.length ? e10 : [e10[0], {}, e10[1]];
          return ea.includes(r10) || "1" === process.env.NEXT_OTEL_VERBOSE ? function() {
            let e11 = n10;
            "function" == typeof e11 && "function" == typeof i10 && (e11 = e11.apply(this, arguments));
            let a10 = arguments.length - 1, o10 = arguments[a10];
            if ("function" != typeof o10) return t10.trace(r10, e11, () => i10.apply(this, arguments));
            {
              let n11 = t10.getContext().bind(es.active(), o10);
              return t10.trace(r10, e11, (e12, t11) => (arguments[a10] = function(e13) {
                return null == t11 || t11(e13), n11.apply(this, arguments);
              }, i10.apply(this, arguments)));
            }
          } : i10;
        }
        startSpan(...e10) {
          let [t10, r10] = e10, n10 = this.getSpanContext((null == r10 ? void 0 : r10.parentSpan) ?? this.getActiveScopeSpan());
          return this.getTracerInstance().startSpan(t10, r10, n10);
        }
        getSpanContext(e10) {
          return e10 ? ec.setSpan(es.active(), e10) : void 0;
        }
        getRootSpanAttributes() {
          let e10 = es.active().getValue(em);
          return eg.get(e10);
        }
      }
      let e_ = (() => {
        let e10 = new eb();
        return () => e10;
      })(), ev = "__prerender_bypass";
      Symbol("__next_preview_data"), Symbol(ev);
      class eS {
        constructor(e10, t10, r10, n10) {
          var i10;
          let a10 = e10 && function(e11, t11) {
            let r11 = Z.from(e11.headers);
            return { isOnDemandRevalidate: r11.get("x-prerender-revalidate") === t11.previewModeId, revalidateOnlyGenerated: r11.has("x-prerender-revalidate-if-generated") };
          }(t10, e10).isOnDemandRevalidate, o10 = null == (i10 = r10.get(ev)) ? void 0 : i10.value;
          this.isEnabled = !!(!a10 && o10 && e10 && o10 === e10.previewModeId), this._previewModeId = null == e10 ? void 0 : e10.previewModeId, this._mutableCookies = n10;
        }
        enable() {
          if (!this._previewModeId) throw Error("Invariant: previewProps missing previewModeId this should never happen");
          this._mutableCookies.set({ name: ev, value: this._previewModeId, httpOnly: true, sameSite: "none", secure: true, path: "/" });
        }
        disable() {
          this._mutableCookies.set({ name: ev, value: "", httpOnly: true, sameSite: "none", secure: true, path: "/", expires: /* @__PURE__ */ new Date(0) });
        }
      }
      function eE(e10, t10) {
        if ("x-middleware-set-cookie" in e10.headers && "string" == typeof e10.headers["x-middleware-set-cookie"]) {
          let r10 = e10.headers["x-middleware-set-cookie"], n10 = new Headers();
          for (let e11 of S(r10)) n10.append("set-cookie", e11);
          for (let e11 of new q.ResponseCookies(n10).getAll()) t10.set(e11);
        }
      }
      let eA = { wrap(e10, { req: t10, res: r10, renderOpts: n10 }, i10) {
        let a10;
        function o10(e11) {
          r10 && r10.setHeader("Set-Cookie", e11);
        }
        n10 && "previewProps" in n10 && (a10 = n10.previewProps);
        let s2 = {}, l2 = { get headers() {
          return s2.headers || (s2.headers = function(e11) {
            let t11 = Z.from(e11);
            for (let e12 of z) t11.delete(e12.toString().toLowerCase());
            return Z.seal(t11);
          }(t10.headers)), s2.headers;
        }, get cookies() {
          if (!s2.cookies) {
            let e11 = new q.RequestCookies(Z.from(t10.headers));
            eE(t10, e11), s2.cookies = er.seal(e11);
          }
          return s2.cookies;
        }, get mutableCookies() {
          if (!s2.mutableCookies) {
            let e11 = function(e12, t11) {
              let r11 = new q.RequestCookies(Z.from(e12));
              return ei.wrap(r11, t11);
            }(t10.headers, (null == n10 ? void 0 : n10.onUpdateCookies) || (r10 ? o10 : void 0));
            eE(t10, e11), s2.mutableCookies = e11;
          }
          return s2.mutableCookies;
        }, get draftMode() {
          return s2.draftMode || (s2.draftMode = new eS(a10, t10, this.cookies, this.mutableCookies)), s2.draftMode;
        }, reactLoadableManifest: (null == n10 ? void 0 : n10.reactLoadableManifest) || {}, assetPrefix: (null == n10 ? void 0 : n10.assetPrefix) || "" };
        return e10.run(l2, i10, l2);
      } };
      var ek = r(228);
      let ex = (0, ek.P)();
      function eP(e10) {
        let t10 = ex.getStore();
        if (t10) return t10;
        throw Error("`" + e10 + "` was called outside a request scope. Read more: https://nextjs.org/docs/messages/next-dynamic-api-wrong-context");
      }
      function eT() {
        return { previewModeId: process.env.__NEXT_PREVIEW_MODE_ID, previewModeSigningKey: process.env.__NEXT_PREVIEW_MODE_SIGNING_KEY || "", previewModeEncryptionKey: process.env.__NEXT_PREVIEW_MODE_ENCRYPTION_KEY || "" };
      }
      class eC extends V {
        constructor(e10) {
          super(e10.input, e10.init), this.sourcePage = e10.page;
        }
        get request() {
          throw new w({ page: this.sourcePage });
        }
        respondWith() {
          throw new w({ page: this.sourcePage });
        }
        waitUntil() {
          throw new w({ page: this.sourcePage });
        }
      }
      let eO = { keys: (e10) => Array.from(e10.keys()), get: (e10, t10) => e10.get(t10) ?? void 0 }, eR = (e10, t10) => e_().withPropagatedContext(e10.headers, t10, eO), eI = false;
      async function eN(e10) {
        let t10, n10;
        !function() {
          if (!eI && (eI = true, "true" === process.env.NEXT_PRIVATE_TEST_PROXY)) {
            let { interceptTestApis: e11, wrapRequestHandler: t11 } = r(177);
            e11(), eR = t11(eR);
          }
        }(), await m();
        let i10 = void 0 !== self.__BUILD_MANIFEST;
        e10.request.url = e10.request.url.replace(/\.rsc($|\?)/, "$1");
        let a10 = new L(e10.request.url, { headers: e10.request.headers, nextConfig: e10.request.nextConfig });
        for (let e11 of [...a10.searchParams.keys()]) {
          let t11 = a10.searchParams.getAll(e11);
          !function(e12, t12) {
            for (let r10 of ["nxtP", "nxtI"]) e12 !== r10 && e12.startsWith(r10) && t12(e12.substring(r10.length));
          }(e11, (r10) => {
            for (let e12 of (a10.searchParams.delete(r10), t11)) a10.searchParams.append(r10, e12);
            a10.searchParams.delete(e11);
          });
        }
        let o10 = a10.buildId;
        a10.buildId = "";
        let s2 = e10.request.headers["x-nextjs-data"];
        s2 && "/index" === a10.pathname && (a10.pathname = "/");
        let l2 = function(e11) {
          let t11 = new Headers();
          for (let [r10, n11] of Object.entries(e11)) for (let e12 of Array.isArray(n11) ? n11 : [n11]) void 0 !== e12 && ("number" == typeof e12 && (e12 = e12.toString()), t11.append(r10, e12));
          return t11;
        }(e10.request.headers), c2 = /* @__PURE__ */ new Map();
        if (!i10) for (let e11 of z) {
          let t11 = e11.toString().toLowerCase();
          l2.get(t11) && (c2.set(t11, l2.get(t11)), l2.delete(t11));
        }
        let u2 = new eC({ page: e10.page, input: function(e11, t11) {
          let r10 = "string" == typeof e11, n11 = r10 ? new URL(e11) : e11;
          for (let e12 of Q) n11.searchParams.delete(e12);
          if (t11) for (let e12 of X) n11.searchParams.delete(e12);
          return r10 ? n11.toString() : n11;
        }(a10, true).toString(), init: { body: e10.request.body, geo: e10.request.geo, headers: l2, ip: e10.request.ip, method: e10.request.method, nextConfig: e10.request.nextConfig, signal: e10.request.signal } });
        s2 && Object.defineProperty(u2, "__isData", { enumerable: false, value: true }), !globalThis.__incrementalCacheShared && e10.IncrementalCache && (globalThis.__incrementalCache = new e10.IncrementalCache({ appDir: true, fetchCache: true, minimalMode: true, fetchCacheKeyPrefix: "", dev: false, requestHeaders: e10.request.headers, requestProtocol: "https", getPrerenderManifest: () => ({ version: -1, routes: {}, dynamicRoutes: {}, notFoundRoutes: [], preview: eT() }) }));
        let d2 = new C({ request: u2, page: e10.page });
        if ((t10 = await eR(u2, () => "/middleware" === e10.page || "/src/middleware" === e10.page ? e_().trace(nG.execute, { spanName: `middleware ${u2.method} ${u2.nextUrl.pathname}`, attributes: { "http.target": u2.nextUrl.pathname, "http.method": u2.method } }, () => eA.wrap(ex, { req: u2, renderOpts: { onUpdateCookies: (e11) => {
          n10 = e11;
        }, previewProps: eT() } }, () => e10.handler(u2, d2))) : e10.handler(u2, d2))) && !(t10 instanceof Response)) throw TypeError("Expected an instance of Response to be returned");
        t10 && n10 && t10.headers.set("set-cookie", n10);
        let p2 = null == t10 ? void 0 : t10.headers.get("x-middleware-rewrite");
        if (t10 && p2 && !i10) {
          let r10 = new L(p2, { forceLocale: true, headers: e10.request.headers, nextConfig: e10.request.nextConfig });
          r10.host === u2.nextUrl.host && (r10.buildId = o10 || r10.buildId, t10.headers.set("x-middleware-rewrite", String(r10)));
          let n11 = G(String(r10), String(a10));
          s2 && t10.headers.set("x-nextjs-rewrite", n11);
        }
        let h2 = null == t10 ? void 0 : t10.headers.get("Location");
        if (t10 && h2 && !i10) {
          let r10 = new L(h2, { forceLocale: false, headers: e10.request.headers, nextConfig: e10.request.nextConfig });
          t10 = new Response(t10.body, t10), r10.host === u2.nextUrl.host && (r10.buildId = o10 || r10.buildId, t10.headers.set("Location", String(r10))), s2 && (t10.headers.delete("Location"), t10.headers.set("x-nextjs-redirect", G(String(r10), String(a10))));
        }
        let f2 = t10 || J.next(), g2 = f2.headers.get("x-middleware-override-headers"), y2 = [];
        if (g2) {
          for (let [e11, t11] of c2) f2.headers.set(`x-middleware-request-${e11}`, t11), y2.push(e11);
          y2.length > 0 && f2.headers.set("x-middleware-override-headers", g2 + "," + y2.join(","));
        }
        return { response: f2, waitUntil: Promise.all(d2[P]), fetchMetrics: u2.fetchMetrics };
      }
      var e$ = function(e10, t10, r10, n10, i10) {
        if ("m" === n10) throw TypeError("Private method is not writable");
        if ("a" === n10 && !i10) throw TypeError("Private accessor was defined without a setter");
        if ("function" == typeof t10 ? e10 !== t10 || !i10 : !t10.has(e10)) throw TypeError("Cannot write private member to an object whose class did not declare it");
        return "a" === n10 ? i10.call(e10, r10) : i10 ? i10.value = r10 : t10.set(e10, r10), r10;
      }, eU = function(e10, t10, r10, n10) {
        if ("a" === r10 && !n10) throw TypeError("Private accessor was defined without a getter");
        if ("function" == typeof t10 ? e10 !== t10 || !n10 : !t10.has(e10)) throw TypeError("Cannot read private member from an object whose class did not declare it");
        return "m" === r10 ? n10 : "a" === r10 ? n10.call(e10) : n10 ? n10.value : t10.get(e10);
      };
      function eD(e10) {
        let t10 = e10 ? "__Secure-" : "";
        return { sessionToken: { name: `${t10}authjs.session-token`, options: { httpOnly: true, sameSite: "lax", path: "/", secure: e10 } }, callbackUrl: { name: `${t10}authjs.callback-url`, options: { httpOnly: true, sameSite: "lax", path: "/", secure: e10 } }, csrfToken: { name: `${e10 ? "__Host-" : ""}authjs.csrf-token`, options: { httpOnly: true, sameSite: "lax", path: "/", secure: e10 } }, pkceCodeVerifier: { name: `${t10}authjs.pkce.code_verifier`, options: { httpOnly: true, sameSite: "lax", path: "/", secure: e10, maxAge: 900 } }, state: { name: `${t10}authjs.state`, options: { httpOnly: true, sameSite: "lax", path: "/", secure: e10, maxAge: 900 } }, nonce: { name: `${t10}authjs.nonce`, options: { httpOnly: true, sameSite: "lax", path: "/", secure: e10 } }, webauthnChallenge: { name: `${t10}authjs.challenge`, options: { httpOnly: true, sameSite: "lax", path: "/", secure: e10, maxAge: 900 } } };
      }
      class eM {
        constructor(e10, t10, r10) {
          if (nz.add(this), nQ.set(this, {}), nX.set(this, void 0), nY.set(this, void 0), e$(this, nY, r10, "f"), e$(this, nX, e10, "f"), !t10) return;
          let { name: n10 } = e10;
          for (let [e11, r11] of Object.entries(t10)) e11.startsWith(n10) && r11 && (eU(this, nQ, "f")[e11] = r11);
        }
        get value() {
          return Object.keys(eU(this, nQ, "f")).sort((e10, t10) => parseInt(e10.split(".").pop() || "0") - parseInt(t10.split(".").pop() || "0")).map((e10) => eU(this, nQ, "f")[e10]).join("");
        }
        chunk(e10, t10) {
          let r10 = eU(this, nz, "m", n0).call(this);
          for (let n10 of eU(this, nz, "m", nZ).call(this, { name: eU(this, nX, "f").name, value: e10, options: { ...eU(this, nX, "f").options, ...t10 } })) r10[n10.name] = n10;
          return Object.values(r10);
        }
        clean() {
          return Object.values(eU(this, nz, "m", n0).call(this));
        }
      }
      nQ = /* @__PURE__ */ new WeakMap(), nX = /* @__PURE__ */ new WeakMap(), nY = /* @__PURE__ */ new WeakMap(), nz = /* @__PURE__ */ new WeakSet(), nZ = function(e10) {
        let t10 = Math.ceil(e10.value.length / 3936);
        if (1 === t10) return eU(this, nQ, "f")[e10.name] = e10.value, [e10];
        let r10 = [];
        for (let n10 = 0; n10 < t10; n10++) {
          let t11 = `${e10.name}.${n10}`, i10 = e10.value.substr(3936 * n10, 3936);
          r10.push({ ...e10, name: t11, value: i10 }), eU(this, nQ, "f")[t11] = i10;
        }
        return eU(this, nY, "f").debug("CHUNKING_SESSION_COOKIE", { message: "Session cookie exceeds allowed 4096 bytes.", emptyCookieSize: 160, valueSize: e10.value.length, chunks: r10.map((e11) => e11.value.length + 160) }), r10;
      }, n0 = function() {
        let e10 = {};
        for (let t10 in eU(this, nQ, "f")) delete eU(this, nQ, "f")?.[t10], e10[t10] = { name: t10, value: "", options: { ...eU(this, nX, "f").options, maxAge: 0 } };
        return e10;
      };
      class ej extends Error {
        constructor(e10, t10) {
          e10 instanceof Error ? super(void 0, { cause: { err: e10, ...e10.cause, ...t10 } }) : "string" == typeof e10 ? (t10 instanceof Error && (t10 = { err: t10, ...t10.cause }), super(e10, t10)) : super(void 0, e10), this.name = this.constructor.name, this.type = this.constructor.type ?? "AuthError", this.kind = this.constructor.kind ?? "error", Error.captureStackTrace?.(this, this.constructor);
          let r10 = `https://errors.authjs.dev#${this.type.toLowerCase()}`;
          this.message += `${this.message ? ". " : ""}Read more at ${r10}`;
        }
      }
      class eL extends ej {
      }
      eL.kind = "signIn";
      class eq extends ej {
      }
      eq.type = "AdapterError";
      class eH extends ej {
      }
      eH.type = "AccessDenied";
      class eV extends ej {
      }
      eV.type = "CallbackRouteError";
      class eF extends ej {
      }
      eF.type = "ErrorPageLoop";
      class eW extends ej {
      }
      eW.type = "EventError";
      class eB extends ej {
      }
      eB.type = "InvalidCallbackUrl";
      class eK extends eL {
        constructor() {
          super(...arguments), this.code = "credentials";
        }
      }
      eK.type = "CredentialsSignin";
      class eJ extends ej {
      }
      eJ.type = "InvalidEndpoints";
      class eG extends ej {
      }
      eG.type = "InvalidCheck";
      class ez extends ej {
      }
      ez.type = "JWTSessionError";
      class eQ extends ej {
      }
      eQ.type = "MissingAdapter";
      class eX extends ej {
      }
      eX.type = "MissingAdapterMethods";
      class eY extends ej {
      }
      eY.type = "MissingAuthorize";
      class eZ extends ej {
      }
      eZ.type = "MissingSecret";
      class e0 extends eL {
      }
      e0.type = "OAuthAccountNotLinked";
      class e1 extends eL {
      }
      e1.type = "OAuthCallbackError";
      class e2 extends ej {
      }
      e2.type = "OAuthProfileParseError";
      class e5 extends ej {
      }
      e5.type = "SessionTokenError";
      class e3 extends eL {
      }
      e3.type = "OAuthSignInError";
      class e6 extends eL {
      }
      e6.type = "EmailSignInError";
      class e4 extends ej {
      }
      e4.type = "SignOutError";
      class e8 extends ej {
      }
      e8.type = "UnknownAction";
      class e9 extends ej {
      }
      e9.type = "UnsupportedStrategy";
      class e7 extends ej {
      }
      e7.type = "InvalidProvider";
      class te extends ej {
      }
      te.type = "UntrustedHost";
      class tt extends ej {
      }
      tt.type = "Verification";
      class tr extends eL {
      }
      tr.type = "MissingCSRF";
      let tn = /* @__PURE__ */ new Set(["CredentialsSignin", "OAuthAccountNotLinked", "OAuthCallbackError", "AccessDenied", "Verification", "MissingCSRF", "AccountNotLinked", "WebAuthnVerificationError"]);
      class ti extends ej {
      }
      ti.type = "DuplicateConditionalUI";
      class ta extends ej {
      }
      ta.type = "MissingWebAuthnAutocomplete";
      class to extends ej {
      }
      to.type = "WebAuthnVerificationError";
      class ts extends eL {
      }
      ts.type = "AccountNotLinked";
      class tl extends ej {
      }
      tl.type = "ExperimentalFeatureNotEnabled";
      let tc = false;
      function tu(e10, t10) {
        try {
          return /^https?:/.test(new URL(e10, e10.startsWith("/") ? t10 : void 0).protocol);
        } catch {
          return false;
        }
      }
      let td = false, tp = false, th = false, tf = ["createVerificationToken", "useVerificationToken", "getUserByEmail"], tg = ["createUser", "getUser", "getUserByEmail", "getUserByAccount", "updateUser", "linkAccount", "createSession", "getSessionAndUser", "updateSession", "deleteSession"], tm = ["createUser", "getUser", "linkAccount", "getAccount", "getAuthenticator", "createAuthenticator", "listAuthenticatorsByUserId", "updateAuthenticatorCounter"], ty = () => {
        if ("undefined" != typeof globalThis) return globalThis;
        if ("undefined" != typeof self) return self;
        if ("undefined" != typeof window) return window;
        throw Error("unable to locate global object");
      }, tw = async (e10, t10, r10, n10, i10) => {
        let { crypto: { subtle: a10 } } = ty();
        return new Uint8Array(await a10.deriveBits({ name: "HKDF", hash: `SHA-${e10.substr(3)}`, salt: r10, info: n10 }, await a10.importKey("raw", t10, "HKDF", false, ["deriveBits"]), i10 << 3));
      };
      function tb(e10, t10) {
        if ("string" == typeof e10) return new TextEncoder().encode(e10);
        if (!(e10 instanceof Uint8Array)) throw TypeError(`"${t10}"" must be an instance of Uint8Array or a string`);
        return e10;
      }
      async function t_(e10, t10, r10, n10, i10) {
        return tw(function(e11) {
          switch (e11) {
            case "sha256":
            case "sha384":
            case "sha512":
            case "sha1":
              return e11;
            default:
              throw TypeError('unsupported "digest" value');
          }
        }(e10), function(e11) {
          let t11 = tb(e11, "ikm");
          if (!t11.byteLength) throw TypeError('"ikm" must be at least one byte in length');
          return t11;
        }(t10), tb(r10, "salt"), function(e11) {
          let t11 = tb(e11, "info");
          if (t11.byteLength > 1024) throw TypeError('"info" must not contain more than 1024 bytes');
          return t11;
        }(n10), function(e11, t11) {
          if ("number" != typeof e11 || !Number.isInteger(e11) || e11 < 1) throw TypeError('"keylen" must be a positive integer');
          if (e11 > 255 * (parseInt(t11.substr(3), 10) >> 3 || 20)) throw TypeError('"keylen" too large');
          return e11;
        }(i10, e10));
      }
      async function tv(e10, t10) {
        let r10 = `SHA-${e10.slice(-3)}`;
        return new Uint8Array(await crypto.subtle.digest(r10, t10));
      }
      let tS = new TextEncoder(), tE = new TextDecoder();
      function tA(...e10) {
        let t10 = new Uint8Array(e10.reduce((e11, { length: t11 }) => e11 + t11, 0)), r10 = 0;
        for (let n10 of e10) t10.set(n10, r10), r10 += n10.length;
        return t10;
      }
      function tk(e10, t10, r10) {
        if (t10 < 0 || t10 >= 4294967296) throw RangeError(`value must be >= 0 and <= ${4294967296 - 1}. Received ${t10}`);
        e10.set([t10 >>> 24, t10 >>> 16, t10 >>> 8, 255 & t10], r10);
      }
      function tx(e10) {
        let t10 = new Uint8Array(8);
        return tk(t10, Math.floor(e10 / 4294967296), 0), tk(t10, e10 % 4294967296, 4), t10;
      }
      function tP(e10) {
        let t10 = new Uint8Array(4);
        return tk(t10, e10), t10;
      }
      function tT(e10) {
        let t10 = new Uint8Array(e10.length);
        for (let r10 = 0; r10 < e10.length; r10++) {
          let n10 = e10.charCodeAt(r10);
          if (n10 > 127) throw TypeError("non-ASCII string encountered in encode()");
          t10[r10] = n10;
        }
        return t10;
      }
      function tC(e10) {
        if (Uint8Array.fromBase64) return Uint8Array.fromBase64("string" == typeof e10 ? e10 : tE.decode(e10), { alphabet: "base64url" });
        let t10 = e10;
        t10 instanceof Uint8Array && (t10 = tE.decode(t10)), t10 = t10.replace(/-/g, "+").replace(/_/g, "/");
        try {
          return function(e11) {
            if (Uint8Array.fromBase64) return Uint8Array.fromBase64(e11);
            let t11 = atob(e11), r10 = new Uint8Array(t11.length);
            for (let e12 = 0; e12 < t11.length; e12++) r10[e12] = t11.charCodeAt(e12);
            return r10;
          }(t10);
        } catch {
          throw TypeError("The input to be decoded is not correctly encoded.");
        }
      }
      function tO(e10) {
        let t10 = e10;
        return ("string" == typeof t10 && (t10 = tS.encode(t10)), Uint8Array.prototype.toBase64) ? t10.toBase64({ alphabet: "base64url", omitPadding: true }) : function(e11) {
          if (Uint8Array.prototype.toBase64) return e11.toBase64();
          let t11 = [];
          for (let r10 = 0; r10 < e11.length; r10 += 32768) t11.push(String.fromCharCode.apply(null, e11.subarray(r10, r10 + 32768)));
          return btoa(t11.join(""));
        }(t10).replace(/=/g, "").replace(/\+/g, "-").replace(/\//g, "_");
      }
      class tR extends Error {
        static code = "ERR_JOSE_GENERIC";
        code = "ERR_JOSE_GENERIC";
        constructor(e10, t10) {
          super(e10, t10), this.name = this.constructor.name, Error.captureStackTrace?.(this, this.constructor);
        }
      }
      class tI extends tR {
        static code = "ERR_JWT_CLAIM_VALIDATION_FAILED";
        code = "ERR_JWT_CLAIM_VALIDATION_FAILED";
        claim;
        reason;
        payload;
        constructor(e10, t10, r10 = "unspecified", n10 = "unspecified") {
          super(e10, { cause: { claim: r10, reason: n10, payload: t10 } }), this.claim = r10, this.reason = n10, this.payload = t10;
        }
      }
      class tN extends tR {
        static code = "ERR_JWT_EXPIRED";
        code = "ERR_JWT_EXPIRED";
        claim;
        reason;
        payload;
        constructor(e10, t10, r10 = "unspecified", n10 = "unspecified") {
          super(e10, { cause: { claim: r10, reason: n10, payload: t10 } }), this.claim = r10, this.reason = n10, this.payload = t10;
        }
      }
      class t$ extends tR {
        static code = "ERR_JOSE_ALG_NOT_ALLOWED";
        code = "ERR_JOSE_ALG_NOT_ALLOWED";
      }
      class tU extends tR {
        static code = "ERR_JOSE_NOT_SUPPORTED";
        code = "ERR_JOSE_NOT_SUPPORTED";
      }
      class tD extends tR {
        static code = "ERR_JWE_DECRYPTION_FAILED";
        code = "ERR_JWE_DECRYPTION_FAILED";
        constructor(e10 = "decryption operation failed", t10) {
          super(e10, t10);
        }
      }
      class tM extends tR {
        static code = "ERR_JWE_INVALID";
        code = "ERR_JWE_INVALID";
      }
      class tj extends tR {
        static code = "ERR_JWT_INVALID";
        code = "ERR_JWT_INVALID";
      }
      class tL extends tR {
        static code = "ERR_JWK_INVALID";
        code = "ERR_JWK_INVALID";
      }
      class tq extends tR {
        [Symbol.asyncIterator];
        static code = "ERR_JWKS_MULTIPLE_MATCHING_KEYS";
        code = "ERR_JWKS_MULTIPLE_MATCHING_KEYS";
        constructor(e10 = "multiple matching keys found in the JSON Web Key Set", t10) {
          super(e10, t10);
        }
      }
      function tH(e10) {
        if (!tV(e10)) throw Error("CryptoKey instance expected");
      }
      let tV = (e10) => {
        if (e10?.[Symbol.toStringTag] === "CryptoKey") return true;
        try {
          return e10 instanceof CryptoKey;
        } catch {
          return false;
        }
      }, tF = (e10) => e10?.[Symbol.toStringTag] === "KeyObject", tW = (e10) => tV(e10) || tF(e10), tB = (e10) => "object" == typeof e10 && null !== e10;
      function tK(e10) {
        if (!tB(e10) || "[object Object]" !== Object.prototype.toString.call(e10)) return false;
        if (null === Object.getPrototypeOf(e10)) return true;
        let t10 = e10;
        for (; null !== Object.getPrototypeOf(t10); ) t10 = Object.getPrototypeOf(t10);
        return Object.getPrototypeOf(e10) === t10;
      }
      let tJ = (e10) => tK(e10) && "string" == typeof e10.kty, tG = (e10) => "oct" !== e10.kty && ("AKP" === e10.kty && "string" == typeof e10.priv || "string" == typeof e10.d), tz = (e10) => "oct" !== e10.kty && void 0 === e10.d && void 0 === e10.priv, tQ = (e10) => "oct" === e10.kty && "string" == typeof e10.k;
      function tX(e10, t10, ...r10) {
        if ((r10 = r10.filter(Boolean)).length > 2) {
          let t11 = r10.pop();
          e10 += `one of type ${r10.join(", ")}, or ${t11}.`;
        } else 2 === r10.length ? e10 += `one of type ${r10[0]} or ${r10[1]}.` : e10 += `of type ${r10[0]}.`;
        return null == t10 ? e10 += ` Received ${t10}` : "function" == typeof t10 && t10.name ? e10 += ` Received function ${t10.name}` : "object" == typeof t10 && null != t10 && t10.constructor?.name && (e10 += ` Received an instance of ${t10.constructor.name}`), e10;
      }
      let tY = (e10, ...t10) => tX("Key must be ", e10, ...t10), tZ = (e10, t10, ...r10) => tX(`Key for the ${e10} algorithm must be `, t10, ...r10);
      async function t0(e10) {
        if (tF(e10)) {
          if ("secret" !== e10.type) return e10.export({ format: "jwk" });
          e10 = e10.export();
        }
        if (e10 instanceof Uint8Array) return { kty: "oct", k: tO(e10) };
        if (!tV(e10)) throw TypeError(tY(e10, "CryptoKey", "KeyObject", "Uint8Array"));
        if (!e10.extractable) throw TypeError("non-extractable CryptoKey cannot be exported as a JWK");
        let { ext: t10, key_ops: r10, alg: n10, use: i10, ...a10 } = await crypto.subtle.exportKey("jwk", e10);
        return "AKP" === a10.kty && (a10.alg = n10), a10;
      }
      async function t1(e10) {
        return t0(e10);
      }
      let t2 = (e10, t10) => {
        if ("string" != typeof e10 || !e10) throw new tL(`${t10} missing or invalid`);
      };
      async function t5(e10, t10) {
        let r10, n10;
        if (tJ(e10)) r10 = e10;
        else if (tW(e10)) r10 = await t1(e10);
        else throw TypeError(tY(e10, "CryptoKey", "KeyObject", "JSON Web Key"));
        if ("sha256" !== (t10 ??= "sha256") && "sha384" !== t10 && "sha512" !== t10) throw TypeError('digestAlgorithm must one of "sha256", "sha384", or "sha512"');
        switch (r10.kty) {
          case "AKP":
            t2(r10.alg, '"alg" (Algorithm) Parameter'), t2(r10.pub, '"pub" (Public key) Parameter'), n10 = { alg: r10.alg, kty: r10.kty, pub: r10.pub };
            break;
          case "EC":
            t2(r10.crv, '"crv" (Curve) Parameter'), t2(r10.x, '"x" (X Coordinate) Parameter'), t2(r10.y, '"y" (Y Coordinate) Parameter'), n10 = { crv: r10.crv, kty: r10.kty, x: r10.x, y: r10.y };
            break;
          case "OKP":
            t2(r10.crv, '"crv" (Subtype of Key Pair) Parameter'), t2(r10.x, '"x" (Public Key) Parameter'), n10 = { crv: r10.crv, kty: r10.kty, x: r10.x };
            break;
          case "RSA":
            t2(r10.e, '"e" (Exponent) Parameter'), t2(r10.n, '"n" (Modulus) Parameter'), n10 = { e: r10.e, kty: r10.kty, n: r10.n };
            break;
          case "oct":
            t2(r10.k, '"k" (Key Value) Parameter'), n10 = { k: r10.k, kty: r10.kty };
            break;
          default:
            throw new tU('"kty" (Key Type) Parameter missing or unsupported');
        }
        let i10 = tT(JSON.stringify(n10));
        return tO(await tv(t10, i10));
      }
      let t3 = Symbol();
      function t6(e10) {
        switch (e10) {
          case "A128GCM":
          case "A128GCMKW":
          case "A192GCM":
          case "A192GCMKW":
          case "A256GCM":
          case "A256GCMKW":
            return 96;
          case "A128CBC-HS256":
          case "A192CBC-HS384":
          case "A256CBC-HS512":
            return 128;
          default:
            throw new tU(`Unsupported JWE Algorithm: ${e10}`);
        }
      }
      let t4 = (e10) => crypto.getRandomValues(new Uint8Array(t6(e10) >> 3));
      function t8(e10, t10) {
        if (t10.length << 3 !== t6(e10)) throw new tM("Invalid Initialization Vector length");
      }
      function t9(e10, t10) {
        let r10 = e10.byteLength << 3;
        if (r10 !== t10) throw new tM(`Invalid Content Encryption Key length. Expected ${t10} bits, got ${r10} bits`);
      }
      let t7 = (e10, t10 = "algorithm.name") => TypeError(`CryptoKey does not support this operation, its ${t10} must be ${e10}`), re = (e10, t10) => e10.name === t10;
      function rt(e10, t10, r10) {
        switch (t10) {
          case "A128GCM":
          case "A192GCM":
          case "A256GCM": {
            if (!re(e10.algorithm, "AES-GCM")) throw t7("AES-GCM");
            let r11 = parseInt(t10.slice(1, 4), 10);
            if (e10.algorithm.length !== r11) throw t7(r11, "algorithm.length");
            break;
          }
          case "A128KW":
          case "A192KW":
          case "A256KW": {
            if (!re(e10.algorithm, "AES-KW")) throw t7("AES-KW");
            let r11 = parseInt(t10.slice(1, 4), 10);
            if (e10.algorithm.length !== r11) throw t7(r11, "algorithm.length");
            break;
          }
          case "ECDH":
            switch (e10.algorithm.name) {
              case "ECDH":
              case "X25519":
                break;
              default:
                throw t7("ECDH or X25519");
            }
            break;
          case "PBES2-HS256+A128KW":
          case "PBES2-HS384+A192KW":
          case "PBES2-HS512+A256KW":
            if (!re(e10.algorithm, "PBKDF2")) throw t7("PBKDF2");
            break;
          case "RSA-OAEP":
          case "RSA-OAEP-256":
          case "RSA-OAEP-384":
          case "RSA-OAEP-512": {
            if (!re(e10.algorithm, "RSA-OAEP")) throw t7("RSA-OAEP");
            let r11 = parseInt(t10.slice(9), 10) || 1;
            if (parseInt(e10.algorithm.hash.name.slice(4), 10) !== r11) throw t7(`SHA-${r11}`, "algorithm.hash");
            break;
          }
          default:
            throw TypeError("CryptoKey does not support this operation");
        }
        !function(e11, t11) {
          if (t11 && !e11.usages.includes(t11)) throw TypeError(`CryptoKey does not support this operation, its usages must include ${t11}.`);
        }(e10, r10);
      }
      async function rr(e10, t10, r10, n10, i10) {
        if (!(r10 instanceof Uint8Array)) throw TypeError(tY(r10, "Uint8Array"));
        let a10 = parseInt(e10.slice(1, 4), 10), o10 = await crypto.subtle.importKey("raw", r10.subarray(a10 >> 3), "AES-CBC", false, ["encrypt"]), s2 = await crypto.subtle.importKey("raw", r10.subarray(0, a10 >> 3), { hash: `SHA-${a10 << 1}`, name: "HMAC" }, false, ["sign"]), l2 = new Uint8Array(await crypto.subtle.encrypt({ iv: n10, name: "AES-CBC" }, o10, t10)), c2 = tA(i10, n10, l2, tx(i10.length << 3));
        return { ciphertext: l2, tag: new Uint8Array((await crypto.subtle.sign("HMAC", s2, c2)).slice(0, a10 >> 3)), iv: n10 };
      }
      async function rn(e10, t10, r10, n10, i10) {
        let a10;
        r10 instanceof Uint8Array ? a10 = await crypto.subtle.importKey("raw", r10, "AES-GCM", false, ["encrypt"]) : (rt(r10, e10, "encrypt"), a10 = r10);
        let o10 = new Uint8Array(await crypto.subtle.encrypt({ additionalData: i10, iv: n10, name: "AES-GCM", tagLength: 128 }, a10, t10)), s2 = o10.slice(-16);
        return { ciphertext: o10.slice(0, -16), tag: s2, iv: n10 };
      }
      async function ri(e10, t10, r10, n10, i10) {
        if (!tV(r10) && !(r10 instanceof Uint8Array)) throw TypeError(tY(r10, "CryptoKey", "KeyObject", "Uint8Array", "JSON Web Key"));
        switch (n10 ? t8(e10, n10) : n10 = t4(e10), e10) {
          case "A128CBC-HS256":
          case "A192CBC-HS384":
          case "A256CBC-HS512":
            return r10 instanceof Uint8Array && t9(r10, parseInt(e10.slice(-3), 10)), rr(e10, t10, r10, n10, i10);
          case "A128GCM":
          case "A192GCM":
          case "A256GCM":
            return r10 instanceof Uint8Array && t9(r10, parseInt(e10.slice(1, 4), 10)), rn(e10, t10, r10, n10, i10);
          default:
            throw new tU("Unsupported JWE Content Encryption Algorithm");
        }
      }
      function ra(e10, t10) {
        if (e10.algorithm.length !== parseInt(t10.slice(1, 4), 10)) throw TypeError(`Invalid key size for alg: ${t10}`);
      }
      function ro(e10, t10, r10) {
        return e10 instanceof Uint8Array ? crypto.subtle.importKey("raw", e10, "AES-KW", true, [r10]) : (rt(e10, t10, r10), e10);
      }
      async function rs(e10, t10, r10) {
        let n10 = await ro(t10, e10, "wrapKey");
        ra(n10, e10);
        let i10 = await crypto.subtle.importKey("raw", r10, { hash: "SHA-256", name: "HMAC" }, true, ["sign"]);
        return new Uint8Array(await crypto.subtle.wrapKey("raw", i10, n10, "AES-KW"));
      }
      async function rl(e10, t10, r10) {
        let n10 = await ro(t10, e10, "unwrapKey");
        ra(n10, e10);
        let i10 = await crypto.subtle.unwrapKey("raw", r10, n10, "AES-KW", { hash: "SHA-256", name: "HMAC" }, true, ["sign"]);
        return new Uint8Array(await crypto.subtle.exportKey("raw", i10));
      }
      function rc(e10) {
        return tA(tP(e10.length), e10);
      }
      async function ru(e10, t10, r10) {
        let n10 = t10 >> 3, i10 = Math.ceil(n10 / 32), a10 = new Uint8Array(32 * i10);
        for (let t11 = 1; t11 <= i10; t11++) {
          let n11 = new Uint8Array(4 + e10.length + r10.length);
          n11.set(tP(t11), 0), n11.set(e10, 4), n11.set(r10, 4 + e10.length);
          let i11 = await tv("sha256", n11);
          a10.set(i11, (t11 - 1) * 32);
        }
        return a10.slice(0, n10);
      }
      async function rd(e10, t10, r10, n10, i10 = new Uint8Array(), a10 = new Uint8Array()) {
        rt(e10, "ECDH"), rt(t10, "ECDH", "deriveBits");
        let o10 = rc(tT(r10)), s2 = rc(i10), l2 = tA(o10, s2, rc(a10), tP(n10), new Uint8Array());
        return ru(new Uint8Array(await crypto.subtle.deriveBits({ name: e10.algorithm.name, public: e10 }, t10, "X25519" === e10.algorithm.name ? 256 : Math.ceil(parseInt(e10.algorithm.namedCurve.slice(-3), 10) / 8) << 3)), n10, l2);
      }
      function rp(e10) {
        switch (e10.algorithm.namedCurve) {
          case "P-256":
          case "P-384":
          case "P-521":
            return true;
          default:
            return "X25519" === e10.algorithm.name;
        }
      }
      let rh = (e10, t10) => tA(tT(e10), Uint8Array.of(0), t10);
      async function rf(e10, t10, r10, n10) {
        if (!(e10 instanceof Uint8Array) || e10.length < 8) throw new tM("PBES2 Salt Input must be 8 or more octets");
        let i10 = rh(t10, e10), a10 = parseInt(t10.slice(13, 16), 10), o10 = { hash: `SHA-${t10.slice(8, 11)}`, iterations: r10, name: "PBKDF2", salt: i10 }, s2 = await (n10 instanceof Uint8Array ? crypto.subtle.importKey("raw", n10, "PBKDF2", false, ["deriveBits"]) : (rt(n10, t10, "deriveBits"), n10));
        return new Uint8Array(await crypto.subtle.deriveBits(o10, s2, a10));
      }
      async function rg(e10, t10, r10, n10 = 2048, i10 = crypto.getRandomValues(new Uint8Array(16))) {
        let a10 = await rf(i10, e10, n10, t10);
        return { encryptedKey: await rs(e10.slice(-6), a10, r10), p2c: n10, p2s: tO(i10) };
      }
      async function rm(e10, t10, r10, n10, i10) {
        let a10 = await rf(i10, e10, n10, t10);
        return rl(e10.slice(-6), a10, r10);
      }
      function ry(e10, t10) {
        if (e10.startsWith("RS") || e10.startsWith("PS")) {
          let { modulusLength: r10 } = t10.algorithm;
          if ("number" != typeof r10 || r10 < 2048) throw TypeError(`${e10} requires key modulusLength to be 2048 bits or larger`);
        }
      }
      let rw = (e10) => {
        switch (e10) {
          case "RSA-OAEP":
          case "RSA-OAEP-256":
          case "RSA-OAEP-384":
          case "RSA-OAEP-512":
            return "RSA-OAEP";
          default:
            throw new tU(`alg ${e10} is not supported either by JOSE or your javascript runtime`);
        }
      };
      async function rb(e10, t10, r10) {
        return rt(t10, e10, "encrypt"), ry(e10, t10), new Uint8Array(await crypto.subtle.encrypt(rw(e10), t10, r10));
      }
      async function r_(e10, t10, r10) {
        return rt(t10, e10, "decrypt"), ry(e10, t10), new Uint8Array(await crypto.subtle.decrypt(rw(e10), t10, r10));
      }
      async function rv(e10) {
        if (!e10.alg) throw TypeError('"alg" argument is required when "jwk.alg" is not present');
        let { algorithm: t10, keyUsages: r10 } = function(e11) {
          let t11, r11;
          switch (e11.kty) {
            case "AKP":
              switch (e11.alg) {
                case "ML-DSA-44":
                case "ML-DSA-65":
                case "ML-DSA-87":
                  t11 = { name: e11.alg }, r11 = e11.priv ? ["sign"] : ["verify"];
                  break;
                default:
                  throw new tU('Invalid or unsupported JWK "alg" (Algorithm) Parameter value');
              }
              break;
            case "RSA":
              switch (e11.alg) {
                case "PS256":
                case "PS384":
                case "PS512":
                  t11 = { name: "RSA-PSS", hash: `SHA-${e11.alg.slice(-3)}` }, r11 = e11.d ? ["sign"] : ["verify"];
                  break;
                case "RS256":
                case "RS384":
                case "RS512":
                  t11 = { name: "RSASSA-PKCS1-v1_5", hash: `SHA-${e11.alg.slice(-3)}` }, r11 = e11.d ? ["sign"] : ["verify"];
                  break;
                case "RSA-OAEP":
                case "RSA-OAEP-256":
                case "RSA-OAEP-384":
                case "RSA-OAEP-512":
                  t11 = { name: "RSA-OAEP", hash: `SHA-${parseInt(e11.alg.slice(-3), 10) || 1}` }, r11 = e11.d ? ["decrypt", "unwrapKey"] : ["encrypt", "wrapKey"];
                  break;
                default:
                  throw new tU('Invalid or unsupported JWK "alg" (Algorithm) Parameter value');
              }
              break;
            case "EC":
              switch (e11.alg) {
                case "ES256":
                  t11 = { name: "ECDSA", namedCurve: "P-256" }, r11 = e11.d ? ["sign"] : ["verify"];
                  break;
                case "ES384":
                  t11 = { name: "ECDSA", namedCurve: "P-384" }, r11 = e11.d ? ["sign"] : ["verify"];
                  break;
                case "ES512":
                  t11 = { name: "ECDSA", namedCurve: "P-521" }, r11 = e11.d ? ["sign"] : ["verify"];
                  break;
                case "ECDH-ES":
                case "ECDH-ES+A128KW":
                case "ECDH-ES+A192KW":
                case "ECDH-ES+A256KW":
                  t11 = { name: "ECDH", namedCurve: e11.crv }, r11 = e11.d ? ["deriveBits"] : [];
                  break;
                default:
                  throw new tU('Invalid or unsupported JWK "alg" (Algorithm) Parameter value');
              }
              break;
            case "OKP":
              switch (e11.alg) {
                case "Ed25519":
                case "EdDSA":
                  t11 = { name: "Ed25519" }, r11 = e11.d ? ["sign"] : ["verify"];
                  break;
                case "ECDH-ES":
                case "ECDH-ES+A128KW":
                case "ECDH-ES+A192KW":
                case "ECDH-ES+A256KW":
                  t11 = { name: e11.crv }, r11 = e11.d ? ["deriveBits"] : [];
                  break;
                default:
                  throw new tU('Invalid or unsupported JWK "alg" (Algorithm) Parameter value');
              }
              break;
            default:
              throw new tU('Invalid or unsupported JWK "kty" (Key Type) Parameter value');
          }
          return { algorithm: t11, keyUsages: r11 };
        }(e10), n10 = { ...e10 };
        return "AKP" !== n10.kty && delete n10.alg, delete n10.use, crypto.subtle.importKey("jwk", n10, t10, e10.ext ?? (!e10.d && !e10.priv), e10.key_ops ?? r10);
      }
      let rS = async (e10, t10, r10, n10 = false) => {
        let a10 = (i ||= /* @__PURE__ */ new WeakMap()).get(e10);
        if (a10?.[r10]) return a10[r10];
        let o10 = await rv({ ...t10, alg: r10 });
        return n10 && Object.freeze(e10), a10 ? a10[r10] = o10 : i.set(e10, { [r10]: o10 }), o10;
      }, rE = (e10, t10) => {
        let r10;
        let n10 = (i ||= /* @__PURE__ */ new WeakMap()).get(e10);
        if (n10?.[t10]) return n10[t10];
        let a10 = "public" === e10.type, o10 = !!a10;
        if ("x25519" === e10.asymmetricKeyType) {
          switch (t10) {
            case "ECDH-ES":
            case "ECDH-ES+A128KW":
            case "ECDH-ES+A192KW":
            case "ECDH-ES+A256KW":
              break;
            default:
              throw TypeError("given KeyObject instance cannot be used for this algorithm");
          }
          r10 = e10.toCryptoKey(e10.asymmetricKeyType, o10, a10 ? [] : ["deriveBits"]);
        }
        if ("ed25519" === e10.asymmetricKeyType) {
          if ("EdDSA" !== t10 && "Ed25519" !== t10) throw TypeError("given KeyObject instance cannot be used for this algorithm");
          r10 = e10.toCryptoKey(e10.asymmetricKeyType, o10, [a10 ? "verify" : "sign"]);
        }
        switch (e10.asymmetricKeyType) {
          case "ml-dsa-44":
          case "ml-dsa-65":
          case "ml-dsa-87":
            if (t10 !== e10.asymmetricKeyType.toUpperCase()) throw TypeError("given KeyObject instance cannot be used for this algorithm");
            r10 = e10.toCryptoKey(e10.asymmetricKeyType, o10, [a10 ? "verify" : "sign"]);
        }
        if ("rsa" === e10.asymmetricKeyType) {
          let n11;
          switch (t10) {
            case "RSA-OAEP":
              n11 = "SHA-1";
              break;
            case "RS256":
            case "PS256":
            case "RSA-OAEP-256":
              n11 = "SHA-256";
              break;
            case "RS384":
            case "PS384":
            case "RSA-OAEP-384":
              n11 = "SHA-384";
              break;
            case "RS512":
            case "PS512":
            case "RSA-OAEP-512":
              n11 = "SHA-512";
              break;
            default:
              throw TypeError("given KeyObject instance cannot be used for this algorithm");
          }
          if (t10.startsWith("RSA-OAEP")) return e10.toCryptoKey({ name: "RSA-OAEP", hash: n11 }, o10, a10 ? ["encrypt"] : ["decrypt"]);
          r10 = e10.toCryptoKey({ name: t10.startsWith("PS") ? "RSA-PSS" : "RSASSA-PKCS1-v1_5", hash: n11 }, o10, [a10 ? "verify" : "sign"]);
        }
        if ("ec" === e10.asymmetricKeyType) {
          let n11 = (/* @__PURE__ */ new Map([["prime256v1", "P-256"], ["secp384r1", "P-384"], ["secp521r1", "P-521"]])).get(e10.asymmetricKeyDetails?.namedCurve);
          if (!n11) throw TypeError("given KeyObject instance cannot be used for this algorithm");
          "ES256" === t10 && "P-256" === n11 && (r10 = e10.toCryptoKey({ name: "ECDSA", namedCurve: n11 }, o10, [a10 ? "verify" : "sign"])), "ES384" === t10 && "P-384" === n11 && (r10 = e10.toCryptoKey({ name: "ECDSA", namedCurve: n11 }, o10, [a10 ? "verify" : "sign"])), "ES512" === t10 && "P-521" === n11 && (r10 = e10.toCryptoKey({ name: "ECDSA", namedCurve: n11 }, o10, [a10 ? "verify" : "sign"])), t10.startsWith("ECDH-ES") && (r10 = e10.toCryptoKey({ name: "ECDH", namedCurve: n11 }, o10, a10 ? [] : ["deriveBits"]));
        }
        if (!r10) throw TypeError("given KeyObject instance cannot be used for this algorithm");
        return n10 ? n10[t10] = r10 : i.set(e10, { [t10]: r10 }), r10;
      };
      async function rA(e10, t10) {
        if (e10 instanceof Uint8Array || tV(e10)) return e10;
        if (tF(e10)) {
          if ("secret" === e10.type) return e10.export();
          if ("toCryptoKey" in e10 && "function" == typeof e10.toCryptoKey) try {
            return rE(e10, t10);
          } catch (e11) {
            if (e11 instanceof TypeError) throw e11;
          }
          let r10 = e10.export({ format: "jwk" });
          return rS(e10, r10, t10);
        }
        if (tJ(e10)) return e10.k ? tC(e10.k) : rS(e10, e10, t10, true);
        throw Error("unreachable");
      }
      function rk(e10) {
        switch (e10) {
          case "A128GCM":
            return 128;
          case "A192GCM":
            return 192;
          case "A256GCM":
          case "A128CBC-HS256":
            return 256;
          case "A192CBC-HS384":
            return 384;
          case "A256CBC-HS512":
            return 512;
          default:
            throw new tU(`Unsupported JWE Algorithm: ${e10}`);
        }
      }
      let rx = (e10) => crypto.getRandomValues(new Uint8Array(rk(e10) >> 3));
      async function rP(e10, t10) {
        if (!(e10 instanceof Uint8Array)) throw TypeError("First argument must be a buffer");
        if (!(t10 instanceof Uint8Array)) throw TypeError("Second argument must be a buffer");
        let r10 = { name: "HMAC", hash: "SHA-256" }, n10 = await crypto.subtle.generateKey(r10, false, ["sign"]), i10 = new Uint8Array(await crypto.subtle.sign(r10, n10, e10)), a10 = new Uint8Array(await crypto.subtle.sign(r10, n10, t10)), o10 = 0, s2 = -1;
        for (; ++s2 < 32; ) o10 |= i10[s2] ^ a10[s2];
        return 0 === o10;
      }
      async function rT(e10, t10, r10, n10, i10, a10) {
        let o10, s2;
        if (!(t10 instanceof Uint8Array)) throw TypeError(tY(t10, "Uint8Array"));
        let l2 = parseInt(e10.slice(1, 4), 10), c2 = await crypto.subtle.importKey("raw", t10.subarray(l2 >> 3), "AES-CBC", false, ["decrypt"]), u2 = await crypto.subtle.importKey("raw", t10.subarray(0, l2 >> 3), { hash: `SHA-${l2 << 1}`, name: "HMAC" }, false, ["sign"]), d2 = tA(a10, n10, r10, tx(a10.length << 3)), p2 = new Uint8Array((await crypto.subtle.sign("HMAC", u2, d2)).slice(0, l2 >> 3));
        try {
          o10 = await rP(i10, p2);
        } catch {
        }
        if (!o10) throw new tD();
        try {
          s2 = new Uint8Array(await crypto.subtle.decrypt({ iv: n10, name: "AES-CBC" }, c2, r10));
        } catch {
        }
        if (!s2) throw new tD();
        return s2;
      }
      async function rC(e10, t10, r10, n10, i10, a10) {
        let o10;
        t10 instanceof Uint8Array ? o10 = await crypto.subtle.importKey("raw", t10, "AES-GCM", false, ["decrypt"]) : (rt(t10, e10, "decrypt"), o10 = t10);
        try {
          return new Uint8Array(await crypto.subtle.decrypt({ additionalData: a10, iv: n10, name: "AES-GCM", tagLength: 128 }, o10, tA(r10, i10)));
        } catch {
          throw new tD();
        }
      }
      async function rO(e10, t10, r10, n10, i10, a10) {
        if (!tV(t10) && !(t10 instanceof Uint8Array)) throw TypeError(tY(t10, "CryptoKey", "KeyObject", "Uint8Array", "JSON Web Key"));
        if (!n10) throw new tM("JWE Initialization Vector missing");
        if (!i10) throw new tM("JWE Authentication Tag missing");
        switch (t8(e10, n10), e10) {
          case "A128CBC-HS256":
          case "A192CBC-HS384":
          case "A256CBC-HS512":
            return t10 instanceof Uint8Array && t9(t10, parseInt(e10.slice(-3), 10)), rT(e10, t10, r10, n10, i10, a10);
          case "A128GCM":
          case "A192GCM":
          case "A256GCM":
            return t10 instanceof Uint8Array && t9(t10, parseInt(e10.slice(1, 4), 10)), rC(e10, t10, r10, n10, i10, a10);
          default:
            throw new tU("Unsupported JWE Content Encryption Algorithm");
        }
      }
      async function rR(e10, t10, r10, n10) {
        let i10 = e10.slice(0, 7), a10 = await ri(i10, r10, t10, n10, new Uint8Array());
        return { encryptedKey: a10.ciphertext, iv: tO(a10.iv), tag: tO(a10.tag) };
      }
      async function rI(e10, t10, r10, n10, i10) {
        return rO(e10.slice(0, 7), t10, r10, n10, i10, new Uint8Array());
      }
      async function rN(e10, t10, r10, n10, i10 = {}) {
        let a10, o10, s2;
        switch (e10) {
          case "dir":
            s2 = r10;
            break;
          case "ECDH-ES":
          case "ECDH-ES+A128KW":
          case "ECDH-ES+A192KW":
          case "ECDH-ES+A256KW": {
            let l2;
            if (tH(r10), !rp(r10)) throw new tU("ECDH with the provided key is not allowed or not supported by your javascript runtime");
            let { apu: c2, apv: u2 } = i10;
            l2 = i10.epk ? await rA(i10.epk, e10) : (await crypto.subtle.generateKey(r10.algorithm, true, ["deriveBits"])).privateKey;
            let { x: d2, y: p2, crv: h2, kty: f2 } = await t1(l2), g2 = await rd(r10, l2, "ECDH-ES" === e10 ? t10 : e10, "ECDH-ES" === e10 ? rk(t10) : parseInt(e10.slice(-5, -2), 10), c2, u2);
            if (o10 = { epk: { x: d2, crv: h2, kty: f2 } }, "EC" === f2 && (o10.epk.y = p2), c2 && (o10.apu = tO(c2)), u2 && (o10.apv = tO(u2)), "ECDH-ES" === e10) {
              s2 = g2;
              break;
            }
            s2 = n10 || rx(t10);
            let m2 = e10.slice(-6);
            a10 = await rs(m2, g2, s2);
            break;
          }
          case "RSA-OAEP":
          case "RSA-OAEP-256":
          case "RSA-OAEP-384":
          case "RSA-OAEP-512":
            s2 = n10 || rx(t10), tH(r10), a10 = await rb(e10, r10, s2);
            break;
          case "PBES2-HS256+A128KW":
          case "PBES2-HS384+A192KW":
          case "PBES2-HS512+A256KW": {
            s2 = n10 || rx(t10);
            let { p2c: l2, p2s: c2 } = i10;
            ({ encryptedKey: a10, ...o10 } = await rg(e10, r10, s2, l2, c2));
            break;
          }
          case "A128KW":
          case "A192KW":
          case "A256KW":
            s2 = n10 || rx(t10), a10 = await rs(e10, r10, s2);
            break;
          case "A128GCMKW":
          case "A192GCMKW":
          case "A256GCMKW": {
            s2 = n10 || rx(t10);
            let { iv: l2 } = i10;
            ({ encryptedKey: a10, ...o10 } = await rR(e10, r10, s2, l2));
            break;
          }
          default:
            throw new tU('Invalid or unsupported "alg" (JWE Algorithm) header value');
        }
        return { cek: s2, encryptedKey: a10, parameters: o10 };
      }
      function r$(...e10) {
        let t10;
        let r10 = e10.filter(Boolean);
        if (0 === r10.length || 1 === r10.length) return true;
        for (let e11 of r10) {
          let r11 = Object.keys(e11);
          if (!t10 || 0 === t10.size) {
            t10 = new Set(r11);
            continue;
          }
          for (let e12 of r11) {
            if (t10.has(e12)) return false;
            t10.add(e12);
          }
        }
        return true;
      }
      function rU(e10, t10, r10, n10, i10) {
        let a10;
        if (void 0 !== i10.crit && n10?.crit === void 0) throw new e10('"crit" (Critical) Header Parameter MUST be integrity protected');
        if (!n10 || void 0 === n10.crit) return /* @__PURE__ */ new Set();
        if (!Array.isArray(n10.crit) || 0 === n10.crit.length || n10.crit.some((e11) => "string" != typeof e11 || 0 === e11.length)) throw new e10('"crit" (Critical) Header Parameter MUST be an array of non-empty strings when present');
        for (let o10 of (a10 = void 0 !== r10 ? new Map([...Object.entries(r10), ...t10.entries()]) : t10, n10.crit)) {
          if (!a10.has(o10)) throw new tU(`Extension Header Parameter "${o10}" is not recognized`);
          if (void 0 === i10[o10]) throw new e10(`Extension Header Parameter "${o10}" is missing`);
          if (a10.get(o10) && void 0 === n10[o10]) throw new e10(`Extension Header Parameter "${o10}" MUST be integrity protected`);
        }
        return new Set(n10.crit);
      }
      let rD = (e10) => e10?.[Symbol.toStringTag], rM = (e10, t10, r10) => {
        if (void 0 !== t10.use) {
          let e11;
          switch (r10) {
            case "sign":
            case "verify":
              e11 = "sig";
              break;
            case "encrypt":
            case "decrypt":
              e11 = "enc";
          }
          if (t10.use !== e11) throw TypeError(`Invalid key for this operation, its "use" must be "${e11}" when present`);
        }
        if (void 0 !== t10.alg && t10.alg !== e10) throw TypeError(`Invalid key for this operation, its "alg" must be "${e10}" when present`);
        if (Array.isArray(t10.key_ops)) {
          let n10;
          switch (true) {
            case ("sign" === r10 || "verify" === r10):
            case "dir" === e10:
            case e10.includes("CBC-HS"):
              n10 = r10;
              break;
            case e10.startsWith("PBES2"):
              n10 = "deriveBits";
              break;
            case /^A\d{3}(?:GCM)?(?:KW)?$/.test(e10):
              n10 = !e10.includes("GCM") && e10.endsWith("KW") ? "encrypt" === r10 ? "wrapKey" : "unwrapKey" : r10;
              break;
            case ("encrypt" === r10 && e10.startsWith("RSA")):
              n10 = "wrapKey";
              break;
            case "decrypt" === r10:
              n10 = e10.startsWith("RSA") ? "unwrapKey" : "deriveBits";
          }
          if (n10 && t10.key_ops?.includes?.(n10) === false) throw TypeError(`Invalid key for this operation, its "key_ops" must include "${n10}" when present`);
        }
        return true;
      }, rj = (e10, t10, r10) => {
        if (!(t10 instanceof Uint8Array)) {
          if (tJ(t10)) {
            if (tQ(t10) && rM(e10, t10, r10)) return;
            throw TypeError('JSON Web Key for symmetric algorithms must have JWK "kty" (Key Type) equal to "oct" and the JWK "k" (Key Value) present');
          }
          if (!tW(t10)) throw TypeError(tZ(e10, t10, "CryptoKey", "KeyObject", "JSON Web Key", "Uint8Array"));
          if ("secret" !== t10.type) throw TypeError(`${rD(t10)} instances for symmetric algorithms must be of type "secret"`);
        }
      }, rL = (e10, t10, r10) => {
        if (tJ(t10)) switch (r10) {
          case "decrypt":
          case "sign":
            if (tG(t10) && rM(e10, t10, r10)) return;
            throw TypeError("JSON Web Key for this operation must be a private JWK");
          case "encrypt":
          case "verify":
            if (tz(t10) && rM(e10, t10, r10)) return;
            throw TypeError("JSON Web Key for this operation must be a public JWK");
        }
        if (!tW(t10)) throw TypeError(tZ(e10, t10, "CryptoKey", "KeyObject", "JSON Web Key"));
        if ("secret" === t10.type) throw TypeError(`${rD(t10)} instances for asymmetric algorithms must not be of type "secret"`);
        if ("public" === t10.type) switch (r10) {
          case "sign":
            throw TypeError(`${rD(t10)} instances for asymmetric algorithm signing must be of type "private"`);
          case "decrypt":
            throw TypeError(`${rD(t10)} instances for asymmetric algorithm decryption must be of type "private"`);
        }
        if ("private" === t10.type) switch (r10) {
          case "verify":
            throw TypeError(`${rD(t10)} instances for asymmetric algorithm verifying must be of type "public"`);
          case "encrypt":
            throw TypeError(`${rD(t10)} instances for asymmetric algorithm encryption must be of type "public"`);
        }
      };
      function rq(e10, t10, r10) {
        switch (e10.substring(0, 2)) {
          case "A1":
          case "A2":
          case "di":
          case "HS":
          case "PB":
            rj(e10, t10, r10);
            break;
          default:
            rL(e10, t10, r10);
        }
      }
      class rH {
        #e;
        #t;
        #r;
        #n;
        #i;
        #a;
        #o;
        #s;
        constructor(e10) {
          if (!(e10 instanceof Uint8Array)) throw TypeError("plaintext must be an instance of Uint8Array");
          this.#e = e10;
        }
        setKeyManagementParameters(e10) {
          if (this.#s) throw TypeError("setKeyManagementParameters can only be called once");
          return this.#s = e10, this;
        }
        setProtectedHeader(e10) {
          if (this.#t) throw TypeError("setProtectedHeader can only be called once");
          return this.#t = e10, this;
        }
        setSharedUnprotectedHeader(e10) {
          if (this.#r) throw TypeError("setSharedUnprotectedHeader can only be called once");
          return this.#r = e10, this;
        }
        setUnprotectedHeader(e10) {
          if (this.#n) throw TypeError("setUnprotectedHeader can only be called once");
          return this.#n = e10, this;
        }
        setAdditionalAuthenticatedData(e10) {
          return this.#i = e10, this;
        }
        setContentEncryptionKey(e10) {
          if (this.#a) throw TypeError("setContentEncryptionKey can only be called once");
          return this.#a = e10, this;
        }
        setInitializationVector(e10) {
          if (this.#o) throw TypeError("setInitializationVector can only be called once");
          return this.#o = e10, this;
        }
        async encrypt(e10, t10) {
          let r10, n10, i10, a10, o10, s2;
          if (!this.#t && !this.#n && !this.#r) throw new tM("either setProtectedHeader, setUnprotectedHeader, or sharedUnprotectedHeader must be called before #encrypt()");
          if (!r$(this.#t, this.#n, this.#r)) throw new tM("JWE Protected, JWE Shared Unprotected and JWE Per-Recipient Header Parameter names must be disjoint");
          let l2 = { ...this.#t, ...this.#n, ...this.#r };
          if (rU(tM, /* @__PURE__ */ new Map(), t10?.crit, this.#t, l2), void 0 !== l2.zip) throw new tU('JWE "zip" (Compression Algorithm) Header Parameter is not supported.');
          let { alg: c2, enc: u2 } = l2;
          if ("string" != typeof c2 || !c2) throw new tM('JWE "alg" (Algorithm) Header Parameter missing or invalid');
          if ("string" != typeof u2 || !u2) throw new tM('JWE "enc" (Encryption Algorithm) Header Parameter missing or invalid');
          if (this.#a && ("dir" === c2 || "ECDH-ES" === c2)) throw TypeError(`setContentEncryptionKey cannot be called with JWE "alg" (Algorithm) Header ${c2}`);
          rq("dir" === c2 ? u2 : c2, e10, "encrypt");
          {
            let i11;
            let a11 = await rA(e10, c2);
            ({ cek: n10, encryptedKey: r10, parameters: i11 } = await rN(c2, u2, a11, this.#a, this.#s)), i11 && (t10 && t3 in t10 ? this.#n ? this.#n = { ...this.#n, ...i11 } : this.setUnprotectedHeader(i11) : this.#t ? this.#t = { ...this.#t, ...i11 } : this.setProtectedHeader(i11));
          }
          if (this.#t ? o10 = tT(a10 = tO(JSON.stringify(this.#t))) : (a10 = "", o10 = new Uint8Array()), this.#i) {
            let e11 = tT(s2 = tO(this.#i));
            i10 = tA(o10, tT("."), e11);
          } else i10 = o10;
          let { ciphertext: d2, tag: p2, iv: h2 } = await ri(u2, this.#e, n10, this.#o, i10), f2 = { ciphertext: tO(d2) };
          return h2 && (f2.iv = tO(h2)), p2 && (f2.tag = tO(p2)), r10 && (f2.encrypted_key = tO(r10)), s2 && (f2.aad = s2), this.#t && (f2.protected = a10), this.#r && (f2.unprotected = this.#r), this.#n && (f2.header = this.#n), f2;
        }
      }
      class rV {
        #l;
        constructor(e10) {
          this.#l = new rH(e10);
        }
        setContentEncryptionKey(e10) {
          return this.#l.setContentEncryptionKey(e10), this;
        }
        setInitializationVector(e10) {
          return this.#l.setInitializationVector(e10), this;
        }
        setProtectedHeader(e10) {
          return this.#l.setProtectedHeader(e10), this;
        }
        setKeyManagementParameters(e10) {
          return this.#l.setKeyManagementParameters(e10), this;
        }
        async encrypt(e10, t10) {
          let r10 = await this.#l.encrypt(e10, t10);
          return [r10.protected, r10.encrypted_key, r10.iv, r10.ciphertext, r10.tag].join(".");
        }
      }
      let rF = (e10) => Math.floor(e10.getTime() / 1e3), rW = /^(\+|\-)? ?(\d+|\d+\.\d+) ?(seconds?|secs?|s|minutes?|mins?|m|hours?|hrs?|h|days?|d|weeks?|w|years?|yrs?|y)(?: (ago|from now))?$/i;
      function rB(e10) {
        let t10;
        let r10 = rW.exec(e10);
        if (!r10 || r10[4] && r10[1]) throw TypeError("Invalid time period format");
        let n10 = parseFloat(r10[2]);
        switch (r10[3].toLowerCase()) {
          case "sec":
          case "secs":
          case "second":
          case "seconds":
          case "s":
            t10 = Math.round(n10);
            break;
          case "minute":
          case "minutes":
          case "min":
          case "mins":
          case "m":
            t10 = Math.round(60 * n10);
            break;
          case "hour":
          case "hours":
          case "hr":
          case "hrs":
          case "h":
            t10 = Math.round(3600 * n10);
            break;
          case "day":
          case "days":
          case "d":
            t10 = Math.round(86400 * n10);
            break;
          case "week":
          case "weeks":
          case "w":
            t10 = Math.round(604800 * n10);
            break;
          default:
            t10 = Math.round(31557600 * n10);
        }
        return "-" === r10[1] || "ago" === r10[4] ? -t10 : t10;
      }
      function rK(e10, t10) {
        if (!Number.isFinite(t10)) throw TypeError(`Invalid ${e10} input`);
        return t10;
      }
      let rJ = (e10) => e10.includes("/") ? e10.toLowerCase() : `application/${e10.toLowerCase()}`, rG = (e10, t10) => "string" == typeof e10 ? t10.includes(e10) : !!Array.isArray(e10) && t10.some(Set.prototype.has.bind(new Set(e10)));
      class rz {
        #c;
        constructor(e10) {
          if (!tK(e10)) throw TypeError("JWT Claims Set MUST be an object");
          this.#c = structuredClone(e10);
        }
        data() {
          return tS.encode(JSON.stringify(this.#c));
        }
        get iss() {
          return this.#c.iss;
        }
        set iss(e10) {
          this.#c.iss = e10;
        }
        get sub() {
          return this.#c.sub;
        }
        set sub(e10) {
          this.#c.sub = e10;
        }
        get aud() {
          return this.#c.aud;
        }
        set aud(e10) {
          this.#c.aud = e10;
        }
        set jti(e10) {
          this.#c.jti = e10;
        }
        set nbf(e10) {
          "number" == typeof e10 ? this.#c.nbf = rK("setNotBefore", e10) : e10 instanceof Date ? this.#c.nbf = rK("setNotBefore", rF(e10)) : this.#c.nbf = rF(/* @__PURE__ */ new Date()) + rB(e10);
        }
        set exp(e10) {
          "number" == typeof e10 ? this.#c.exp = rK("setExpirationTime", e10) : e10 instanceof Date ? this.#c.exp = rK("setExpirationTime", rF(e10)) : this.#c.exp = rF(/* @__PURE__ */ new Date()) + rB(e10);
        }
        set iat(e10) {
          void 0 === e10 ? this.#c.iat = rF(/* @__PURE__ */ new Date()) : e10 instanceof Date ? this.#c.iat = rK("setIssuedAt", rF(e10)) : "string" == typeof e10 ? this.#c.iat = rK("setIssuedAt", rF(/* @__PURE__ */ new Date()) + rB(e10)) : this.#c.iat = rK("setIssuedAt", e10);
        }
      }
      class rQ {
        #a;
        #o;
        #s;
        #t;
        #u;
        #d;
        #p;
        #h;
        constructor(e10 = {}) {
          this.#h = new rz(e10);
        }
        setIssuer(e10) {
          return this.#h.iss = e10, this;
        }
        setSubject(e10) {
          return this.#h.sub = e10, this;
        }
        setAudience(e10) {
          return this.#h.aud = e10, this;
        }
        setJti(e10) {
          return this.#h.jti = e10, this;
        }
        setNotBefore(e10) {
          return this.#h.nbf = e10, this;
        }
        setExpirationTime(e10) {
          return this.#h.exp = e10, this;
        }
        setIssuedAt(e10) {
          return this.#h.iat = e10, this;
        }
        setProtectedHeader(e10) {
          if (this.#t) throw TypeError("setProtectedHeader can only be called once");
          return this.#t = e10, this;
        }
        setKeyManagementParameters(e10) {
          if (this.#s) throw TypeError("setKeyManagementParameters can only be called once");
          return this.#s = e10, this;
        }
        setContentEncryptionKey(e10) {
          if (this.#a) throw TypeError("setContentEncryptionKey can only be called once");
          return this.#a = e10, this;
        }
        setInitializationVector(e10) {
          if (this.#o) throw TypeError("setInitializationVector can only be called once");
          return this.#o = e10, this;
        }
        replicateIssuerAsHeader() {
          return this.#u = true, this;
        }
        replicateSubjectAsHeader() {
          return this.#d = true, this;
        }
        replicateAudienceAsHeader() {
          return this.#p = true, this;
        }
        async encrypt(e10, t10) {
          let r10 = new rV(this.#h.data());
          return this.#t && (this.#u || this.#d || this.#p) && (this.#t = { ...this.#t, iss: this.#u ? this.#h.iss : void 0, sub: this.#d ? this.#h.sub : void 0, aud: this.#p ? this.#h.aud : void 0 }), r10.setProtectedHeader(this.#t), this.#o && r10.setInitializationVector(this.#o), this.#a && r10.setContentEncryptionKey(this.#a), this.#s && r10.setKeyManagementParameters(this.#s), r10.encrypt(e10, t10);
        }
      }
      async function rX(e10, t10, r10) {
        let n10;
        if (!tK(e10)) throw TypeError("JWK must be an object");
        switch (t10 ??= e10.alg, n10 ??= r10?.extractable ?? e10.ext, e10.kty) {
          case "oct":
            if ("string" != typeof e10.k || !e10.k) throw TypeError('missing "k" (Key Value) Parameter value');
            return tC(e10.k);
          case "RSA":
            if ("oth" in e10 && void 0 !== e10.oth) throw new tU('RSA JWK "oth" (Other Primes Info) Parameter value is not supported');
            return rv({ ...e10, alg: t10, ext: n10 });
          case "AKP":
            if ("string" != typeof e10.alg || !e10.alg) throw TypeError('missing "alg" (Algorithm) Parameter value');
            if (void 0 !== t10 && t10 !== e10.alg) throw TypeError("JWK alg and alg option value mismatch");
            return rv({ ...e10, ext: n10 });
          case "EC":
          case "OKP":
            return rv({ ...e10, alg: t10, ext: n10 });
          default:
            throw new tU('Unsupported "kty" (Key Type) Parameter value');
        }
      }
      async function rY(e10, t10, r10, n10, i10) {
        switch (e10) {
          case "dir":
            if (void 0 !== r10) throw new tM("Encountered unexpected JWE Encrypted Key");
            return t10;
          case "ECDH-ES":
            if (void 0 !== r10) throw new tM("Encountered unexpected JWE Encrypted Key");
          case "ECDH-ES+A128KW":
          case "ECDH-ES+A192KW":
          case "ECDH-ES+A256KW": {
            let i11, a10;
            if (!tK(n10.epk)) throw new tM('JOSE Header "epk" (Ephemeral Public Key) missing or invalid');
            if (tH(t10), !rp(t10)) throw new tU("ECDH with the provided key is not allowed or not supported by your javascript runtime");
            let o10 = await rX(n10.epk, e10);
            if (tH(o10), void 0 !== n10.apu) {
              if ("string" != typeof n10.apu) throw new tM('JOSE Header "apu" (Agreement PartyUInfo) invalid');
              try {
                i11 = tC(n10.apu);
              } catch {
                throw new tM("Failed to base64url decode the apu");
              }
            }
            if (void 0 !== n10.apv) {
              if ("string" != typeof n10.apv) throw new tM('JOSE Header "apv" (Agreement PartyVInfo) invalid');
              try {
                a10 = tC(n10.apv);
              } catch {
                throw new tM("Failed to base64url decode the apv");
              }
            }
            let s2 = await rd(o10, t10, "ECDH-ES" === e10 ? n10.enc : e10, "ECDH-ES" === e10 ? rk(n10.enc) : parseInt(e10.slice(-5, -2), 10), i11, a10);
            if ("ECDH-ES" === e10) return s2;
            if (void 0 === r10) throw new tM("JWE Encrypted Key missing");
            return rl(e10.slice(-6), s2, r10);
          }
          case "RSA-OAEP":
          case "RSA-OAEP-256":
          case "RSA-OAEP-384":
          case "RSA-OAEP-512":
            if (void 0 === r10) throw new tM("JWE Encrypted Key missing");
            return tH(t10), r_(e10, t10, r10);
          case "PBES2-HS256+A128KW":
          case "PBES2-HS384+A192KW":
          case "PBES2-HS512+A256KW": {
            let a10;
            if (void 0 === r10) throw new tM("JWE Encrypted Key missing");
            if ("number" != typeof n10.p2c) throw new tM('JOSE Header "p2c" (PBES2 Count) missing or invalid');
            let o10 = i10?.maxPBES2Count || 1e4;
            if (n10.p2c > o10) throw new tM('JOSE Header "p2c" (PBES2 Count) out is of acceptable bounds');
            if ("string" != typeof n10.p2s) throw new tM('JOSE Header "p2s" (PBES2 Salt) missing or invalid');
            try {
              a10 = tC(n10.p2s);
            } catch {
              throw new tM("Failed to base64url decode the p2s");
            }
            return rm(e10, t10, r10, n10.p2c, a10);
          }
          case "A128KW":
          case "A192KW":
          case "A256KW":
            if (void 0 === r10) throw new tM("JWE Encrypted Key missing");
            return rl(e10, t10, r10);
          case "A128GCMKW":
          case "A192GCMKW":
          case "A256GCMKW": {
            let i11, a10;
            if (void 0 === r10) throw new tM("JWE Encrypted Key missing");
            if ("string" != typeof n10.iv) throw new tM('JOSE Header "iv" (Initialization Vector) missing or invalid');
            if ("string" != typeof n10.tag) throw new tM('JOSE Header "tag" (Authentication Tag) missing or invalid');
            try {
              i11 = tC(n10.iv);
            } catch {
              throw new tM("Failed to base64url decode the iv");
            }
            try {
              a10 = tC(n10.tag);
            } catch {
              throw new tM("Failed to base64url decode the tag");
            }
            return rI(e10, t10, r10, i11, a10);
          }
          default:
            throw new tU('Invalid or unsupported "alg" (JWE Algorithm) header value');
        }
      }
      function rZ(e10, t10) {
        if (void 0 !== t10 && (!Array.isArray(t10) || t10.some((e11) => "string" != typeof e11))) throw TypeError(`"${e10}" option must be an array of strings`);
        if (t10) return new Set(t10);
      }
      async function r0(e10, t10, r10) {
        let n10, i10, a10, o10, s2, l2, c2;
        if (!tK(e10)) throw new tM("Flattened JWE must be an object");
        if (void 0 === e10.protected && void 0 === e10.header && void 0 === e10.unprotected) throw new tM("JOSE Header missing");
        if (void 0 !== e10.iv && "string" != typeof e10.iv) throw new tM("JWE Initialization Vector incorrect type");
        if ("string" != typeof e10.ciphertext) throw new tM("JWE Ciphertext missing or incorrect type");
        if (void 0 !== e10.tag && "string" != typeof e10.tag) throw new tM("JWE Authentication Tag incorrect type");
        if (void 0 !== e10.protected && "string" != typeof e10.protected) throw new tM("JWE Protected Header incorrect type");
        if (void 0 !== e10.encrypted_key && "string" != typeof e10.encrypted_key) throw new tM("JWE Encrypted Key incorrect type");
        if (void 0 !== e10.aad && "string" != typeof e10.aad) throw new tM("JWE AAD incorrect type");
        if (void 0 !== e10.header && !tK(e10.header)) throw new tM("JWE Shared Unprotected Header incorrect type");
        if (void 0 !== e10.unprotected && !tK(e10.unprotected)) throw new tM("JWE Per-Recipient Unprotected Header incorrect type");
        if (e10.protected) try {
          let t11 = tC(e10.protected);
          n10 = JSON.parse(tE.decode(t11));
        } catch {
          throw new tM("JWE Protected Header is invalid");
        }
        if (!r$(n10, e10.header, e10.unprotected)) throw new tM("JWE Protected, JWE Unprotected Header, and JWE Per-Recipient Unprotected Header Parameter names must be disjoint");
        let u2 = { ...n10, ...e10.header, ...e10.unprotected };
        if (rU(tM, /* @__PURE__ */ new Map(), r10?.crit, n10, u2), void 0 !== u2.zip) throw new tU('JWE "zip" (Compression Algorithm) Header Parameter is not supported.');
        let { alg: d2, enc: p2 } = u2;
        if ("string" != typeof d2 || !d2) throw new tM("missing JWE Algorithm (alg) in JWE Header");
        if ("string" != typeof p2 || !p2) throw new tM("missing JWE Encryption Algorithm (enc) in JWE Header");
        let h2 = r10 && rZ("keyManagementAlgorithms", r10.keyManagementAlgorithms), f2 = r10 && rZ("contentEncryptionAlgorithms", r10.contentEncryptionAlgorithms);
        if (h2 && !h2.has(d2) || !h2 && d2.startsWith("PBES2")) throw new t$('"alg" (Algorithm) Header Parameter value not allowed');
        if (f2 && !f2.has(p2)) throw new t$('"enc" (Encryption Algorithm) Header Parameter value not allowed');
        if (void 0 !== e10.encrypted_key) try {
          i10 = tC(e10.encrypted_key);
        } catch {
          throw new tM("Failed to base64url decode the encrypted_key");
        }
        let g2 = false;
        "function" == typeof t10 && (t10 = await t10(n10, e10), g2 = true), rq("dir" === d2 ? p2 : d2, t10, "decrypt");
        let m2 = await rA(t10, d2);
        try {
          a10 = await rY(d2, m2, i10, u2, r10);
        } catch (e11) {
          if (e11 instanceof TypeError || e11 instanceof tM || e11 instanceof tU) throw e11;
          a10 = rx(p2);
        }
        if (void 0 !== e10.iv) try {
          o10 = tC(e10.iv);
        } catch {
          throw new tM("Failed to base64url decode the iv");
        }
        if (void 0 !== e10.tag) try {
          s2 = tC(e10.tag);
        } catch {
          throw new tM("Failed to base64url decode the tag");
        }
        let y2 = void 0 !== e10.protected ? tT(e10.protected) : new Uint8Array();
        l2 = void 0 !== e10.aad ? tA(y2, tT("."), tT(e10.aad)) : y2;
        try {
          c2 = tC(e10.ciphertext);
        } catch {
          throw new tM("Failed to base64url decode the ciphertext");
        }
        let w2 = { plaintext: await rO(p2, a10, c2, o10, s2, l2) };
        if (void 0 !== e10.protected && (w2.protectedHeader = n10), void 0 !== e10.aad) try {
          w2.additionalAuthenticatedData = tC(e10.aad);
        } catch {
          throw new tM("Failed to base64url decode the aad");
        }
        return (void 0 !== e10.unprotected && (w2.sharedUnprotectedHeader = e10.unprotected), void 0 !== e10.header && (w2.unprotectedHeader = e10.header), g2) ? { ...w2, key: m2 } : w2;
      }
      async function r1(e10, t10, r10) {
        if (e10 instanceof Uint8Array && (e10 = tE.decode(e10)), "string" != typeof e10) throw new tM("Compact JWE must be a string or Uint8Array");
        let { 0: n10, 1: i10, 2: a10, 3: o10, 4: s2, length: l2 } = e10.split(".");
        if (5 !== l2) throw new tM("Invalid Compact JWE");
        let c2 = await r0({ ciphertext: o10, iv: a10 || void 0, protected: n10, tag: s2 || void 0, encrypted_key: i10 || void 0 }, t10, r10), u2 = { plaintext: c2.plaintext, protectedHeader: c2.protectedHeader };
        return "function" == typeof t10 ? { ...u2, key: c2.key } : u2;
      }
      async function r2(e10, t10, r10) {
        let n10 = await r1(e10, t10, r10), i10 = function(e11, t11, r11 = {}) {
          let n11, i11;
          try {
            n11 = JSON.parse(tE.decode(t11));
          } catch {
          }
          if (!tK(n11)) throw new tj("JWT Claims Set must be a top-level JSON object");
          let { typ: a11 } = r11;
          if (a11 && ("string" != typeof e11.typ || rJ(e11.typ) !== rJ(a11))) throw new tI('unexpected "typ" JWT header value', n11, "typ", "check_failed");
          let { requiredClaims: o11 = [], issuer: s2, subject: l2, audience: c2, maxTokenAge: u2 } = r11, d2 = [...o11];
          for (let e12 of (void 0 !== u2 && d2.push("iat"), void 0 !== c2 && d2.push("aud"), void 0 !== l2 && d2.push("sub"), void 0 !== s2 && d2.push("iss"), new Set(d2.reverse()))) if (!(e12 in n11)) throw new tI(`missing required "${e12}" claim`, n11, e12, "missing");
          if (s2 && !(Array.isArray(s2) ? s2 : [s2]).includes(n11.iss)) throw new tI('unexpected "iss" claim value', n11, "iss", "check_failed");
          if (l2 && n11.sub !== l2) throw new tI('unexpected "sub" claim value', n11, "sub", "check_failed");
          if (c2 && !rG(n11.aud, "string" == typeof c2 ? [c2] : c2)) throw new tI('unexpected "aud" claim value', n11, "aud", "check_failed");
          switch (typeof r11.clockTolerance) {
            case "string":
              i11 = rB(r11.clockTolerance);
              break;
            case "number":
              i11 = r11.clockTolerance;
              break;
            case "undefined":
              i11 = 0;
              break;
            default:
              throw TypeError("Invalid clockTolerance option type");
          }
          let { currentDate: p2 } = r11, h2 = rF(p2 || /* @__PURE__ */ new Date());
          if ((void 0 !== n11.iat || u2) && "number" != typeof n11.iat) throw new tI('"iat" claim must be a number', n11, "iat", "invalid");
          if (void 0 !== n11.nbf) {
            if ("number" != typeof n11.nbf) throw new tI('"nbf" claim must be a number', n11, "nbf", "invalid");
            if (n11.nbf > h2 + i11) throw new tI('"nbf" claim timestamp check failed', n11, "nbf", "check_failed");
          }
          if (void 0 !== n11.exp) {
            if ("number" != typeof n11.exp) throw new tI('"exp" claim must be a number', n11, "exp", "invalid");
            if (n11.exp <= h2 - i11) throw new tN('"exp" claim timestamp check failed', n11, "exp", "check_failed");
          }
          if (u2) {
            let e12 = h2 - n11.iat;
            if (e12 - i11 > ("number" == typeof u2 ? u2 : rB(u2))) throw new tN('"iat" claim timestamp check failed (too far in the past)', n11, "iat", "check_failed");
            if (e12 < 0 - i11) throw new tI('"iat" claim timestamp check failed (it should be in the past)', n11, "iat", "check_failed");
          }
          return n11;
        }(n10.protectedHeader, n10.plaintext, r10), { protectedHeader: a10 } = n10;
        if (void 0 !== a10.iss && a10.iss !== i10.iss) throw new tI('replicated "iss" claim header parameter mismatch', i10, "iss", "mismatch");
        if (void 0 !== a10.sub && a10.sub !== i10.sub) throw new tI('replicated "sub" claim header parameter mismatch', i10, "sub", "mismatch");
        if (void 0 !== a10.aud && JSON.stringify(a10.aud) !== JSON.stringify(i10.aud)) throw new tI('replicated "aud" claim header parameter mismatch', i10, "aud", "mismatch");
        let o10 = { payload: i10, protectedHeader: a10 };
        return "function" == typeof t10 ? { ...o10, key: n10.key } : o10;
      }
      let r5 = /^[!#$%&'*+\-.^_`|~0-9A-Za-z]+$/, r3 = /^("?)[\u0021\u0023-\u002B\u002D-\u003A\u003C-\u005B\u005D-\u007E]*\1$/, r6 = /^([.]?[a-z0-9]([a-z0-9-]{0,61}[a-z0-9])?)([.][a-z0-9]([a-z0-9-]{0,61}[a-z0-9])?)*$/i, r4 = /^[\u0020-\u003A\u003D-\u007E]*$/, r8 = Object.prototype.toString, r9 = (() => {
        let e10 = function() {
        };
        return e10.prototype = /* @__PURE__ */ Object.create(null), e10;
      })();
      function r7(e10, t10) {
        let r10 = new r9(), n10 = e10.length;
        if (n10 < 2) return r10;
        let i10 = t10?.decode || nn, a10 = 0;
        do {
          let t11 = e10.indexOf("=", a10);
          if (-1 === t11) break;
          let o10 = e10.indexOf(";", a10), s2 = -1 === o10 ? n10 : o10;
          if (t11 > s2) {
            a10 = e10.lastIndexOf(";", t11 - 1) + 1;
            continue;
          }
          let l2 = ne(e10, a10, t11), c2 = nt(e10, t11, l2), u2 = e10.slice(l2, c2);
          if (void 0 === r10[u2]) {
            let n11 = ne(e10, t11 + 1, s2), a11 = nt(e10, s2, n11), o11 = i10(e10.slice(n11, a11));
            r10[u2] = o11;
          }
          a10 = s2 + 1;
        } while (a10 < n10);
        return r10;
      }
      function ne(e10, t10, r10) {
        do {
          let r11 = e10.charCodeAt(t10);
          if (32 !== r11 && 9 !== r11) return t10;
        } while (++t10 < r10);
        return r10;
      }
      function nt(e10, t10, r10) {
        for (; t10 > r10; ) {
          let r11 = e10.charCodeAt(--t10);
          if (32 !== r11 && 9 !== r11) return t10 + 1;
        }
        return r10;
      }
      function nr(e10, t10, r10) {
        let n10 = r10?.encode || encodeURIComponent;
        if (!r5.test(e10)) throw TypeError(`argument name is invalid: ${e10}`);
        let i10 = n10(t10);
        if (!r3.test(i10)) throw TypeError(`argument val is invalid: ${t10}`);
        let a10 = e10 + "=" + i10;
        if (!r10) return a10;
        if (void 0 !== r10.maxAge) {
          if (!Number.isInteger(r10.maxAge)) throw TypeError(`option maxAge is invalid: ${r10.maxAge}`);
          a10 += "; Max-Age=" + r10.maxAge;
        }
        if (r10.domain) {
          if (!r6.test(r10.domain)) throw TypeError(`option domain is invalid: ${r10.domain}`);
          a10 += "; Domain=" + r10.domain;
        }
        if (r10.path) {
          if (!r4.test(r10.path)) throw TypeError(`option path is invalid: ${r10.path}`);
          a10 += "; Path=" + r10.path;
        }
        if (r10.expires) {
          var o10;
          if (o10 = r10.expires, "[object Date]" !== r8.call(o10) || !Number.isFinite(r10.expires.valueOf())) throw TypeError(`option expires is invalid: ${r10.expires}`);
          a10 += "; Expires=" + r10.expires.toUTCString();
        }
        if (r10.httpOnly && (a10 += "; HttpOnly"), r10.secure && (a10 += "; Secure"), r10.partitioned && (a10 += "; Partitioned"), r10.priority) switch ("string" == typeof r10.priority ? r10.priority.toLowerCase() : void 0) {
          case "low":
            a10 += "; Priority=Low";
            break;
          case "medium":
            a10 += "; Priority=Medium";
            break;
          case "high":
            a10 += "; Priority=High";
            break;
          default:
            throw TypeError(`option priority is invalid: ${r10.priority}`);
        }
        if (r10.sameSite) switch ("string" == typeof r10.sameSite ? r10.sameSite.toLowerCase() : r10.sameSite) {
          case true:
          case "strict":
            a10 += "; SameSite=Strict";
            break;
          case "lax":
            a10 += "; SameSite=Lax";
            break;
          case "none":
            a10 += "; SameSite=None";
            break;
          default:
            throw TypeError(`option sameSite is invalid: ${r10.sameSite}`);
        }
        return a10;
      }
      function nn(e10) {
        if (-1 === e10.indexOf("%")) return e10;
        try {
          return decodeURIComponent(e10);
        } catch (t10) {
          return e10;
        }
      }
      let { parse: ni } = p, na = () => Date.now() / 1e3 | 0, no = "A256CBC-HS512";
      async function ns(e10) {
        let { token: t10 = {}, secret: r10, maxAge: n10 = 2592e3, salt: i10 } = e10, a10 = Array.isArray(r10) ? r10 : [r10], o10 = await nc(no, a10[0], i10), s2 = await t5({ kty: "oct", k: tO(o10) }, `sha${o10.byteLength << 3}`);
        return await new rQ(t10).setProtectedHeader({ alg: "dir", enc: no, kid: s2 }).setIssuedAt().setExpirationTime(na() + n10).setJti(crypto.randomUUID()).encrypt(o10);
      }
      async function nl(e10) {
        let { token: t10, secret: r10, salt: n10 } = e10, i10 = Array.isArray(r10) ? r10 : [r10];
        if (!t10) return null;
        let { payload: a10 } = await r2(t10, async ({ kid: e11, enc: t11 }) => {
          for (let r11 of i10) {
            let i11 = await nc(t11, r11, n10);
            if (void 0 === e11 || e11 === await t5({ kty: "oct", k: tO(i11) }, `sha${i11.byteLength << 3}`)) return i11;
          }
          throw Error("no matching decryption secret");
        }, { clockTolerance: 15, keyManagementAlgorithms: ["dir"], contentEncryptionAlgorithms: [no, "A256GCM"] });
        return a10;
      }
      async function nc(e10, t10, r10) {
        let n10;
        switch (e10) {
          case "A256CBC-HS512":
            n10 = 64;
            break;
          case "A256GCM":
            n10 = 32;
            break;
          default:
            throw Error("Unsupported JWT Content Encryption Algorithm");
        }
        return await t_("sha256", t10, r10, `Auth.js Generated Encryption Key (${r10})`, n10);
      }
      async function nu({ options: e10, paramValue: t10, cookieValue: r10 }) {
        let { url: n10, callbacks: i10 } = e10, a10 = n10.origin;
        return t10 ? a10 = await i10.redirect({ url: t10, baseUrl: n10.origin }) : r10 && (a10 = await i10.redirect({ url: r10, baseUrl: n10.origin })), { callbackUrl: a10, callbackUrlCookie: a10 !== r10 ? a10 : void 0 };
      }
      let nd = "\x1B[31m", np = "\x1B[0m", nh = { error(e10) {
        let t10 = e10 instanceof ej ? e10.type : e10.name;
        if (console.error(`${nd}[auth][error]${np} ${t10}: ${e10.message}`), e10.cause && "object" == typeof e10.cause && "err" in e10.cause && e10.cause.err instanceof Error) {
          let { err: t11, ...r10 } = e10.cause;
          console.error(`${nd}[auth][cause]${np}:`, t11.stack), r10 && console.error(`${nd}[auth][details]${np}:`, JSON.stringify(r10, null, 2));
        } else e10.stack && console.error(e10.stack.replace(/.*/, "").substring(1));
      }, warn(e10) {
        console.warn(`\x1B[33m[auth][warn][${e10}]${np}`, "Read more: https://warnings.authjs.dev");
      }, debug(e10, t10) {
        console.log(`\x1B[90m[auth][debug]:${np} ${e10}`, JSON.stringify(t10, null, 2));
      } };
      function nf(e10) {
        let t10 = { ...nh };
        return e10.debug || (t10.debug = () => {
        }), e10.logger?.error && (t10.error = e10.logger.error), e10.logger?.warn && (t10.warn = e10.logger.warn), e10.logger?.debug && (t10.debug = e10.logger.debug), e10.logger ?? (e10.logger = t10), t10;
      }
      let ng = ["providers", "session", "csrf", "signin", "signout", "callback", "verify-request", "error", "webauthn-options"], { parse: nm, serialize: ny } = p;
      async function nw(e10) {
        if (!("body" in e10) || !e10.body || "POST" !== e10.method) return;
        let t10 = e10.headers.get("content-type");
        return t10?.includes("application/json") ? await e10.json() : t10?.includes("application/x-www-form-urlencoded") ? Object.fromEntries(new URLSearchParams(await e10.text())) : void 0;
      }
      async function nb(e10, t10) {
        try {
          if ("GET" !== e10.method && "POST" !== e10.method) throw new e8("Only GET and POST requests are supported");
          t10.basePath ?? (t10.basePath = "/auth");
          let r10 = new URL(e10.url), { action: n10, providerId: i10 } = function(e11, t11) {
            let r11 = e11.match(RegExp(`^${t11}(.+)`));
            if (null === r11) throw new e8(`Cannot parse action at ${e11}`);
            let n11 = r11.at(-1).replace(/^\//, "").split("/").filter(Boolean);
            if (1 !== n11.length && 2 !== n11.length) throw new e8(`Cannot parse action at ${e11}`);
            let [i11, a10] = n11;
            if (!ng.includes(i11) || a10 && !["signin", "callback", "webauthn-options"].includes(i11)) throw new e8(`Cannot parse action at ${e11}`);
            return { action: i11, providerId: "undefined" == a10 ? void 0 : a10 };
          }(r10.pathname, t10.basePath);
          return { url: r10, action: n10, providerId: i10, method: e10.method, headers: Object.fromEntries(e10.headers), body: e10.body ? await nw(e10) : void 0, cookies: nm(e10.headers.get("cookie") ?? "") ?? {}, error: r10.searchParams.get("error") ?? void 0, query: Object.fromEntries(r10.searchParams) };
        } catch (n10) {
          let r10 = nf(t10);
          r10.error(n10), r10.debug("request", e10);
        }
      }
      function n_(e10) {
        let t10 = new Headers(e10.headers);
        e10.cookies?.forEach((e11) => {
          let { name: r11, value: n11, options: i10 } = e11, a10 = ny(r11, n11, i10);
          t10.has("Set-Cookie") ? t10.append("Set-Cookie", a10) : t10.set("Set-Cookie", a10);
        });
        let r10 = e10.body;
        "application/json" === t10.get("content-type") ? r10 = JSON.stringify(e10.body) : "application/x-www-form-urlencoded" === t10.get("content-type") && (r10 = new URLSearchParams(e10.body).toString());
        let n10 = new Response(r10, { headers: t10, status: e10.redirect ? 302 : e10.status ?? 200 });
        return e10.redirect && n10.headers.set("Location", e10.redirect), n10;
      }
      async function nv(e10) {
        let t10 = new TextEncoder().encode(e10);
        return Array.from(new Uint8Array(await crypto.subtle.digest("SHA-256", t10))).map((e11) => e11.toString(16).padStart(2, "0")).join("").toString();
      }
      function nS(e10) {
        let t10 = (e11) => ("0" + e11.toString(16)).slice(-2);
        return Array.from(crypto.getRandomValues(new Uint8Array(e10))).reduce((e11, r10) => e11 + t10(r10), "");
      }
      async function nE({ options: e10, cookieValue: t10, isPost: r10, bodyValue: n10 }) {
        if (t10) {
          let [i11, a11] = t10.split("|");
          if (a11 === await nv(`${i11}${e10.secret}`)) return { csrfTokenVerified: r10 && i11 === n10, csrfToken: i11 };
        }
        let i10 = nS(32), a10 = await nv(`${i10}${e10.secret}`);
        return { cookie: `${i10}|${a10}`, csrfToken: i10 };
      }
      function nA(e10, t10) {
        if (!t10) throw new tr(`CSRF token was missing during an action ${e10}`);
      }
      function nk(e10) {
        return null !== e10 && "object" == typeof e10;
      }
      function nx(e10, ...t10) {
        if (!t10.length) return e10;
        let r10 = t10.shift();
        if (nk(e10) && nk(r10)) for (let t11 in r10) nk(r10[t11]) ? (nk(e10[t11]) || (e10[t11] = Array.isArray(r10[t11]) ? [] : {}), nx(e10[t11], r10[t11])) : void 0 !== r10[t11] && (e10[t11] = r10[t11]);
        return nx(e10, ...t10);
      }
      let nP = Symbol("skip-csrf-check"), nT = Symbol("return-type-raw"), nC = Symbol("custom-fetch"), nO = Symbol("conform-internal"), nR = (e10) => nN({ id: e10.sub ?? e10.id ?? crypto.randomUUID(), name: e10.name ?? e10.nickname ?? e10.preferred_username, email: e10.email, image: e10.picture }), nI = (e10) => nN({ access_token: e10.access_token, id_token: e10.id_token, refresh_token: e10.refresh_token, expires_at: e10.expires_at, scope: e10.scope, token_type: e10.token_type, session_state: e10.session_state });
      function nN(e10) {
        let t10 = {};
        for (let [r10, n10] of Object.entries(e10)) void 0 !== n10 && (t10[r10] = n10);
        return t10;
      }
      function n$(e10, t10) {
        if (!e10 && t10) return;
        if ("string" == typeof e10) return { url: new URL(e10) };
        let r10 = new URL(e10?.url ?? "https://authjs.dev");
        if (e10?.params != null) for (let [t11, n10] of Object.entries(e10.params)) "claims" === t11 && (n10 = JSON.stringify(n10)), r10.searchParams.set(t11, String(n10));
        return { url: r10, request: e10?.request, conform: e10?.conform, ...e10?.clientPrivateKey ? { clientPrivateKey: e10?.clientPrivateKey } : null };
      }
      let nU = { signIn: () => true, redirect: ({ url: e10, baseUrl: t10 }) => e10.startsWith("/") ? `${t10}${e10}` : new URL(e10).origin === t10 ? e10 : t10, session: ({ session: e10 }) => ({ user: { name: e10.user?.name, email: e10.user?.email, image: e10.user?.image }, expires: e10.expires?.toISOString?.() ?? e10.expires }), jwt: ({ token: e10 }) => e10 };
      async function nD({ authOptions: e10, providerId: t10, action: r10, url: n10, cookies: i10, callbackUrl: a10, csrfToken: o10, csrfDisabled: s2, isPost: l2 }) {
        var c2;
        let u2 = nf(e10), { providers: d2, provider: p2 } = function(e11) {
          let { providerId: t11, config: r11 } = e11, n11 = new URL(r11.basePath ?? "/auth", e11.url.origin), i11 = r11.providers.map((e12) => {
            let t12 = "function" == typeof e12 ? e12() : e12, { options: i12, ...a12 } = t12, o11 = i12?.id ?? a12.id, s3 = nx(a12, i12, { signinUrl: `${n11}/signin/${o11}`, callbackUrl: `${n11}/callback/${o11}` });
            if ("oauth" === t12.type || "oidc" === t12.type) {
              s3.redirectProxyUrl ?? (s3.redirectProxyUrl = i12?.redirectProxyUrl ?? r11.redirectProxyUrl);
              let e13 = function(e14) {
                e14.issuer && (e14.wellKnown ?? (e14.wellKnown = `${e14.issuer}/.well-known/openid-configuration`));
                let t13 = n$(e14.authorization, e14.issuer);
                t13 && !t13.url?.searchParams.has("scope") && t13.url.searchParams.set("scope", "openid profile email");
                let r12 = n$(e14.token, e14.issuer), n12 = n$(e14.userinfo, e14.issuer), i13 = e14.checks ?? ["pkce"];
                return e14.redirectProxyUrl && (i13.includes("state") || i13.push("state"), e14.redirectProxyUrl = `${e14.redirectProxyUrl}/callback/${e14.id}`), { ...e14, authorization: t13, token: r12, checks: i13, userinfo: n12, profile: e14.profile ?? nR, account: e14.account ?? nI };
              }(s3);
              return e13.authorization?.url.searchParams.get("response_mode") === "form_post" && delete e13.redirectProxyUrl, e13[nC] ?? (e13[nC] = i12?.[nC]), e13;
            }
            return s3;
          }), a11 = i11.find(({ id: e12 }) => e12 === t11);
          if (t11 && !a11) {
            let e12 = i11.map((e13) => e13.id).join(", ");
            throw Error(`Provider with id "${t11}" not found. Available providers: [${e12}].`);
          }
          return { providers: i11, provider: a11 };
        }({ url: n10, providerId: t10, config: e10 }), h2 = false;
        if ((p2?.type === "oauth" || p2?.type === "oidc") && p2.redirectProxyUrl) try {
          h2 = new URL(p2.redirectProxyUrl).origin === n10.origin;
        } catch {
          throw TypeError(`redirectProxyUrl must be a valid URL. Received: ${p2.redirectProxyUrl}`);
        }
        let f2 = { debug: false, pages: {}, theme: { colorScheme: "auto", logo: "", brandColor: "", buttonText: "" }, ...e10, url: n10, action: r10, provider: p2, cookies: nx(eD(e10.useSecureCookies ?? "https:" === n10.protocol), e10.cookies), providers: d2, session: { strategy: e10.adapter ? "database" : "jwt", maxAge: 2592e3, updateAge: 86400, generateSessionToken: () => crypto.randomUUID(), ...e10.session }, jwt: { secret: e10.secret, maxAge: e10.session?.maxAge ?? 2592e3, encode: ns, decode: nl, ...e10.jwt }, events: Object.keys(c2 = e10.events ?? {}).reduce((e11, t11) => (e11[t11] = async (...e12) => {
          try {
            let r11 = c2[t11];
            return await r11(...e12);
          } catch (e13) {
            u2.error(new eW(e13));
          }
        }, e11), {}), adapter: function(e11, t11) {
          if (e11) return Object.keys(e11).reduce((r11, n11) => (r11[n11] = async (...r12) => {
            try {
              t11.debug(`adapter_${n11}`, { args: r12 });
              let i11 = e11[n11];
              return await i11(...r12);
            } catch (r13) {
              let e12 = new eq(r13);
              throw t11.error(e12), e12;
            }
          }, r11), {});
        }(e10.adapter, u2), callbacks: { ...nU, ...e10.callbacks }, logger: u2, callbackUrl: n10.origin, isOnRedirectProxy: h2, experimental: { ...e10.experimental } }, g2 = [];
        if (s2) f2.csrfTokenVerified = true;
        else {
          let { csrfToken: e11, cookie: t11, csrfTokenVerified: r11 } = await nE({ options: f2, cookieValue: i10?.[f2.cookies.csrfToken.name], isPost: l2, bodyValue: o10 });
          f2.csrfToken = e11, f2.csrfTokenVerified = r11, t11 && g2.push({ name: f2.cookies.csrfToken.name, value: t11, options: f2.cookies.csrfToken.options });
        }
        let { callbackUrl: m2, callbackUrlCookie: y2 } = await nu({ options: f2, cookieValue: i10?.[f2.cookies.callbackUrl.name], paramValue: a10 });
        return f2.callbackUrl = m2, y2 && g2.push({ name: f2.cookies.callbackUrl.name, value: y2, options: f2.cookies.callbackUrl.options }), { options: f2, cookies: g2 };
      }
      var nM, nj, nL, nq, nH, nV, nF, nW, nB, nK, nJ, nG, nz, nQ, nX, nY, nZ, n0, n1, n2, n5, n3, n6, n4, n8, n9, n7, ie, it = {}, ir = [], ii = /acit|ex(?:s|g|n|p|$)|rph|grid|ows|mnc|ntw|ine[ch]|zoo|^ord|itera/i, ia = Array.isArray;
      function io(e10, t10) {
        for (var r10 in t10) e10[r10] = t10[r10];
        return e10;
      }
      function is(e10) {
        e10 && e10.parentNode && e10.parentNode.removeChild(e10);
      }
      function il(e10, t10, r10) {
        var n10, i10, a10, o10 = {};
        for (a10 in t10) "key" == a10 ? n10 = t10[a10] : "ref" == a10 ? i10 = t10[a10] : o10[a10] = t10[a10];
        if (arguments.length > 2 && (o10.children = arguments.length > 3 ? n1.call(arguments, 2) : r10), "function" == typeof e10 && null != e10.defaultProps) for (a10 in e10.defaultProps) void 0 === o10[a10] && (o10[a10] = e10.defaultProps[a10]);
        return ic(e10, o10, n10, i10, null);
      }
      function ic(e10, t10, r10, n10, i10) {
        var a10 = { type: e10, props: t10, key: r10, ref: n10, __k: null, __: null, __b: 0, __e: null, __d: void 0, __c: null, constructor: void 0, __v: null == i10 ? ++n5 : i10, __i: -1, __u: 0 };
        return null == i10 && null != n2.vnode && n2.vnode(a10), a10;
      }
      function iu(e10) {
        return e10.children;
      }
      function id(e10, t10) {
        this.props = e10, this.context = t10;
      }
      function ip(e10, t10) {
        if (null == t10) return e10.__ ? ip(e10.__, e10.__i + 1) : null;
        for (var r10; t10 < e10.__k.length; t10++) if (null != (r10 = e10.__k[t10]) && null != r10.__e) return r10.__e;
        return "function" == typeof e10.type ? ip(e10) : null;
      }
      function ih(e10) {
        (!e10.__d && (e10.__d = true) && n3.push(e10) && !ig.__r++ || n6 !== n2.debounceRendering) && ((n6 = n2.debounceRendering) || n4)(ig);
      }
      function ig() {
        var e10, t10, r10, n10, i10, a10, o10, s2;
        for (n3.sort(n8); e10 = n3.shift(); ) e10.__d && (t10 = n3.length, n10 = void 0, a10 = (i10 = (r10 = e10).__v).__e, o10 = [], s2 = [], r10.__P && ((n10 = io({}, i10)).__v = i10.__v + 1, n2.vnode && n2.vnode(n10), i_(r10.__P, n10, i10, r10.__n, r10.__P.namespaceURI, 32 & i10.__u ? [a10] : null, o10, null == a10 ? ip(i10) : a10, !!(32 & i10.__u), s2), n10.__v = i10.__v, n10.__.__k[n10.__i] = n10, iv(o10, n10, s2), n10.__e != a10 && function e11(t11) {
          var r11, n11;
          if (null != (t11 = t11.__) && null != t11.__c) {
            for (t11.__e = t11.__c.base = null, r11 = 0; r11 < t11.__k.length; r11++) if (null != (n11 = t11.__k[r11]) && null != n11.__e) {
              t11.__e = t11.__c.base = n11.__e;
              break;
            }
            return e11(t11);
          }
        }(n10)), n3.length > t10 && n3.sort(n8));
        ig.__r = 0;
      }
      function im(e10, t10, r10, n10, i10, a10, o10, s2, l2, c2, u2) {
        var d2, p2, h2, f2, g2, m2 = n10 && n10.__k || ir, y2 = t10.length;
        for (r10.__d = l2, function(e11, t11, r11) {
          var n11, i11, a11, o11, s3, l3 = t11.length, c3 = r11.length, u3 = c3, d3 = 0;
          for (e11.__k = [], n11 = 0; n11 < l3; n11++) null != (i11 = t11[n11]) && "boolean" != typeof i11 && "function" != typeof i11 ? (o11 = n11 + d3, (i11 = e11.__k[n11] = "string" == typeof i11 || "number" == typeof i11 || "bigint" == typeof i11 || i11.constructor == String ? ic(null, i11, null, null, null) : ia(i11) ? ic(iu, { children: i11 }, null, null, null) : void 0 === i11.constructor && i11.__b > 0 ? ic(i11.type, i11.props, i11.key, i11.ref ? i11.ref : null, i11.__v) : i11).__ = e11, i11.__b = e11.__b + 1, a11 = null, -1 !== (s3 = i11.__i = function(e12, t12, r12, n12) {
            var i12 = e12.key, a12 = e12.type, o12 = r12 - 1, s4 = r12 + 1, l4 = t12[r12];
            if (null === l4 || l4 && i12 == l4.key && a12 === l4.type && 0 == (131072 & l4.__u)) return r12;
            if (n12 > (null != l4 && 0 == (131072 & l4.__u) ? 1 : 0)) for (; o12 >= 0 || s4 < t12.length; ) {
              if (o12 >= 0) {
                if ((l4 = t12[o12]) && 0 == (131072 & l4.__u) && i12 == l4.key && a12 === l4.type) return o12;
                o12--;
              }
              if (s4 < t12.length) {
                if ((l4 = t12[s4]) && 0 == (131072 & l4.__u) && i12 == l4.key && a12 === l4.type) return s4;
                s4++;
              }
            }
            return -1;
          }(i11, r11, o11, u3)) && (u3--, (a11 = r11[s3]) && (a11.__u |= 131072)), null == a11 || null === a11.__v ? (-1 == s3 && d3--, "function" != typeof i11.type && (i11.__u |= 65536)) : s3 !== o11 && (s3 == o11 - 1 ? d3-- : s3 == o11 + 1 ? d3++ : (s3 > o11 ? d3-- : d3++, i11.__u |= 65536))) : i11 = e11.__k[n11] = null;
          if (u3) for (n11 = 0; n11 < c3; n11++) null != (a11 = r11[n11]) && 0 == (131072 & a11.__u) && (a11.__e == e11.__d && (e11.__d = ip(a11)), function e12(t12, r12, n12) {
            var i12, a12;
            if (n2.unmount && n2.unmount(t12), (i12 = t12.ref) && (i12.current && i12.current !== t12.__e || iS(i12, null, r12)), null != (i12 = t12.__c)) {
              if (i12.componentWillUnmount) try {
                i12.componentWillUnmount();
              } catch (e13) {
                n2.__e(e13, r12);
              }
              i12.base = i12.__P = null;
            }
            if (i12 = t12.__k) for (a12 = 0; a12 < i12.length; a12++) i12[a12] && e12(i12[a12], r12, n12 || "function" != typeof t12.type);
            n12 || is(t12.__e), t12.__c = t12.__ = t12.__e = t12.__d = void 0;
          }(a11, a11));
        }(r10, t10, m2), l2 = r10.__d, d2 = 0; d2 < y2; d2++) null != (h2 = r10.__k[d2]) && (p2 = -1 === h2.__i ? it : m2[h2.__i] || it, h2.__i = d2, i_(e10, h2, p2, i10, a10, o10, s2, l2, c2, u2), f2 = h2.__e, h2.ref && p2.ref != h2.ref && (p2.ref && iS(p2.ref, null, h2), u2.push(h2.ref, h2.__c || f2, h2)), null == g2 && null != f2 && (g2 = f2), 65536 & h2.__u || p2.__k === h2.__k ? l2 = function e11(t11, r11, n11) {
          var i11, a11;
          if ("function" == typeof t11.type) {
            for (i11 = t11.__k, a11 = 0; i11 && a11 < i11.length; a11++) i11[a11] && (i11[a11].__ = t11, r11 = e11(i11[a11], r11, n11));
            return r11;
          }
          t11.__e != r11 && (r11 && t11.type && !n11.contains(r11) && (r11 = ip(t11)), n11.insertBefore(t11.__e, r11 || null), r11 = t11.__e);
          do
            r11 = r11 && r11.nextSibling;
          while (null != r11 && 8 === r11.nodeType);
          return r11;
        }(h2, l2, e10) : "function" == typeof h2.type && void 0 !== h2.__d ? l2 = h2.__d : f2 && (l2 = f2.nextSibling), h2.__d = void 0, h2.__u &= -196609);
        r10.__d = l2, r10.__e = g2;
      }
      function iy(e10, t10, r10) {
        "-" === t10[0] ? e10.setProperty(t10, null == r10 ? "" : r10) : e10[t10] = null == r10 ? "" : "number" != typeof r10 || ii.test(t10) ? r10 : r10 + "px";
      }
      function iw(e10, t10, r10, n10, i10) {
        var a10;
        e: if ("style" === t10) {
          if ("string" == typeof r10) e10.style.cssText = r10;
          else {
            if ("string" == typeof n10 && (e10.style.cssText = n10 = ""), n10) for (t10 in n10) r10 && t10 in r10 || iy(e10.style, t10, "");
            if (r10) for (t10 in r10) n10 && r10[t10] === n10[t10] || iy(e10.style, t10, r10[t10]);
          }
        } else if ("o" === t10[0] && "n" === t10[1]) a10 = t10 !== (t10 = t10.replace(/(PointerCapture)$|Capture$/i, "$1")), t10 = t10.toLowerCase() in e10 || "onFocusOut" === t10 || "onFocusIn" === t10 ? t10.toLowerCase().slice(2) : t10.slice(2), e10.l || (e10.l = {}), e10.l[t10 + a10] = r10, r10 ? n10 ? r10.u = n10.u : (r10.u = n9, e10.addEventListener(t10, a10 ? ie : n7, a10)) : e10.removeEventListener(t10, a10 ? ie : n7, a10);
        else {
          if ("http://www.w3.org/2000/svg" == i10) t10 = t10.replace(/xlink(H|:h)/, "h").replace(/sName$/, "s");
          else if ("width" != t10 && "height" != t10 && "href" != t10 && "list" != t10 && "form" != t10 && "tabIndex" != t10 && "download" != t10 && "rowSpan" != t10 && "colSpan" != t10 && "role" != t10 && "popover" != t10 && t10 in e10) try {
            e10[t10] = null == r10 ? "" : r10;
            break e;
          } catch (e11) {
          }
          "function" == typeof r10 || (null == r10 || false === r10 && "-" !== t10[4] ? e10.removeAttribute(t10) : e10.setAttribute(t10, "popover" == t10 && 1 == r10 ? "" : r10));
        }
      }
      function ib(e10) {
        return function(t10) {
          if (this.l) {
            var r10 = this.l[t10.type + e10];
            if (null == t10.t) t10.t = n9++;
            else if (t10.t < r10.u) return;
            return r10(n2.event ? n2.event(t10) : t10);
          }
        };
      }
      function i_(e10, t10, r10, n10, i10, a10, o10, s2, l2, c2) {
        var u2, d2, p2, h2, f2, g2, m2, y2, w2, b2, _2, v2, S2, E2, A2, k2, x2 = t10.type;
        if (void 0 !== t10.constructor) return null;
        128 & r10.__u && (l2 = !!(32 & r10.__u), a10 = [s2 = t10.__e = r10.__e]), (u2 = n2.__b) && u2(t10);
        e: if ("function" == typeof x2) try {
          if (y2 = t10.props, w2 = "prototype" in x2 && x2.prototype.render, b2 = (u2 = x2.contextType) && n10[u2.__c], _2 = u2 ? b2 ? b2.props.value : u2.__ : n10, r10.__c ? m2 = (d2 = t10.__c = r10.__c).__ = d2.__E : (w2 ? t10.__c = d2 = new x2(y2, _2) : (t10.__c = d2 = new id(y2, _2), d2.constructor = x2, d2.render = iE), b2 && b2.sub(d2), d2.props = y2, d2.state || (d2.state = {}), d2.context = _2, d2.__n = n10, p2 = d2.__d = true, d2.__h = [], d2._sb = []), w2 && null == d2.__s && (d2.__s = d2.state), w2 && null != x2.getDerivedStateFromProps && (d2.__s == d2.state && (d2.__s = io({}, d2.__s)), io(d2.__s, x2.getDerivedStateFromProps(y2, d2.__s))), h2 = d2.props, f2 = d2.state, d2.__v = t10, p2) w2 && null == x2.getDerivedStateFromProps && null != d2.componentWillMount && d2.componentWillMount(), w2 && null != d2.componentDidMount && d2.__h.push(d2.componentDidMount);
          else {
            if (w2 && null == x2.getDerivedStateFromProps && y2 !== h2 && null != d2.componentWillReceiveProps && d2.componentWillReceiveProps(y2, _2), !d2.__e && (null != d2.shouldComponentUpdate && false === d2.shouldComponentUpdate(y2, d2.__s, _2) || t10.__v === r10.__v)) {
              for (t10.__v !== r10.__v && (d2.props = y2, d2.state = d2.__s, d2.__d = false), t10.__e = r10.__e, t10.__k = r10.__k, t10.__k.some(function(e11) {
                e11 && (e11.__ = t10);
              }), v2 = 0; v2 < d2._sb.length; v2++) d2.__h.push(d2._sb[v2]);
              d2._sb = [], d2.__h.length && o10.push(d2);
              break e;
            }
            null != d2.componentWillUpdate && d2.componentWillUpdate(y2, d2.__s, _2), w2 && null != d2.componentDidUpdate && d2.__h.push(function() {
              d2.componentDidUpdate(h2, f2, g2);
            });
          }
          if (d2.context = _2, d2.props = y2, d2.__P = e10, d2.__e = false, S2 = n2.__r, E2 = 0, w2) {
            for (d2.state = d2.__s, d2.__d = false, S2 && S2(t10), u2 = d2.render(d2.props, d2.state, d2.context), A2 = 0; A2 < d2._sb.length; A2++) d2.__h.push(d2._sb[A2]);
            d2._sb = [];
          } else do
            d2.__d = false, S2 && S2(t10), u2 = d2.render(d2.props, d2.state, d2.context), d2.state = d2.__s;
          while (d2.__d && ++E2 < 25);
          d2.state = d2.__s, null != d2.getChildContext && (n10 = io(io({}, n10), d2.getChildContext())), w2 && !p2 && null != d2.getSnapshotBeforeUpdate && (g2 = d2.getSnapshotBeforeUpdate(h2, f2)), im(e10, ia(k2 = null != u2 && u2.type === iu && null == u2.key ? u2.props.children : u2) ? k2 : [k2], t10, r10, n10, i10, a10, o10, s2, l2, c2), d2.base = t10.__e, t10.__u &= -161, d2.__h.length && o10.push(d2), m2 && (d2.__E = d2.__ = null);
        } catch (e11) {
          if (t10.__v = null, l2 || null != a10) {
            for (t10.__u |= l2 ? 160 : 128; s2 && 8 === s2.nodeType && s2.nextSibling; ) s2 = s2.nextSibling;
            a10[a10.indexOf(s2)] = null, t10.__e = s2;
          } else t10.__e = r10.__e, t10.__k = r10.__k;
          n2.__e(e11, t10, r10);
        }
        else null == a10 && t10.__v === r10.__v ? (t10.__k = r10.__k, t10.__e = r10.__e) : t10.__e = function(e11, t11, r11, n11, i11, a11, o11, s3, l3) {
          var c3, u3, d3, p3, h3, f3, g3, m3 = r11.props, y3 = t11.props, w3 = t11.type;
          if ("svg" === w3 ? i11 = "http://www.w3.org/2000/svg" : "math" === w3 ? i11 = "http://www.w3.org/1998/Math/MathML" : i11 || (i11 = "http://www.w3.org/1999/xhtml"), null != a11) {
            for (c3 = 0; c3 < a11.length; c3++) if ((h3 = a11[c3]) && "setAttribute" in h3 == !!w3 && (w3 ? h3.localName === w3 : 3 === h3.nodeType)) {
              e11 = h3, a11[c3] = null;
              break;
            }
          }
          if (null == e11) {
            if (null === w3) return document.createTextNode(y3);
            e11 = document.createElementNS(i11, w3, y3.is && y3), s3 && (n2.__m && n2.__m(t11, a11), s3 = false), a11 = null;
          }
          if (null === w3) m3 === y3 || s3 && e11.data === y3 || (e11.data = y3);
          else {
            if (a11 = a11 && n1.call(e11.childNodes), m3 = r11.props || it, !s3 && null != a11) for (m3 = {}, c3 = 0; c3 < e11.attributes.length; c3++) m3[(h3 = e11.attributes[c3]).name] = h3.value;
            for (c3 in m3) if (h3 = m3[c3], "children" == c3) ;
            else if ("dangerouslySetInnerHTML" == c3) d3 = h3;
            else if (!(c3 in y3)) {
              if ("value" == c3 && "defaultValue" in y3 || "checked" == c3 && "defaultChecked" in y3) continue;
              iw(e11, c3, null, h3, i11);
            }
            for (c3 in y3) h3 = y3[c3], "children" == c3 ? p3 = h3 : "dangerouslySetInnerHTML" == c3 ? u3 = h3 : "value" == c3 ? f3 = h3 : "checked" == c3 ? g3 = h3 : s3 && "function" != typeof h3 || m3[c3] === h3 || iw(e11, c3, h3, m3[c3], i11);
            if (u3) s3 || d3 && (u3.__html === d3.__html || u3.__html === e11.innerHTML) || (e11.innerHTML = u3.__html), t11.__k = [];
            else if (d3 && (e11.innerHTML = ""), im(e11, ia(p3) ? p3 : [p3], t11, r11, n11, "foreignObject" === w3 ? "http://www.w3.org/1999/xhtml" : i11, a11, o11, a11 ? a11[0] : r11.__k && ip(r11, 0), s3, l3), null != a11) for (c3 = a11.length; c3--; ) is(a11[c3]);
            s3 || (c3 = "value", "progress" === w3 && null == f3 ? e11.removeAttribute("value") : void 0 === f3 || f3 === e11[c3] && ("progress" !== w3 || f3) && ("option" !== w3 || f3 === m3[c3]) || iw(e11, c3, f3, m3[c3], i11), c3 = "checked", void 0 !== g3 && g3 !== e11[c3] && iw(e11, c3, g3, m3[c3], i11));
          }
          return e11;
        }(r10.__e, t10, r10, n10, i10, a10, o10, l2, c2);
        (u2 = n2.diffed) && u2(t10);
      }
      function iv(e10, t10, r10) {
        t10.__d = void 0;
        for (var n10 = 0; n10 < r10.length; n10++) iS(r10[n10], r10[++n10], r10[++n10]);
        n2.__c && n2.__c(t10, e10), e10.some(function(t11) {
          try {
            e10 = t11.__h, t11.__h = [], e10.some(function(e11) {
              e11.call(t11);
            });
          } catch (e11) {
            n2.__e(e11, t11.__v);
          }
        });
      }
      function iS(e10, t10, r10) {
        try {
          if ("function" == typeof e10) {
            var n10 = "function" == typeof e10.__u;
            n10 && e10.__u(), n10 && null == t10 || (e10.__u = e10(t10));
          } else e10.current = t10;
        } catch (e11) {
          n2.__e(e11, r10);
        }
      }
      function iE(e10, t10, r10) {
        return this.constructor(e10, r10);
      }
      function iA(e10, t10) {
        var r10, n10, i10, a10, o10;
        r10 = e10, n2.__ && n2.__(r10, t10), i10 = (n10 = "function" == typeof iA) ? null : iA && iA.__k || t10.__k, a10 = [], o10 = [], i_(t10, r10 = (!n10 && iA || t10).__k = il(iu, null, [r10]), i10 || it, it, t10.namespaceURI, !n10 && iA ? [iA] : i10 ? null : t10.firstChild ? n1.call(t10.childNodes) : null, a10, !n10 && iA ? iA : i10 ? i10.__e : t10.firstChild, n10, o10), iv(a10, r10, o10);
      }
      n1 = ir.slice, n2 = { __e: function(e10, t10, r10, n10) {
        for (var i10, a10, o10; t10 = t10.__; ) if ((i10 = t10.__c) && !i10.__) try {
          if ((a10 = i10.constructor) && null != a10.getDerivedStateFromError && (i10.setState(a10.getDerivedStateFromError(e10)), o10 = i10.__d), null != i10.componentDidCatch && (i10.componentDidCatch(e10, n10 || {}), o10 = i10.__d), o10) return i10.__E = i10;
        } catch (t11) {
          e10 = t11;
        }
        throw e10;
      } }, n5 = 0, id.prototype.setState = function(e10, t10) {
        var r10;
        r10 = null != this.__s && this.__s !== this.state ? this.__s : this.__s = io({}, this.state), "function" == typeof e10 && (e10 = e10(io({}, r10), this.props)), e10 && io(r10, e10), null != e10 && this.__v && (t10 && this._sb.push(t10), ih(this));
      }, id.prototype.forceUpdate = function(e10) {
        this.__v && (this.__e = true, e10 && this.__h.push(e10), ih(this));
      }, id.prototype.render = iu, n3 = [], n4 = "function" == typeof Promise ? Promise.prototype.then.bind(Promise.resolve()) : setTimeout, n8 = function(e10, t10) {
        return e10.__v.__b - t10.__v.__b;
      }, ig.__r = 0, n9 = 0, n7 = ib(false), ie = ib(true);
      var ik = /[\s\n\\/='"\0<>]/, ix = /^(xlink|xmlns|xml)([A-Z])/, iP = /^accessK|^auto[A-Z]|^cell|^ch|^col|cont|cross|dateT|encT|form[A-Z]|frame|hrefL|inputM|maxL|minL|noV|playsI|popoverT|readO|rowS|src[A-Z]|tabI|useM|item[A-Z]/, iT = /^ac|^ali|arabic|basel|cap|clipPath$|clipRule$|color|dominant|enable|fill|flood|font|glyph[^R]|horiz|image|letter|lighting|marker[^WUH]|overline|panose|pointe|paint|rendering|shape|stop|strikethrough|stroke|text[^L]|transform|underline|unicode|units|^v[^i]|^w|^xH/, iC = /* @__PURE__ */ new Set(["draggable", "spellcheck"]), iO = /["&<]/;
      function iR(e10) {
        if (0 === e10.length || false === iO.test(e10)) return e10;
        for (var t10 = 0, r10 = 0, n10 = "", i10 = ""; r10 < e10.length; r10++) {
          switch (e10.charCodeAt(r10)) {
            case 34:
              i10 = "&quot;";
              break;
            case 38:
              i10 = "&amp;";
              break;
            case 60:
              i10 = "&lt;";
              break;
            default:
              continue;
          }
          r10 !== t10 && (n10 += e10.slice(t10, r10)), n10 += i10, t10 = r10 + 1;
        }
        return r10 !== t10 && (n10 += e10.slice(t10, r10)), n10;
      }
      var iI = {}, iN = /* @__PURE__ */ new Set(["animation-iteration-count", "border-image-outset", "border-image-slice", "border-image-width", "box-flex", "box-flex-group", "box-ordinal-group", "column-count", "fill-opacity", "flex", "flex-grow", "flex-negative", "flex-order", "flex-positive", "flex-shrink", "flood-opacity", "font-weight", "grid-column", "grid-row", "line-clamp", "line-height", "opacity", "order", "orphans", "stop-opacity", "stroke-dasharray", "stroke-dashoffset", "stroke-miterlimit", "stroke-opacity", "stroke-width", "tab-size", "widows", "z-index", "zoom"]), i$ = /[A-Z]/g;
      function iU() {
        this.__d = true;
      }
      var iD, iM, ij, iL, iq = {}, iH = [], iV = Array.isArray, iF = Object.assign;
      function iW(e10, t10) {
        var r10, n10 = e10.type, i10 = true;
        return e10.__c ? (i10 = false, (r10 = e10.__c).state = r10.__s) : r10 = new n10(e10.props, t10), e10.__c = r10, r10.__v = e10, r10.props = e10.props, r10.context = t10, r10.__d = true, null == r10.state && (r10.state = iq), null == r10.__s && (r10.__s = r10.state), n10.getDerivedStateFromProps ? r10.state = iF({}, r10.state, n10.getDerivedStateFromProps(r10.props, r10.state)) : i10 && r10.componentWillMount ? (r10.componentWillMount(), r10.state = r10.__s !== r10.state ? r10.__s : r10.state) : !i10 && r10.componentWillUpdate && r10.componentWillUpdate(), ij && ij(e10), r10.render(r10.props, r10.state, t10);
      }
      var iB = /* @__PURE__ */ new Set(["area", "base", "br", "col", "command", "embed", "hr", "img", "input", "keygen", "link", "meta", "param", "source", "track", "wbr"]), iK = 0;
      function iJ(e10, t10, r10, n10, i10, a10) {
        t10 || (t10 = {});
        var o10, s2, l2 = t10;
        "ref" in t10 && (o10 = t10.ref, delete t10.ref);
        var c2 = { type: e10, props: l2, key: r10, ref: o10, __k: null, __: null, __b: 0, __e: null, __d: void 0, __c: null, constructor: void 0, __v: --iK, __i: -1, __u: 0, __source: i10, __self: a10 };
        if ("function" == typeof e10 && (o10 = e10.defaultProps)) for (s2 in o10) void 0 === l2[s2] && (l2[s2] = o10[s2]);
        return n2.vnode && n2.vnode(c2), c2;
      }
      async function iG(e10, t10) {
        let r10 = window.SimpleWebAuthnBrowser;
        async function n10(r11) {
          let n11 = new URL(`${e10}/webauthn-options/${t10}`);
          r11 && n11.searchParams.append("action", r11), a10().forEach((e11) => {
            n11.searchParams.append(e11.name, e11.value);
          });
          let i11 = await fetch(n11);
          if (!i11.ok) {
            console.error("Failed to fetch options", i11);
            return;
          }
          return i11.json();
        }
        function i10() {
          let e11 = `#${t10}-form`, r11 = document.querySelector(e11);
          if (!r11) throw Error(`Form '${e11}' not found`);
          return r11;
        }
        function a10() {
          return Array.from(i10().querySelectorAll("input[data-form-field]"));
        }
        async function o10(e11, t11) {
          let r11 = i10();
          if (e11) {
            let t12 = document.createElement("input");
            t12.type = "hidden", t12.name = "action", t12.value = e11, r11.appendChild(t12);
          }
          if (t11) {
            let e12 = document.createElement("input");
            e12.type = "hidden", e12.name = "data", e12.value = JSON.stringify(t11), r11.appendChild(e12);
          }
          return r11.submit();
        }
        async function s2(e11, t11) {
          let n11 = await r10.startAuthentication(e11, t11);
          return await o10("authenticate", n11);
        }
        async function l2(e11) {
          a10().forEach((e12) => {
            if (e12.required && !e12.value) throw Error(`Missing required field: ${e12.name}`);
          });
          let t11 = await r10.startRegistration(e11);
          return await o10("register", t11);
        }
        async function c2() {
          if (!r10.browserSupportsWebAuthnAutofill()) return;
          let e11 = await n10("authenticate");
          if (!e11) {
            console.error("Failed to fetch option for autofill authentication");
            return;
          }
          try {
            await s2(e11.options, true);
          } catch (e12) {
            console.error(e12);
          }
        }
        (async function() {
          let e11 = i10();
          if (!r10.browserSupportsWebAuthn()) {
            e11.style.display = "none";
            return;
          }
          e11 && e11.addEventListener("submit", async (e12) => {
            e12.preventDefault();
            let t11 = await n10(void 0);
            if (!t11) {
              console.error("Failed to fetch options for form submission");
              return;
            }
            if ("authenticate" === t11.action) try {
              await s2(t11.options, false);
            } catch (e13) {
              console.error(e13);
            }
            else if ("register" === t11.action) try {
              await l2(t11.options);
            } catch (e13) {
              console.error(e13);
            }
          });
        })(), c2();
      }
      let iz = { default: "Unable to sign in.", Signin: "Try signing in with a different account.", OAuthSignin: "Try signing in with a different account.", OAuthCallbackError: "Try signing in with a different account.", OAuthCreateAccount: "Try signing in with a different account.", EmailCreateAccount: "Try signing in with a different account.", Callback: "Try signing in with a different account.", OAuthAccountNotLinked: "To confirm your identity, sign in with the same account you used originally.", EmailSignin: "The e-mail could not be sent.", CredentialsSignin: "Sign in failed. Check the details you provided are correct.", SessionRequired: "Please sign in to access this page." }, iQ = `:root {
  --border-width: 1px;
  --border-radius: 0.5rem;
  --color-error: #c94b4b;
  --color-info: #157efb;
  --color-info-hover: #0f6ddb;
  --color-info-text: #fff;
}

.__next-auth-theme-auto,
.__next-auth-theme-light {
  --color-background: #ececec;
  --color-background-hover: rgba(236, 236, 236, 0.8);
  --color-background-card: #fff;
  --color-text: #000;
  --color-primary: #444;
  --color-control-border: #bbb;
  --color-button-active-background: #f9f9f9;
  --color-button-active-border: #aaa;
  --color-separator: #ccc;
  --provider-bg: #fff;
  --provider-bg-hover: color-mix(
    in srgb,
    var(--provider-brand-color) 30%,
    #fff
  );
}

.__next-auth-theme-dark {
  --color-background: #161b22;
  --color-background-hover: rgba(22, 27, 34, 0.8);
  --color-background-card: #0d1117;
  --color-text: #fff;
  --color-primary: #ccc;
  --color-control-border: #555;
  --color-button-active-background: #060606;
  --color-button-active-border: #666;
  --color-separator: #444;
  --provider-bg: #161b22;
  --provider-bg-hover: color-mix(
    in srgb,
    var(--provider-brand-color) 30%,
    #000
  );
}

.__next-auth-theme-dark img[src$="42-school.svg"],
  .__next-auth-theme-dark img[src$="apple.svg"],
  .__next-auth-theme-dark img[src$="boxyhq-saml.svg"],
  .__next-auth-theme-dark img[src$="eveonline.svg"],
  .__next-auth-theme-dark img[src$="github.svg"],
  .__next-auth-theme-dark img[src$="mailchimp.svg"],
  .__next-auth-theme-dark img[src$="medium.svg"],
  .__next-auth-theme-dark img[src$="okta.svg"],
  .__next-auth-theme-dark img[src$="patreon.svg"],
  .__next-auth-theme-dark img[src$="ping-id.svg"],
  .__next-auth-theme-dark img[src$="roblox.svg"],
  .__next-auth-theme-dark img[src$="threads.svg"],
  .__next-auth-theme-dark img[src$="wikimedia.svg"] {
    filter: invert(1);
  }

.__next-auth-theme-dark #submitButton {
    background-color: var(--provider-bg, var(--color-info));
  }

@media (prefers-color-scheme: dark) {
  .__next-auth-theme-auto {
    --color-background: #161b22;
    --color-background-hover: rgba(22, 27, 34, 0.8);
    --color-background-card: #0d1117;
    --color-text: #fff;
    --color-primary: #ccc;
    --color-control-border: #555;
    --color-button-active-background: #060606;
    --color-button-active-border: #666;
    --color-separator: #444;
    --provider-bg: #161b22;
    --provider-bg-hover: color-mix(
      in srgb,
      var(--provider-brand-color) 30%,
      #000
    );
  }
    .__next-auth-theme-auto img[src$="42-school.svg"],
    .__next-auth-theme-auto img[src$="apple.svg"],
    .__next-auth-theme-auto img[src$="boxyhq-saml.svg"],
    .__next-auth-theme-auto img[src$="eveonline.svg"],
    .__next-auth-theme-auto img[src$="github.svg"],
    .__next-auth-theme-auto img[src$="mailchimp.svg"],
    .__next-auth-theme-auto img[src$="medium.svg"],
    .__next-auth-theme-auto img[src$="okta.svg"],
    .__next-auth-theme-auto img[src$="patreon.svg"],
    .__next-auth-theme-auto img[src$="ping-id.svg"],
    .__next-auth-theme-auto img[src$="roblox.svg"],
    .__next-auth-theme-auto img[src$="threads.svg"],
    .__next-auth-theme-auto img[src$="wikimedia.svg"] {
      filter: invert(1);
    }
    .__next-auth-theme-auto #submitButton {
      background-color: var(--provider-bg, var(--color-info));
    }
}

html {
  box-sizing: border-box;
}

*,
*:before,
*:after {
  box-sizing: inherit;
  margin: 0;
  padding: 0;
}

body {
  background-color: var(--color-background);
  margin: 0;
  padding: 0;
  font-family:
    ui-sans-serif,
    system-ui,
    -apple-system,
    BlinkMacSystemFont,
    "Segoe UI",
    Roboto,
    "Helvetica Neue",
    Arial,
    "Noto Sans",
    sans-serif,
    "Apple Color Emoji",
    "Segoe UI Emoji",
    "Segoe UI Symbol",
    "Noto Color Emoji";
}

h1 {
  margin-bottom: 1.5rem;
  padding: 0 1rem;
  font-weight: 400;
  color: var(--color-text);
}

p {
  margin-bottom: 1.5rem;
  padding: 0 1rem;
  color: var(--color-text);
}

form {
  margin: 0;
  padding: 0;
}

label {
  font-weight: 500;
  text-align: left;
  margin-bottom: 0.25rem;
  display: block;
  color: var(--color-text);
}

input[type] {
  box-sizing: border-box;
  display: block;
  width: 100%;
  padding: 0.5rem 1rem;
  border: var(--border-width) solid var(--color-control-border);
  background: var(--color-background-card);
  font-size: 1rem;
  border-radius: var(--border-radius);
  color: var(--color-text);
}

p {
  font-size: 1.1rem;
  line-height: 2rem;
}

a.button {
  text-decoration: none;
  line-height: 1rem;
}

a.button:link,
  a.button:visited {
    background-color: var(--color-background);
    color: var(--color-primary);
  }

button,
a.button {
  padding: 0.75rem 1rem;
  color: var(--provider-color, var(--color-primary));
  background-color: var(--provider-bg, var(--color-background));
  border: 1px solid #00000031;
  font-size: 0.9rem;
  height: 50px;
  border-radius: var(--border-radius);
  transition: background-color 250ms ease-in-out;
  font-weight: 300;
  position: relative;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

:is(button,a.button):hover {
    background-color: var(--provider-bg-hover, var(--color-background-hover));
    cursor: pointer;
  }

:is(button,a.button):active {
    cursor: pointer;
  }

:is(button,a.button) span {
    color: var(--provider-bg);
  }

#submitButton {
  color: var(--button-text-color, var(--color-info-text));
  background-color: var(--brand-color, var(--color-info));
  width: 100%;
}

#submitButton:hover {
    background-color: var(
      --button-hover-bg,
      var(--color-info-hover)
    ) !important;
  }

a.site {
  color: var(--color-primary);
  text-decoration: none;
  font-size: 1rem;
  line-height: 2rem;
}

a.site:hover {
    text-decoration: underline;
  }

.page {
  position: absolute;
  width: 100%;
  height: 100%;
  display: grid;
  place-items: center;
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

.page > div {
    text-align: center;
  }

.error a.button {
    padding-left: 2rem;
    padding-right: 2rem;
    margin-top: 0.5rem;
  }

.error .message {
    margin-bottom: 1.5rem;
  }

.signin input[type="text"] {
    margin-left: auto;
    margin-right: auto;
    display: block;
  }

.signin hr {
    display: block;
    border: 0;
    border-top: 1px solid var(--color-separator);
    margin: 2rem auto 1rem auto;
    overflow: visible;
  }

.signin hr::before {
      content: "or";
      background: var(--color-background-card);
      color: #888;
      padding: 0 0.4rem;
      position: relative;
      top: -0.7rem;
    }

.signin .error {
    background: #f5f5f5;
    font-weight: 500;
    border-radius: 0.3rem;
    background: var(--color-error);
  }

.signin .error p {
      text-align: left;
      padding: 0.5rem 1rem;
      font-size: 0.9rem;
      line-height: 1.2rem;
      color: var(--color-info-text);
    }

.signin > div,
  .signin form {
    display: block;
  }

.signin > div input[type], .signin form input[type] {
      margin-bottom: 0.5rem;
    }

.signin > div button, .signin form button {
      width: 100%;
    }

.signin .provider + .provider {
    margin-top: 1rem;
  }

.logo {
  display: inline-block;
  max-width: 150px;
  margin: 1.25rem 0;
  max-height: 70px;
}

.card {
  background-color: var(--color-background-card);
  border-radius: 1rem;
  padding: 1.25rem 2rem;
}

.card .header {
    color: var(--color-primary);
  }

.card input[type]::-moz-placeholder {
    color: color-mix(
      in srgb,
      var(--color-text) 20%,
      var(--color-button-active-background)
    );
  }

.card input[type]::placeholder {
    color: color-mix(
      in srgb,
      var(--color-text) 20%,
      var(--color-button-active-background)
    );
  }

.card input[type] {
    background: color-mix(in srgb, var(--color-background-card) 95%, black);
  }

.section-header {
  color: var(--color-text);
}

@media screen and (min-width: 450px) {
  .card {
    margin: 2rem 0;
    width: 368px;
  }
}

@media screen and (max-width: 450px) {
  .card {
    margin: 1rem 0;
    width: 343px;
  }
}
`;
      function iX({ html: e10, title: t10, status: r10, cookies: n10, theme: i10, headTags: a10 }) {
        return { cookies: n10, status: r10, headers: { "Content-Type": "text/html" }, body: `<!DOCTYPE html><html lang="en"><head><meta charset="UTF-8"><meta http-equiv="X-UA-Compatible" content="IE=edge"><meta name="viewport" content="width=device-width, initial-scale=1.0"><style>${iQ}</style><title>${t10}</title>${a10 ?? ""}</head><body class="__next-auth-theme-${i10?.colorScheme ?? "auto"}"><div class="page">${function(e11, t11, r11) {
          var n11 = n2.__s;
          n2.__s = true, iD = n2.__b, iM = n2.diffed, ij = n2.__r, iL = n2.unmount;
          var i11 = il(iu, null);
          i11.__k = [e11];
          try {
            var a11 = function e12(t12, r12, n12, i12, a12, o10, s2) {
              if (null == t12 || true === t12 || false === t12 || "" === t12) return "";
              var l2 = typeof t12;
              if ("object" != l2) return "function" == l2 ? "" : "string" == l2 ? iR(t12) : t12 + "";
              if (iV(t12)) {
                var c2, u2 = "";
                a12.__k = t12;
                for (var d2 = 0; d2 < t12.length; d2++) {
                  var p2 = t12[d2];
                  if (null != p2 && "boolean" != typeof p2) {
                    var h2, f2 = e12(p2, r12, n12, i12, a12, o10, s2);
                    "string" == typeof f2 ? u2 += f2 : (c2 || (c2 = []), u2 && c2.push(u2), u2 = "", iV(f2) ? (h2 = c2).push.apply(h2, f2) : c2.push(f2));
                  }
                }
                return c2 ? (u2 && c2.push(u2), c2) : u2;
              }
              if (void 0 !== t12.constructor) return "";
              t12.__ = a12, iD && iD(t12);
              var g2 = t12.type, m2 = t12.props;
              if ("function" == typeof g2) {
                var y2, w2, b2, _2 = r12;
                if (g2 === iu) {
                  if ("tpl" in m2) {
                    for (var v2 = "", S2 = 0; S2 < m2.tpl.length; S2++) if (v2 += m2.tpl[S2], m2.exprs && S2 < m2.exprs.length) {
                      var E2 = m2.exprs[S2];
                      if (null == E2) continue;
                      "object" == typeof E2 && (void 0 === E2.constructor || iV(E2)) ? v2 += e12(E2, r12, n12, i12, t12, o10, s2) : v2 += E2;
                    }
                    return v2;
                  }
                  if ("UNSTABLE_comment" in m2) return "<!--" + iR(m2.UNSTABLE_comment) + "-->";
                  w2 = m2.children;
                } else {
                  if (null != (y2 = g2.contextType)) {
                    var A2 = r12[y2.__c];
                    _2 = A2 ? A2.props.value : y2.__;
                  }
                  var k2 = g2.prototype && "function" == typeof g2.prototype.render;
                  if (k2) w2 = iW(t12, _2), b2 = t12.__c;
                  else {
                    t12.__c = b2 = { __v: t12, context: _2, props: t12.props, setState: iU, forceUpdate: iU, __d: true, __h: [] };
                    for (var x2 = 0; b2.__d && x2++ < 25; ) b2.__d = false, ij && ij(t12), w2 = g2.call(b2, m2, _2);
                    b2.__d = true;
                  }
                  if (null != b2.getChildContext && (r12 = iF({}, r12, b2.getChildContext())), k2 && n2.errorBoundaries && (g2.getDerivedStateFromError || b2.componentDidCatch)) {
                    w2 = null != w2 && w2.type === iu && null == w2.key && null == w2.props.tpl ? w2.props.children : w2;
                    try {
                      return e12(w2, r12, n12, i12, t12, o10, s2);
                    } catch (a13) {
                      return g2.getDerivedStateFromError && (b2.__s = g2.getDerivedStateFromError(a13)), b2.componentDidCatch && b2.componentDidCatch(a13, iq), b2.__d ? (w2 = iW(t12, r12), null != (b2 = t12.__c).getChildContext && (r12 = iF({}, r12, b2.getChildContext())), e12(w2 = null != w2 && w2.type === iu && null == w2.key && null == w2.props.tpl ? w2.props.children : w2, r12, n12, i12, t12, o10, s2)) : "";
                    } finally {
                      iM && iM(t12), t12.__ = null, iL && iL(t12);
                    }
                  }
                }
                w2 = null != w2 && w2.type === iu && null == w2.key && null == w2.props.tpl ? w2.props.children : w2;
                try {
                  var P2 = e12(w2, r12, n12, i12, t12, o10, s2);
                  return iM && iM(t12), t12.__ = null, n2.unmount && n2.unmount(t12), P2;
                } catch (a13) {
                  if (!o10 && s2 && s2.onError) {
                    var T2 = s2.onError(a13, t12, function(a14) {
                      return e12(a14, r12, n12, i12, t12, o10, s2);
                    });
                    if (void 0 !== T2) return T2;
                    var C2 = n2.__e;
                    return C2 && C2(a13, t12), "";
                  }
                  if (!o10 || !a13 || "function" != typeof a13.then) throw a13;
                  return a13.then(function a14() {
                    try {
                      return e12(w2, r12, n12, i12, t12, o10, s2);
                    } catch (l3) {
                      if (!l3 || "function" != typeof l3.then) throw l3;
                      return l3.then(function() {
                        return e12(w2, r12, n12, i12, t12, o10, s2);
                      }, a14);
                    }
                  });
                }
              }
              var O2, R2 = "<" + g2, I2 = "";
              for (var N2 in m2) {
                var $2 = m2[N2];
                if ("function" != typeof $2 || "class" === N2 || "className" === N2) {
                  switch (N2) {
                    case "children":
                      O2 = $2;
                      continue;
                    case "key":
                    case "ref":
                    case "__self":
                    case "__source":
                      continue;
                    case "htmlFor":
                      if ("for" in m2) continue;
                      N2 = "for";
                      break;
                    case "className":
                      if ("class" in m2) continue;
                      N2 = "class";
                      break;
                    case "defaultChecked":
                      N2 = "checked";
                      break;
                    case "defaultSelected":
                      N2 = "selected";
                      break;
                    case "defaultValue":
                    case "value":
                      switch (N2 = "value", g2) {
                        case "textarea":
                          O2 = $2;
                          continue;
                        case "select":
                          i12 = $2;
                          continue;
                        case "option":
                          i12 != $2 || "selected" in m2 || (R2 += " selected");
                      }
                      break;
                    case "dangerouslySetInnerHTML":
                      I2 = $2 && $2.__html;
                      continue;
                    case "style":
                      "object" == typeof $2 && ($2 = function(e13) {
                        var t13 = "";
                        for (var r13 in e13) {
                          var n13 = e13[r13];
                          if (null != n13 && "" !== n13) {
                            var i13 = "-" == r13[0] ? r13 : iI[r13] || (iI[r13] = r13.replace(i$, "-$&").toLowerCase()), a13 = ";";
                            "number" != typeof n13 || i13.startsWith("--") || iN.has(i13) || (a13 = "px;"), t13 = t13 + i13 + ":" + n13 + a13;
                          }
                        }
                        return t13 || void 0;
                      }($2));
                      break;
                    case "acceptCharset":
                      N2 = "accept-charset";
                      break;
                    case "httpEquiv":
                      N2 = "http-equiv";
                      break;
                    default:
                      if (ix.test(N2)) N2 = N2.replace(ix, "$1:$2").toLowerCase();
                      else {
                        if (ik.test(N2)) continue;
                        ("-" === N2[4] || iC.has(N2)) && null != $2 ? $2 += "" : n12 ? iT.test(N2) && (N2 = "panose1" === N2 ? "panose-1" : N2.replace(/([A-Z])/g, "-$1").toLowerCase()) : iP.test(N2) && (N2 = N2.toLowerCase());
                      }
                  }
                  null != $2 && false !== $2 && (R2 = true === $2 || "" === $2 ? R2 + " " + N2 : R2 + " " + N2 + '="' + ("string" == typeof $2 ? iR($2) : $2 + "") + '"');
                }
              }
              if (ik.test(g2)) throw Error(g2 + " is not a valid HTML tag name in " + R2 + ">");
              if (I2 || ("string" == typeof O2 ? I2 = iR(O2) : null != O2 && false !== O2 && true !== O2 && (I2 = e12(O2, r12, "svg" === g2 || "foreignObject" !== g2 && n12, i12, t12, o10, s2))), iM && iM(t12), t12.__ = null, iL && iL(t12), !I2 && iB.has(g2)) return R2 + "/>";
              var U2 = "</" + g2 + ">", D2 = R2 + ">";
              return iV(I2) ? [D2].concat(I2, [U2]) : "string" != typeof I2 ? [D2, I2, U2] : D2 + I2 + U2;
            }(e11, iq, false, void 0, i11, false, void 0);
            return iV(a11) ? a11.join("") : a11;
          } catch (e12) {
            if (e12.then) throw Error('Use "renderToStringAsync" for suspenseful rendering.');
            throw e12;
          } finally {
            n2.__c && n2.__c(e11, iH), n2.__s = n11, iH.length = 0;
          }
        }(e10)}</div></body></html>` };
      }
      function iY(e10) {
        let { url: t10, theme: r10, query: n10, cookies: i10, pages: a10, providers: o10 } = e10;
        return { csrf: (e11, t11, r11) => e11 ? (t11.logger.warn("csrf-disabled"), r11.push({ name: t11.cookies.csrfToken.name, value: "", options: { ...t11.cookies.csrfToken.options, maxAge: 0 } }), { status: 404, cookies: r11 }) : { headers: { "Content-Type": "application/json", "Cache-Control": "private, no-cache, no-store", Expires: "0", Pragma: "no-cache" }, body: { csrfToken: t11.csrfToken }, cookies: r11 }, providers: (e11) => ({ headers: { "Content-Type": "application/json" }, body: e11.reduce((e12, { id: t11, name: r11, type: n11, signinUrl: i11, callbackUrl: a11 }) => (e12[t11] = { id: t11, name: r11, type: n11, signinUrl: i11, callbackUrl: a11 }, e12), {}) }), signin(t11, s2) {
          if (t11) throw new e8("Unsupported action");
          if (a10?.signIn) {
            let t12 = `${a10.signIn}${a10.signIn.includes("?") ? "&" : "?"}${new URLSearchParams({ callbackUrl: e10.callbackUrl ?? "/" })}`;
            return s2 && (t12 = `${t12}&${new URLSearchParams({ error: s2 })}`), { redirect: t12, cookies: i10 };
          }
          let l2 = o10?.find((e11) => "webauthn" === e11.type && e11.enableConditionalUI && !!e11.simpleWebAuthnBrowserVersion), c2 = "";
          if (l2) {
            let { simpleWebAuthnBrowserVersion: e11 } = l2;
            c2 = `<script src="https://unpkg.com/@simplewebauthn/browser@${e11}/dist/bundle/index.umd.min.js" crossorigin="anonymous"></script>`;
          }
          return iX({ cookies: i10, theme: r10, html: function(e11) {
            let { csrfToken: t12, providers: r11 = [], callbackUrl: n11, theme: i11, email: a11, error: o11 } = e11;
            "undefined" != typeof document && i11?.brandColor && document.documentElement.style.setProperty("--brand-color", i11.brandColor), "undefined" != typeof document && i11?.buttonText && document.documentElement.style.setProperty("--button-text-color", i11.buttonText);
            let s3 = o11 && (iz[o11] ?? iz.default), l3 = r11.find((e12) => "webauthn" === e12.type && e12.enableConditionalUI)?.id;
            return iJ("div", { className: "signin", children: [i11?.brandColor && iJ("style", { dangerouslySetInnerHTML: { __html: `:root {--brand-color: ${i11.brandColor}}` } }), i11?.buttonText && iJ("style", { dangerouslySetInnerHTML: { __html: `
        :root {
          --button-text-color: ${i11.buttonText}
        }
      ` } }), iJ("div", { className: "card", children: [s3 && iJ("div", { className: "error", children: iJ("p", { children: s3 }) }), i11?.logo && iJ("img", { src: i11.logo, alt: "Logo", className: "logo" }), r11.map((e12, i12) => {
              let o12, s4, l4;
              ("oauth" === e12.type || "oidc" === e12.type) && ({ bg: o12 = "#fff", brandColor: s4, logo: l4 = `https://authjs.dev/img/providers/${e12.id}.svg` } = e12.style ?? {});
              let c3 = s4 ?? o12 ?? "#fff";
              return iJ("div", { className: "provider", children: ["oauth" === e12.type || "oidc" === e12.type ? iJ("form", { action: e12.signinUrl, method: "POST", children: [iJ("input", { type: "hidden", name: "csrfToken", value: t12 }), n11 && iJ("input", { type: "hidden", name: "callbackUrl", value: n11 }), iJ("button", { type: "submit", className: "button", style: { "--provider-brand-color": c3 }, tabIndex: 0, children: [iJ("span", { style: { filter: "invert(1) grayscale(1) brightness(1.3) contrast(9000)", "mix-blend-mode": "luminosity", opacity: 0.95 }, children: ["Sign in with ", e12.name] }), l4 && iJ("img", { loading: "lazy", height: 24, src: l4 })] })] }) : null, ("email" === e12.type || "credentials" === e12.type || "webauthn" === e12.type) && i12 > 0 && "email" !== r11[i12 - 1].type && "credentials" !== r11[i12 - 1].type && "webauthn" !== r11[i12 - 1].type && iJ("hr", {}), "email" === e12.type && iJ("form", { action: e12.signinUrl, method: "POST", children: [iJ("input", { type: "hidden", name: "csrfToken", value: t12 }), iJ("label", { className: "section-header", htmlFor: `input-email-for-${e12.id}-provider`, children: "Email" }), iJ("input", { id: `input-email-for-${e12.id}-provider`, autoFocus: true, type: "email", name: "email", value: a11, placeholder: "email@example.com", required: true }), iJ("button", { id: "submitButton", type: "submit", tabIndex: 0, children: ["Sign in with ", e12.name] })] }), "credentials" === e12.type && iJ("form", { action: e12.callbackUrl, method: "POST", children: [iJ("input", { type: "hidden", name: "csrfToken", value: t12 }), Object.keys(e12.credentials).map((t13) => iJ("div", { children: [iJ("label", { className: "section-header", htmlFor: `input-${t13}-for-${e12.id}-provider`, children: e12.credentials[t13].label ?? t13 }), iJ("input", { name: t13, id: `input-${t13}-for-${e12.id}-provider`, type: e12.credentials[t13].type ?? "text", placeholder: e12.credentials[t13].placeholder ?? "", ...e12.credentials[t13] })] }, `input-group-${e12.id}`)), iJ("button", { id: "submitButton", type: "submit", tabIndex: 0, children: ["Sign in with ", e12.name] })] }), "webauthn" === e12.type && iJ("form", { action: e12.callbackUrl, method: "POST", id: `${e12.id}-form`, children: [iJ("input", { type: "hidden", name: "csrfToken", value: t12 }), Object.keys(e12.formFields).map((t13) => iJ("div", { children: [iJ("label", { className: "section-header", htmlFor: `input-${t13}-for-${e12.id}-provider`, children: e12.formFields[t13].label ?? t13 }), iJ("input", { name: t13, "data-form-field": true, id: `input-${t13}-for-${e12.id}-provider`, type: e12.formFields[t13].type ?? "text", placeholder: e12.formFields[t13].placeholder ?? "", ...e12.formFields[t13] })] }, `input-group-${e12.id}`)), iJ("button", { id: `submitButton-${e12.id}`, type: "submit", tabIndex: 0, children: ["Sign in with ", e12.name] })] }), ("email" === e12.type || "credentials" === e12.type || "webauthn" === e12.type) && i12 + 1 < r11.length && iJ("hr", {})] }, e12.id);
            })] }), l3 && iJ(iu, { children: iJ("script", { dangerouslySetInnerHTML: { __html: `
const currentURL = window.location.href;
const authURL = currentURL.substring(0, currentURL.lastIndexOf('/'));
(${iG})(authURL, "${l3}");
` } }) })] });
          }({ csrfToken: e10.csrfToken, providers: e10.providers?.filter((e11) => ["email", "oauth", "oidc"].includes(e11.type) || "credentials" === e11.type && e11.credentials || "webauthn" === e11.type && e11.formFields || false), callbackUrl: e10.callbackUrl, theme: e10.theme, error: s2, ...n10 }), title: "Sign In", headTags: c2 });
        }, signout: () => a10?.signOut ? { redirect: a10.signOut, cookies: i10 } : iX({ cookies: i10, theme: r10, html: function(e11) {
          let { url: t11, csrfToken: r11, theme: n11 } = e11;
          return iJ("div", { className: "signout", children: [n11?.brandColor && iJ("style", { dangerouslySetInnerHTML: { __html: `
        :root {
          --brand-color: ${n11.brandColor}
        }
      ` } }), n11?.buttonText && iJ("style", { dangerouslySetInnerHTML: { __html: `
        :root {
          --button-text-color: ${n11.buttonText}
        }
      ` } }), iJ("div", { className: "card", children: [n11?.logo && iJ("img", { src: n11.logo, alt: "Logo", className: "logo" }), iJ("h1", { children: "Signout" }), iJ("p", { children: "Are you sure you want to sign out?" }), iJ("form", { action: t11?.toString(), method: "POST", children: [iJ("input", { type: "hidden", name: "csrfToken", value: r11 }), iJ("button", { id: "submitButton", type: "submit", children: "Sign out" })] })] })] });
        }({ csrfToken: e10.csrfToken, url: t10, theme: r10 }), title: "Sign Out" }), verifyRequest: (e11) => a10?.verifyRequest ? { redirect: `${a10.verifyRequest}${t10?.search ?? ""}`, cookies: i10 } : iX({ cookies: i10, theme: r10, html: function(e12) {
          let { url: t11, theme: r11 } = e12;
          return iJ("div", { className: "verify-request", children: [r11.brandColor && iJ("style", { dangerouslySetInnerHTML: { __html: `
        :root {
          --brand-color: ${r11.brandColor}
        }
      ` } }), iJ("div", { className: "card", children: [r11.logo && iJ("img", { src: r11.logo, alt: "Logo", className: "logo" }), iJ("h1", { children: "Check your email" }), iJ("p", { children: "A sign in link has been sent to your email address." }), iJ("p", { children: iJ("a", { className: "site", href: t11.origin, children: t11.host }) })] })] });
        }({ url: t10, theme: r10, ...e11 }), title: "Verify Request" }), error: (e11) => a10?.error ? { redirect: `${a10.error}${a10.error.includes("?") ? "&" : "?"}error=${e11}`, cookies: i10 } : iX({ cookies: i10, theme: r10, ...function(e12) {
          let { url: t11, error: r11 = "default", theme: n11 } = e12, i11 = `${t11}/signin`, a11 = { default: { status: 200, heading: "Error", message: iJ("p", { children: iJ("a", { className: "site", href: t11?.origin, children: t11?.host }) }) }, Configuration: { status: 500, heading: "Server error", message: iJ("div", { children: [iJ("p", { children: "There is a problem with the server configuration." }), iJ("p", { children: "Check the server logs for more information." })] }) }, AccessDenied: { status: 403, heading: "Access Denied", message: iJ("div", { children: [iJ("p", { children: "You do not have permission to sign in." }), iJ("p", { children: iJ("a", { className: "button", href: i11, children: "Sign in" }) })] }) }, Verification: { status: 403, heading: "Unable to sign in", message: iJ("div", { children: [iJ("p", { children: "The sign in link is no longer valid." }), iJ("p", { children: "It may have been used already or it may have expired." })] }), signin: iJ("a", { className: "button", href: i11, children: "Sign in" }) } }, { status: o11, heading: s2, message: l2, signin: c2 } = a11[r11] ?? a11.default;
          return { status: o11, html: iJ("div", { className: "error", children: [n11?.brandColor && iJ("style", { dangerouslySetInnerHTML: { __html: `
        :root {
          --brand-color: ${n11?.brandColor}
        }
      ` } }), iJ("div", { className: "card", children: [n11?.logo && iJ("img", { src: n11?.logo, alt: "Logo", className: "logo" }), iJ("h1", { children: s2 }), iJ("div", { className: "message", children: l2 }), c2] })] }) };
        }({ url: t10, theme: r10, error: e11 }), title: "Error" }) };
      }
      function iZ(e10, t10 = Date.now()) {
        return new Date(t10 + 1e3 * e10);
      }
      async function i0(e10, t10, r10, n10) {
        if (!r10?.providerAccountId || !r10.type) throw Error("Missing or invalid provider account");
        if (!["email", "oauth", "oidc", "webauthn"].includes(r10.type)) throw Error("Provider not supported");
        let { adapter: i10, jwt: a10, events: o10, session: { strategy: s2, generateSessionToken: l2 } } = n10;
        if (!i10) return { user: t10, account: r10 };
        let c2 = r10, { createUser: u2, updateUser: d2, getUser: p2, getUserByAccount: h2, getUserByEmail: f2, linkAccount: g2, createSession: m2, getSessionAndUser: y2, deleteSession: w2 } = i10, b2 = null, _2 = null, v2 = false, S2 = "jwt" === s2;
        if (e10) {
          if (S2) try {
            let t11 = n10.cookies.sessionToken.name;
            (b2 = await a10.decode({ ...a10, token: e10, salt: t11 })) && "sub" in b2 && b2.sub && (_2 = await p2(b2.sub));
          } catch {
          }
          else {
            let t11 = await y2(e10);
            t11 && (b2 = t11.session, _2 = t11.user);
          }
        }
        if ("email" === c2.type) {
          let r11 = await f2(t10.email);
          return r11 ? (_2?.id !== r11.id && !S2 && e10 && await w2(e10), _2 = await d2({ id: r11.id, emailVerified: /* @__PURE__ */ new Date() }), await o10.updateUser?.({ user: _2 })) : (_2 = await u2({ ...t10, emailVerified: /* @__PURE__ */ new Date() }), await o10.createUser?.({ user: _2 }), v2 = true), { session: b2 = S2 ? {} : await m2({ sessionToken: l2(), userId: _2.id, expires: iZ(n10.session.maxAge) }), user: _2, isNewUser: v2 };
        }
        if ("webauthn" === c2.type) {
          let e11 = await h2({ providerAccountId: c2.providerAccountId, provider: c2.provider });
          if (e11) {
            if (_2) {
              if (e11.id === _2.id) {
                let e12 = { ...c2, userId: _2.id };
                return { session: b2, user: _2, isNewUser: v2, account: e12 };
              }
              throw new ts("The account is already associated with another user", { provider: c2.provider });
            }
            b2 = S2 ? {} : await m2({ sessionToken: l2(), userId: e11.id, expires: iZ(n10.session.maxAge) });
            let t11 = { ...c2, userId: e11.id };
            return { session: b2, user: e11, isNewUser: v2, account: t11 };
          }
          {
            if (_2) {
              await g2({ ...c2, userId: _2.id }), await o10.linkAccount?.({ user: _2, account: c2, profile: t10 });
              let e13 = { ...c2, userId: _2.id };
              return { session: b2, user: _2, isNewUser: v2, account: e13 };
            }
            if (t10.email ? await f2(t10.email) : null) throw new ts("Another account already exists with the same e-mail address", { provider: c2.provider });
            _2 = await u2({ ...t10 }), await o10.createUser?.({ user: _2 }), await g2({ ...c2, userId: _2.id }), await o10.linkAccount?.({ user: _2, account: c2, profile: t10 }), b2 = S2 ? {} : await m2({ sessionToken: l2(), userId: _2.id, expires: iZ(n10.session.maxAge) });
            let e12 = { ...c2, userId: _2.id };
            return { session: b2, user: _2, isNewUser: true, account: e12 };
          }
        }
        let E2 = await h2({ providerAccountId: c2.providerAccountId, provider: c2.provider });
        if (E2) {
          if (_2) {
            if (E2.id === _2.id) return { session: b2, user: _2, isNewUser: v2 };
            throw new e0("The account is already associated with another user", { provider: c2.provider });
          }
          return { session: b2 = S2 ? {} : await m2({ sessionToken: l2(), userId: E2.id, expires: iZ(n10.session.maxAge) }), user: E2, isNewUser: v2 };
        }
        {
          let { provider: e11 } = n10, { type: r11, provider: i11, providerAccountId: a11, userId: s3, ...d3 } = c2;
          if (c2 = Object.assign(e11.account(d3) ?? {}, { providerAccountId: a11, provider: i11, type: r11, userId: s3 }), _2) return await g2({ ...c2, userId: _2.id }), await o10.linkAccount?.({ user: _2, account: c2, profile: t10 }), { session: b2, user: _2, isNewUser: v2 };
          let p3 = t10.email ? await f2(t10.email) : null;
          if (p3) {
            let e12 = n10.provider;
            if (e12?.allowDangerousEmailAccountLinking) _2 = p3, v2 = false;
            else throw new e0("Another account already exists with the same e-mail address", { provider: c2.provider });
          } else _2 = await u2({ ...t10, emailVerified: null }), v2 = true;
          return await o10.createUser?.({ user: _2 }), await g2({ ...c2, userId: _2.id }), await o10.linkAccount?.({ user: _2, account: c2, profile: t10 }), { session: b2 = S2 ? {} : await m2({ sessionToken: l2(), userId: _2.id, expires: iZ(n10.session.maxAge) }), user: _2, isNewUser: v2 };
        }
      }
      function i1(e10, t10) {
        if (null == e10) return false;
        try {
          return e10 instanceof t10 || Object.getPrototypeOf(e10)[Symbol.toStringTag] === t10.prototype[Symbol.toStringTag];
        } catch {
          return false;
        }
      }
      "undefined" != typeof navigator && navigator.userAgent?.startsWith?.("Mozilla/5.0 ") || (a = "oauth4webapi/v3.8.5");
      let i2 = "ERR_INVALID_ARG_VALUE", i5 = "ERR_INVALID_ARG_TYPE";
      function i3(e10, t10, r10) {
        let n10 = TypeError(e10, { cause: r10 });
        return Object.assign(n10, { code: t10 }), n10;
      }
      let i6 = Symbol(), i4 = Symbol(), i8 = Symbol(), i9 = Symbol(), i7 = Symbol(), ae = Symbol(), at = Symbol(), ar = new TextEncoder(), an = new TextDecoder();
      function ai(e10) {
        return "string" == typeof e10 ? ar.encode(e10) : an.decode(e10);
      }
      function aa(e10) {
        return "string" == typeof e10 ? s(e10) : o(e10);
      }
      Uint8Array.prototype.toBase64 ? o = (e10) => (e10 instanceof ArrayBuffer && (e10 = new Uint8Array(e10)), e10.toBase64({ alphabet: "base64url", omitPadding: true })) : o = (e10) => {
        e10 instanceof ArrayBuffer && (e10 = new Uint8Array(e10));
        let t10 = [];
        for (let r10 = 0; r10 < e10.byteLength; r10 += 32768) t10.push(String.fromCharCode.apply(null, e10.subarray(r10, r10 + 32768)));
        return btoa(t10.join("")).replace(/=/g, "").replace(/\+/g, "-").replace(/\//g, "_");
      }, Uint8Array.fromBase64 ? s = (e10) => {
        try {
          return Uint8Array.fromBase64(e10, { alphabet: "base64url" });
        } catch (e11) {
          throw i3("The input to be decoded is not correctly encoded.", i2, e11);
        }
      } : s = (e10) => {
        try {
          let t10 = atob(e10.replace(/-/g, "+").replace(/_/g, "/").replace(/\s/g, "")), r10 = new Uint8Array(t10.length);
          for (let e11 = 0; e11 < t10.length; e11++) r10[e11] = t10.charCodeAt(e11);
          return r10;
        } catch (e11) {
          throw i3("The input to be decoded is not correctly encoded.", i2, e11);
        }
      };
      class ao extends Error {
        code;
        constructor(e10, t10) {
          super(e10, t10), this.name = this.constructor.name, this.code = od, Error.captureStackTrace?.(this, this.constructor);
        }
      }
      class as extends Error {
        code;
        constructor(e10, t10) {
          super(e10, t10), this.name = this.constructor.name, t10?.code && (this.code = t10?.code), Error.captureStackTrace?.(this, this.constructor);
        }
      }
      function al(e10, t10, r10) {
        return new as(e10, { code: t10, cause: r10 });
      }
      function ac(e10) {
        return !(null === e10 || "object" != typeof e10 || Array.isArray(e10));
      }
      function au(e10) {
        i1(e10, Headers) && (e10 = Object.fromEntries(e10.entries()));
        let t10 = new Headers(e10 ?? {});
        if (a && !t10.has("user-agent") && t10.set("user-agent", a), t10.has("authorization")) throw i3('"options.headers" must not include the "authorization" header name', i2);
        return t10;
      }
      function ad(e10, t10) {
        if (void 0 !== t10) {
          if ("function" == typeof t10 && (t10 = t10(e10.href)), !(t10 instanceof AbortSignal)) throw i3('"options.signal" must return or be an instance of AbortSignal', i5);
          return t10;
        }
      }
      function ap(e10) {
        return e10.includes("//") ? e10.replace("//", "/") : e10;
      }
      async function ah(e10, t10, r10, n10) {
        if (!(e10 instanceof URL)) throw i3(`"${t10}" must be an instance of URL`, i5);
        aR(e10, n10?.[i6] !== true);
        let i10 = r10(new URL(e10.href)), a10 = au(n10?.headers);
        return a10.set("accept", "application/json"), (n10?.[i9] || fetch)(i10.href, { body: void 0, headers: Object.fromEntries(a10.entries()), method: "GET", redirect: "manual", signal: ad(i10, n10?.signal) });
      }
      async function af(e10, t10) {
        return ah(e10, "issuerIdentifier", (e11) => {
          switch (t10?.algorithm) {
            case void 0:
            case "oidc":
              e11.pathname = ap(`${e11.pathname}/.well-known/openid-configuration`);
              break;
            case "oauth2":
              !function(e12, t11, r10 = false) {
                "/" === e12.pathname ? e12.pathname = t11 : e12.pathname = ap(`${t11}/${r10 ? e12.pathname : e12.pathname.replace(/(\/)$/, "")}`);
              }(e11, ".well-known/oauth-authorization-server");
              break;
            default:
              throw i3('"options.algorithm" must be "oidc" (default), or "oauth2"', i2);
          }
          return e11;
        }, t10);
      }
      function ag(e10, t10, r10, n10, i10) {
        try {
          if ("number" != typeof e10 || !Number.isFinite(e10)) throw i3(`${r10} must be a number`, i5, i10);
          if (e10 > 0) return;
          if (t10) {
            if (0 !== e10) throw i3(`${r10} must be a non-negative number`, i2, i10);
            return;
          }
          throw i3(`${r10} must be a positive number`, i2, i10);
        } catch (e11) {
          if (n10) throw al(e11.message, n10, i10);
          throw e11;
        }
      }
      function am(e10, t10, r10, n10) {
        try {
          if ("string" != typeof e10) throw i3(`${t10} must be a string`, i5, n10);
          if (0 === e10.length) throw i3(`${t10} must not be empty`, i2, n10);
        } catch (e11) {
          if (r10) throw al(e11.message, r10, n10);
          throw e11;
        }
      }
      async function ay(e10, t10) {
        if (!(e10 instanceof URL) && e10 !== oq) throw i3('"expectedIssuerIdentifier" must be an instance of URL', i5);
        if (!i1(t10, Response)) throw i3('"response" must be an instance of Response', i5);
        if (200 !== t10.status) throw al('"response" is not a conform Authorization Server Metadata response (unexpected HTTP status code)', oy, t10);
        ox(t10);
        let r10 = await oL(t10);
        if (am(r10.issuer, '"response" body "issuer" property', og, { body: r10 }), e10 !== oq && new URL(r10.issuer).href !== e10.href) throw al('"response" body "issuer" property does not match the expected value', oS, { expected: e10.href, body: r10, attribute: "issuer" });
        return r10;
      }
      function aw(e10) {
        !function(e11, t10) {
          if (aQ(e11) !== t10) throw ab(e11, t10);
        }(e10, "application/json");
      }
      function ab(e10, ...t10) {
        let r10 = '"response" content-type must be ';
        if (t10.length > 2) {
          let e11 = t10.pop();
          r10 += `${t10.join(", ")}, or ${e11}`;
        } else 2 === t10.length ? r10 += `${t10[0]} or ${t10[1]}` : r10 += t10[0];
        return al(r10, om, e10);
      }
      function a_() {
        return aa(crypto.getRandomValues(new Uint8Array(32)));
      }
      async function av(e10) {
        return am(e10, "codeVerifier"), aa(await crypto.subtle.digest("SHA-256", ai(e10)));
      }
      function aS(e10) {
        let t10 = e10?.[i4];
        return "number" == typeof t10 && Number.isFinite(t10) ? t10 : 0;
      }
      function aE(e10) {
        let t10 = e10?.[i8];
        return "number" == typeof t10 && Number.isFinite(t10) && -1 !== Math.sign(t10) ? t10 : 30;
      }
      function aA() {
        return Math.floor(Date.now() / 1e3);
      }
      function ak(e10) {
        if ("object" != typeof e10 || null === e10) throw i3('"as" must be an object', i5);
        am(e10.issuer, '"as.issuer"');
      }
      function ax(e10) {
        if ("object" != typeof e10 || null === e10) throw i3('"client" must be an object', i5);
        am(e10.client_id, '"client.client_id"');
      }
      function aP(e10, t10) {
        let r10 = aA() + aS(t10);
        return { jti: a_(), aud: e10.issuer, exp: r10 + 60, iat: r10, nbf: r10, iss: t10.client_id, sub: t10.client_id };
      }
      async function aT(e10, t10, r10) {
        if (!r10.usages.includes("sign")) throw i3('CryptoKey instances used for signing assertions must include "sign" in their "usages"', i2);
        let n10 = `${aa(ai(JSON.stringify(e10)))}.${aa(ai(JSON.stringify(t10)))}`, i10 = aa(await crypto.subtle.sign(oO(r10), r10, ai(n10)));
        return `${n10}.${i10}`;
      }
      async function aC(e10, t10) {
        let { kty: r10, e: n10, n: i10, x: a10, y: o10, crv: s2, pub: c2 } = await crypto.subtle.exportKey("jwk", e10), u2 = { kty: r10, e: n10, n: i10, x: a10, y: o10, crv: s2, pub: c2 };
        return "AKP" === r10 && (u2.alg = t10), l.set(e10, u2), u2;
      }
      let aO = URL.parse ? (e10, t10) => URL.parse(e10, t10) : (e10, t10) => {
        try {
          return new URL(e10, t10);
        } catch {
          return null;
        }
      };
      function aR(e10, t10) {
        if (t10 && "https:" !== e10.protocol) throw al("only requests to HTTPS are allowed", ow, e10);
        if ("https:" !== e10.protocol && "http:" !== e10.protocol) throw al("only HTTP and HTTPS requests are allowed", ob, e10);
      }
      function aI(e10, t10, r10, n10) {
        let i10;
        if ("string" != typeof e10 || !(i10 = aO(e10))) throw al(`authorization server metadata does not contain a valid ${r10 ? `"as.mtls_endpoint_aliases.${t10}"` : `"as.${t10}"`}`, void 0 === e10 ? oA : ok, { attribute: r10 ? `mtls_endpoint_aliases.${t10}` : t10 });
        return aR(i10, n10), i10;
      }
      function aN(e10, t10, r10, n10) {
        return r10 && e10.mtls_endpoint_aliases && t10 in e10.mtls_endpoint_aliases ? aI(e10.mtls_endpoint_aliases[t10], t10, r10, n10) : aI(e10[t10], t10, r10, n10);
      }
      class a$ extends Error {
        cause;
        code;
        error;
        status;
        error_description;
        response;
        constructor(e10, t10) {
          super(e10, t10), this.name = this.constructor.name, this.code = ou, this.cause = t10.cause, this.error = t10.cause.error, this.status = t10.response.status, this.error_description = t10.cause.error_description, Object.defineProperty(this, "response", { enumerable: false, value: t10.response }), Error.captureStackTrace?.(this, this.constructor);
        }
      }
      class aU extends Error {
        cause;
        code;
        error;
        error_description;
        constructor(e10, t10) {
          super(e10, t10), this.name = this.constructor.name, this.code = op, this.cause = t10.cause, this.error = t10.cause.get("error"), this.error_description = t10.cause.get("error_description") ?? void 0, Error.captureStackTrace?.(this, this.constructor);
        }
      }
      class aD extends Error {
        cause;
        code;
        response;
        status;
        constructor(e10, t10) {
          super(e10, t10), this.name = this.constructor.name, this.code = oc, this.cause = t10.cause, this.status = t10.response.status, this.response = t10.response, Object.defineProperty(this, "response", { enumerable: false }), Error.captureStackTrace?.(this, this.constructor);
        }
      }
      let aM = "[a-zA-Z0-9!#$%&\\'\\*\\+\\-\\.\\^_`\\|~]+", aj = RegExp("^[,\\s]*(" + aM + ")"), aL = RegExp("^[,\\s]*(" + aM + ')\\s*=\\s*"((?:[^"\\\\]|\\\\[\\s\\S])*)"[,\\s]*(.*)'), aq = RegExp("^[,\\s]*(" + aM + ")\\s*=\\s*(" + aM + ")[,\\s]*(.*)"), aH = RegExp("^([a-zA-Z0-9\\-\\._\\~\\+\\/]+={0,2})(?:$|[,\\s])(.*)");
      async function aV(e10) {
        if (e10.status > 399 && e10.status < 500) {
          ox(e10), aw(e10);
          try {
            let t10 = await e10.clone().json();
            if (ac(t10) && "string" == typeof t10.error && t10.error.length) return t10;
          } catch {
          }
        }
      }
      async function aF(e10, t10, r10) {
        if (e10.status !== t10) {
          let t11;
          if (a3(e10), t11 = await aV(e10)) throw await e10.body?.cancel(), new a$("server responded with an error in the response body", { cause: t11, response: e10 });
          throw al(`"response" is not a conform ${r10} response (unexpected HTTP status code)`, oy, e10);
        }
      }
      function aW(e10) {
        if (!a7.has(e10)) throw i3('"options.DPoP" is not a valid DPoPHandle', i2);
      }
      async function aB(e10, t10, r10, n10, i10, a10) {
        if (am(e10, '"accessToken"'), !(r10 instanceof URL)) throw i3('"url" must be an instance of URL', i5);
        aR(r10, a10?.[i6] !== true), n10 = au(n10), a10?.DPoP && (aW(a10.DPoP), await a10.DPoP.addProof(r10, n10, t10.toUpperCase(), e10)), n10.set("authorization", `${n10.has("dpop") ? "DPoP" : "Bearer"} ${e10}`);
        let o10 = await (a10?.[i9] || fetch)(r10.href, { duplex: i1(i10, ReadableStream) ? "half" : void 0, body: i10, headers: Object.fromEntries(n10.entries()), method: t10, redirect: "manual", signal: ad(r10, a10?.signal) });
        return a10?.DPoP?.cacheNonce(o10, r10), o10;
      }
      async function aK(e10, t10, r10, n10) {
        ak(e10), ax(t10);
        let i10 = aN(e10, "userinfo_endpoint", t10.use_mtls_endpoint_aliases, n10?.[i6] !== true), a10 = au(n10?.headers);
        return t10.userinfo_signed_response_alg ? a10.set("accept", "application/jwt") : (a10.set("accept", "application/json"), a10.append("accept", "application/jwt")), aB(r10, "GET", i10, a10, null, { ...n10, [i4]: aS(t10) });
      }
      function aJ(e10, t10, r10, n10) {
        (c ||= /* @__PURE__ */ new WeakMap()).set(e10, { jwks: t10, uat: r10, get age() {
          return aA() - this.uat;
        } }), n10 && Object.assign(n10, { jwks: structuredClone(t10), uat: r10 });
      }
      function aG(e10, t10) {
        c?.delete(e10), delete t10?.jwks, delete t10?.uat;
      }
      let az = Symbol();
      function aQ(e10) {
        return e10.headers.get("content-type")?.split(";")[0];
      }
      async function aX(e10, t10, r10, n10, i10) {
        let a10;
        if (ak(e10), ax(t10), !i1(n10, Response)) throw i3('"response" must be an instance of Response', i5);
        if (a3(n10), 200 !== n10.status) throw al('"response" is not a conform UserInfo Endpoint response (unexpected HTTP status code)', oy, n10);
        if (ox(n10), "application/jwt" === aQ(n10)) {
          let { claims: r11, jwt: o10 } = await oR(await n10.text(), o$.bind(void 0, t10.userinfo_signed_response_alg, e10.userinfo_signing_alg_values_supported, void 0), aS(t10), aE(t10), i10?.[ae]).then(a6.bind(void 0, t10.client_id)).then(a8.bind(void 0, e10));
          a1.set(n10, o10), a10 = r11;
        } else {
          if (t10.userinfo_signed_response_alg) throw al("JWT UserInfo Response expected", oh, n10);
          a10 = await oL(n10);
        }
        if (am(a10.sub, '"response" body "sub" property', og, { body: a10 }), r10 === az) ;
        else if (am(r10, '"expectedSubject"'), a10.sub !== r10) throw al('unexpected "response" body "sub" property value', oS, { expected: r10, body: a10, attribute: "sub" });
        return a10;
      }
      async function aY(e10, t10, r10, n10, i10, a10, o10) {
        return await r10(e10, t10, i10, a10), a10.set("content-type", "application/x-www-form-urlencoded;charset=UTF-8"), (o10?.[i9] || fetch)(n10.href, { body: i10, headers: Object.fromEntries(a10.entries()), method: "POST", redirect: "manual", signal: ad(n10, o10?.signal) });
      }
      async function aZ(e10, t10, r10, n10, i10, a10) {
        let o10 = aN(e10, "token_endpoint", t10.use_mtls_endpoint_aliases, a10?.[i6] !== true);
        i10.set("grant_type", n10);
        let s2 = au(a10?.headers);
        s2.set("accept", "application/json"), a10?.DPoP !== void 0 && (aW(a10.DPoP), await a10.DPoP.addProof(o10, s2, "POST"));
        let l2 = await aY(e10, t10, r10, o10, i10, s2, a10);
        return a10?.DPoP?.cacheNonce(l2, o10), l2;
      }
      let a0 = /* @__PURE__ */ new WeakMap(), a1 = /* @__PURE__ */ new WeakMap();
      function a2(e10) {
        if (!e10.id_token) return;
        let t10 = a0.get(e10);
        if (!t10) throw i3('"ref" was already garbage collected or did not resolve from the proper sources', i2);
        return t10;
      }
      async function a5(e10, t10, r10, n10, i10, a10) {
        if (ak(e10), ax(t10), !i1(r10, Response)) throw i3('"response" must be an instance of Response', i5);
        await aF(r10, 200, "Token Endpoint"), ox(r10);
        let o10 = await oL(r10);
        if (am(o10.access_token, '"response" body "access_token" property', og, { body: o10 }), am(o10.token_type, '"response" body "token_type" property', og, { body: o10 }), o10.token_type = o10.token_type.toLowerCase(), void 0 !== o10.expires_in) {
          let e11 = "number" != typeof o10.expires_in ? parseFloat(o10.expires_in) : o10.expires_in;
          ag(e11, true, '"response" body "expires_in" property', og, { body: o10 }), o10.expires_in = e11;
        }
        if (void 0 !== o10.refresh_token && am(o10.refresh_token, '"response" body "refresh_token" property', og, { body: o10 }), void 0 !== o10.scope && "string" != typeof o10.scope) throw al('"response" body "scope" property must be a string', og, { body: o10 });
        if (void 0 !== o10.id_token) {
          am(o10.id_token, '"response" body "id_token" property', og, { body: o10 });
          let a11 = ["aud", "exp", "iat", "iss", "sub"];
          true === t10.require_auth_time && a11.push("auth_time"), void 0 !== t10.default_max_age && (ag(t10.default_max_age, true, '"client.default_max_age"'), a11.push("auth_time")), n10?.length && a11.push(...n10);
          let { claims: s2, jwt: l2 } = await oR(o10.id_token, o$.bind(void 0, t10.id_token_signed_response_alg, e10.id_token_signing_alg_values_supported, "RS256"), aS(t10), aE(t10), i10).then(on.bind(void 0, a11)).then(a9.bind(void 0, e10)).then(a4.bind(void 0, t10.client_id));
          if (Array.isArray(s2.aud) && 1 !== s2.aud.length) {
            if (void 0 === s2.azp) throw al('ID Token "aud" (audience) claim includes additional untrusted audiences', ov, { claims: s2, claim: "aud" });
            if (s2.azp !== t10.client_id) throw al('unexpected ID Token "azp" (authorized party) claim value', ov, { expected: t10.client_id, claims: s2, claim: "azp" });
          }
          void 0 !== s2.auth_time && ag(s2.auth_time, true, 'ID Token "auth_time" (authentication time)', og, { claims: s2 }), a1.set(r10, l2), a0.set(o10, s2);
        }
        if (a10?.[o10.token_type] !== void 0) a10[o10.token_type](r10, o10);
        else if ("dpop" !== o10.token_type && "bearer" !== o10.token_type) throw new ao("unsupported `token_type` value", { cause: { body: o10 } });
        return o10;
      }
      function a3(e10) {
        let t10;
        if (t10 = function(e11) {
          if (!i1(e11, Response)) throw i3('"response" must be an instance of Response', i5);
          let t11 = e11.headers.get("www-authenticate");
          if (null === t11) return;
          let r10 = [], n10 = t11;
          for (; n10; ) {
            let e12, t12 = n10.match(aj), i10 = t12?.["1"].toLowerCase();
            if (!i10) return;
            let a10 = n10.substring(t12[0].length);
            if (a10 && !a10.match(/^[\s,]/)) return;
            let o10 = a10.match(/^\s+(.*)$/), s2 = !!o10;
            n10 = o10 ? o10[1] : void 0;
            let l2 = {};
            if (s2) for (; n10; ) {
              let r11, i11;
              if (t12 = n10.match(aL)) {
                if ([, r11, i11, n10] = t12, i11.includes("\\")) try {
                  i11 = JSON.parse(`"${i11}"`);
                } catch {
                }
                l2[r11.toLowerCase()] = i11;
                continue;
              }
              if (t12 = n10.match(aq)) {
                [, r11, i11, n10] = t12, l2[r11.toLowerCase()] = i11;
                continue;
              }
              if (t12 = n10.match(aH)) {
                if (Object.keys(l2).length) break;
                [, e12, n10] = t12;
                break;
              }
              return;
            }
            else n10 = a10 || void 0;
            let c2 = { scheme: i10, parameters: l2 };
            e12 && (c2.token68 = e12), r10.push(c2);
          }
          if (r10.length) return r10;
        }(e10)) throw new aD("server responded with a challenge in the WWW-Authenticate HTTP Header", { cause: t10, response: e10 });
      }
      function a6(e10, t10) {
        return void 0 !== t10.claims.aud ? a4(e10, t10) : t10;
      }
      function a4(e10, t10) {
        if (Array.isArray(t10.claims.aud)) {
          if (!t10.claims.aud.includes(e10)) throw al('unexpected JWT "aud" (audience) claim value', ov, { expected: e10, claims: t10.claims, claim: "aud" });
        } else if (t10.claims.aud !== e10) throw al('unexpected JWT "aud" (audience) claim value', ov, { expected: e10, claims: t10.claims, claim: "aud" });
        return t10;
      }
      function a8(e10, t10) {
        return void 0 !== t10.claims.iss ? a9(e10, t10) : t10;
      }
      function a9(e10, t10) {
        let r10 = e10[oH]?.(t10) ?? e10.issuer;
        if (t10.claims.iss !== r10) throw al('unexpected JWT "iss" (issuer) claim value', ov, { expected: r10, claims: t10.claims, claim: "iss" });
        return t10;
      }
      let a7 = /* @__PURE__ */ new WeakSet(), oe = Symbol();
      async function ot(e10, t10, r10, n10, i10, a10, o10) {
        if (ak(e10), ax(t10), !a7.has(n10)) throw i3('"callbackParameters" must be an instance of URLSearchParams obtained from "validateAuthResponse()", or "validateJwtAuthResponse()', i2);
        am(i10, '"redirectUri"');
        let s2 = oU(n10, "code");
        if (!s2) throw al('no authorization code in "callbackParameters"', og);
        let l2 = new URLSearchParams(o10?.additionalParameters);
        return l2.set("redirect_uri", i10), l2.set("code", s2), a10 !== oe && (am(a10, '"codeVerifier"'), l2.set("code_verifier", a10)), aZ(e10, t10, r10, "authorization_code", l2, o10);
      }
      let or = { aud: "audience", c_hash: "code hash", client_id: "client id", exp: "expiration time", iat: "issued at", iss: "issuer", jti: "jwt id", nonce: "nonce", s_hash: "state hash", sub: "subject", ath: "access token hash", htm: "http method", htu: "http uri", cnf: "confirmation", auth_time: "authentication time" };
      function on(e10, t10) {
        for (let r10 of e10) if (void 0 === t10.claims[r10]) throw al(`JWT "${r10}" (${or[r10]}) claim missing`, og, { claims: t10.claims });
        return t10;
      }
      let oi = Symbol(), oa = Symbol();
      async function oo(e10, t10, r10, n10) {
        return "string" == typeof n10?.expectedNonce || "number" == typeof n10?.maxAge || n10?.requireIdToken ? os(e10, t10, r10, n10.expectedNonce, n10.maxAge, n10[ae], n10.recognizedTokenTypes) : ol(e10, t10, r10, n10?.[ae], n10?.recognizedTokenTypes);
      }
      async function os(e10, t10, r10, n10, i10, a10, o10) {
        let s2 = [];
        switch (n10) {
          case void 0:
            n10 = oi;
            break;
          case oi:
            break;
          default:
            am(n10, '"expectedNonce" argument'), s2.push("nonce");
        }
        switch (i10 ??= t10.default_max_age) {
          case void 0:
            i10 = oa;
            break;
          case oa:
            break;
          default:
            ag(i10, true, '"maxAge" argument'), s2.push("auth_time");
        }
        let l2 = await a5(e10, t10, r10, s2, a10, o10);
        am(l2.id_token, '"response" body "id_token" property', og, { body: l2 });
        let c2 = a2(l2);
        if (i10 !== oa) {
          let e11 = aA() + aS(t10), r11 = aE(t10);
          if (c2.auth_time + i10 < e11 - r11) throw al("too much time has elapsed since the last End-User authentication", o_, { claims: c2, now: e11, tolerance: r11, claim: "auth_time" });
        }
        if (n10 === oi) {
          if (void 0 !== c2.nonce) throw al('unexpected ID Token "nonce" claim value', ov, { expected: void 0, claims: c2, claim: "nonce" });
        } else if (c2.nonce !== n10) throw al('unexpected ID Token "nonce" claim value', ov, { expected: n10, claims: c2, claim: "nonce" });
        return l2;
      }
      async function ol(e10, t10, r10, n10, i10) {
        let a10 = await a5(e10, t10, r10, void 0, n10, i10), o10 = a2(a10);
        if (o10) {
          if (void 0 !== t10.default_max_age) {
            ag(t10.default_max_age, true, '"client.default_max_age"');
            let e11 = aA() + aS(t10), r11 = aE(t10);
            if (o10.auth_time + t10.default_max_age < e11 - r11) throw al("too much time has elapsed since the last End-User authentication", o_, { claims: o10, now: e11, tolerance: r11, claim: "auth_time" });
          }
          if (void 0 !== o10.nonce) throw al('unexpected ID Token "nonce" claim value', ov, { expected: void 0, claims: o10, claim: "nonce" });
        }
        return a10;
      }
      let oc = "OAUTH_WWW_AUTHENTICATE_CHALLENGE", ou = "OAUTH_RESPONSE_BODY_ERROR", od = "OAUTH_UNSUPPORTED_OPERATION", op = "OAUTH_AUTHORIZATION_RESPONSE_ERROR", oh = "OAUTH_JWT_USERINFO_EXPECTED", of = "OAUTH_PARSE_ERROR", og = "OAUTH_INVALID_RESPONSE", om = "OAUTH_RESPONSE_IS_NOT_JSON", oy = "OAUTH_RESPONSE_IS_NOT_CONFORM", ow = "OAUTH_HTTP_REQUEST_FORBIDDEN", ob = "OAUTH_REQUEST_PROTOCOL_FORBIDDEN", o_ = "OAUTH_JWT_TIMESTAMP_CHECK_FAILED", ov = "OAUTH_JWT_CLAIM_COMPARISON_FAILED", oS = "OAUTH_JSON_ATTRIBUTE_COMPARISON_FAILED", oE = "OAUTH_KEY_SELECTION_FAILED", oA = "OAUTH_MISSING_SERVER_METADATA", ok = "OAUTH_INVALID_SERVER_METADATA";
      function ox(e10) {
        if (e10.bodyUsed) throw i3('"response" body has been used already', i2);
      }
      async function oP(e10, t10) {
        ak(e10);
        let r10 = aN(e10, "jwks_uri", false, t10?.[i6] !== true), n10 = au(t10?.headers);
        return n10.set("accept", "application/json"), n10.append("accept", "application/jwk-set+json"), (t10?.[i9] || fetch)(r10.href, { body: void 0, headers: Object.fromEntries(n10.entries()), method: "GET", redirect: "manual", signal: ad(r10, t10?.signal) });
      }
      async function oT(e10) {
        if (!i1(e10, Response)) throw i3('"response" must be an instance of Response', i5);
        if (200 !== e10.status) throw al('"response" is not a conform JSON Web Key Set response (unexpected HTTP status code)', oy, e10);
        ox(e10);
        let t10 = await oL(e10, (e11) => function(e12, ...t11) {
          if (!t11.includes(aQ(e12))) throw ab(e12, ...t11);
        }(e11, "application/json", "application/jwk-set+json"));
        if (!Array.isArray(t10.keys)) throw al('"response" body "keys" property must be an array', og, { body: t10 });
        if (!Array.prototype.every.call(t10.keys, ac)) throw al('"response" body "keys" property members must be JWK formatted objects', og, { body: t10 });
        return t10;
      }
      function oC(e10) {
        let { algorithm: t10 } = e10;
        if ("number" != typeof t10.modulusLength || t10.modulusLength < 2048) throw new ao(`unsupported ${t10.name} modulusLength`, { cause: e10 });
      }
      function oO(e10) {
        switch (e10.algorithm.name) {
          case "ECDSA":
            return { name: e10.algorithm.name, hash: function(e11) {
              let { algorithm: t10 } = e11;
              switch (t10.namedCurve) {
                case "P-256":
                  return "SHA-256";
                case "P-384":
                  return "SHA-384";
                case "P-521":
                  return "SHA-512";
                default:
                  throw new ao("unsupported ECDSA namedCurve", { cause: e11 });
              }
            }(e10) };
          case "RSA-PSS":
            switch (oC(e10), e10.algorithm.hash.name) {
              case "SHA-256":
              case "SHA-384":
              case "SHA-512":
                return { name: e10.algorithm.name, saltLength: parseInt(e10.algorithm.hash.name.slice(-3), 10) >> 3 };
              default:
                throw new ao("unsupported RSA-PSS hash name", { cause: e10 });
            }
          case "RSASSA-PKCS1-v1_5":
            return oC(e10), e10.algorithm.name;
          case "ML-DSA-44":
          case "ML-DSA-65":
          case "ML-DSA-87":
          case "Ed25519":
            return e10.algorithm.name;
        }
        throw new ao("unsupported CryptoKey algorithm name", { cause: e10 });
      }
      async function oR(e10, t10, r10, n10, i10) {
        let a10, o10, { 0: s2, 1: l2, length: c2 } = e10.split(".");
        if (5 === c2) {
          if (void 0 !== i10) e10 = await i10(e10), { 0: s2, 1: l2, length: c2 } = e10.split(".");
          else throw new ao("JWE decryption is not configured", { cause: e10 });
        }
        if (3 !== c2) throw al("Invalid JWT", og, e10);
        try {
          a10 = JSON.parse(ai(aa(s2)));
        } catch (e11) {
          throw al("failed to parse JWT Header body as base64url encoded JSON", of, e11);
        }
        if (!ac(a10)) throw al("JWT Header must be a top level object", og, e10);
        if (t10(a10), void 0 !== a10.crit) throw new ao('no JWT "crit" header parameter extensions are supported', { cause: { header: a10 } });
        try {
          o10 = JSON.parse(ai(aa(l2)));
        } catch (e11) {
          throw al("failed to parse JWT Payload body as base64url encoded JSON", of, e11);
        }
        if (!ac(o10)) throw al("JWT Payload must be a top level object", og, e10);
        let u2 = aA() + r10;
        if (void 0 !== o10.exp) {
          if ("number" != typeof o10.exp) throw al('unexpected JWT "exp" (expiration time) claim type', og, { claims: o10 });
          if (o10.exp <= u2 - n10) throw al('unexpected JWT "exp" (expiration time) claim value, expiration is past current timestamp', o_, { claims: o10, now: u2, tolerance: n10, claim: "exp" });
        }
        if (void 0 !== o10.iat && "number" != typeof o10.iat) throw al('unexpected JWT "iat" (issued at) claim type', og, { claims: o10 });
        if (void 0 !== o10.iss && "string" != typeof o10.iss) throw al('unexpected JWT "iss" (issuer) claim type', og, { claims: o10 });
        if (void 0 !== o10.nbf) {
          if ("number" != typeof o10.nbf) throw al('unexpected JWT "nbf" (not before) claim type', og, { claims: o10 });
          if (o10.nbf > u2 + n10) throw al('unexpected JWT "nbf" (not before) claim value', o_, { claims: o10, now: u2, tolerance: n10, claim: "nbf" });
        }
        if (void 0 !== o10.aud && "string" != typeof o10.aud && !Array.isArray(o10.aud)) throw al('unexpected JWT "aud" (audience) claim type', og, { claims: o10 });
        return { header: a10, claims: o10, jwt: e10 };
      }
      async function oI(e10, t10, r10) {
        let n10;
        switch (t10.alg) {
          case "RS256":
          case "PS256":
          case "ES256":
            n10 = "SHA-256";
            break;
          case "RS384":
          case "PS384":
          case "ES384":
            n10 = "SHA-384";
            break;
          case "RS512":
          case "PS512":
          case "ES512":
          case "Ed25519":
          case "EdDSA":
            n10 = "SHA-512";
            break;
          case "ML-DSA-44":
          case "ML-DSA-65":
          case "ML-DSA-87":
            n10 = { name: "cSHAKE256", length: 512, outputLength: 512 };
            break;
          default:
            throw new ao(`unsupported JWS algorithm for ${r10} calculation`, { cause: { alg: t10.alg } });
        }
        let i10 = await crypto.subtle.digest(n10, ai(e10));
        return aa(i10.slice(0, i10.byteLength / 2));
      }
      async function oN(e10) {
        if (e10.bodyUsed) throw i3("form_post Request instances must contain a readable body", i2, { cause: e10 });
        return e10.text();
      }
      function o$(e10, t10, r10, n10) {
        if (void 0 !== e10) {
          if ("string" == typeof e10 ? n10.alg !== e10 : !e10.includes(n10.alg)) throw al('unexpected JWT "alg" header parameter', og, { header: n10, expected: e10, reason: "client configuration" });
          return;
        }
        if (Array.isArray(t10)) {
          if (!t10.includes(n10.alg)) throw al('unexpected JWT "alg" header parameter', og, { header: n10, expected: t10, reason: "authorization server metadata" });
          return;
        }
        if (void 0 !== r10) {
          if ("string" == typeof r10 ? n10.alg !== r10 : "function" == typeof r10 ? !r10(n10.alg) : !r10.includes(n10.alg)) throw al('unexpected JWT "alg" header parameter', og, { header: n10, expected: r10, reason: "default value" });
          return;
        }
        throw al('missing client or server configuration to verify used JWT "alg" header parameter', void 0, { client: e10, issuer: t10, fallback: r10 });
      }
      function oU(e10, t10) {
        let { 0: r10, length: n10 } = e10.getAll(t10);
        if (n10 > 1) throw al(`"${t10}" parameter must be provided only once`, og);
        return r10;
      }
      let oD = Symbol(), oM = Symbol();
      async function oj(e10, t10) {
        let { ext: r10, key_ops: n10, use: i10, ...a10 } = t10;
        return crypto.subtle.importKey("jwk", a10, function(e11) {
          switch (e11) {
            case "PS256":
            case "PS384":
            case "PS512":
              return { name: "RSA-PSS", hash: `SHA-${e11.slice(-3)}` };
            case "RS256":
            case "RS384":
            case "RS512":
              return { name: "RSASSA-PKCS1-v1_5", hash: `SHA-${e11.slice(-3)}` };
            case "ES256":
            case "ES384":
              return { name: "ECDSA", namedCurve: `P-${e11.slice(-3)}` };
            case "ES512":
              return { name: "ECDSA", namedCurve: "P-521" };
            case "EdDSA":
              return "Ed25519";
            case "Ed25519":
            case "ML-DSA-44":
            case "ML-DSA-65":
            case "ML-DSA-87":
              return e11;
            default:
              throw new ao("unsupported JWS algorithm", { cause: { alg: e11 } });
          }
        }(e10), true, ["verify"]);
      }
      async function oL(e10, t10 = aw) {
        let r10;
        try {
          r10 = await e10.json();
        } catch (r11) {
          throw t10(e10), al('failed to parse "response" body as JSON', of, r11);
        }
        if (!ac(r10)) throw al('"response" body must be a top level object', og, { body: r10 });
        return r10;
      }
      let oq = Symbol(), oH = Symbol();
      async function oV(e10, t10, r10) {
        let { cookies: n10, logger: i10 } = r10, a10 = n10[e10], o10 = /* @__PURE__ */ new Date();
        o10.setTime(o10.getTime() + 9e5), i10.debug(`CREATE_${e10.toUpperCase()}`, { name: a10.name, payload: t10, COOKIE_TTL: 900, expires: o10 });
        let s2 = await ns({ ...r10.jwt, maxAge: 900, token: { value: t10 }, salt: a10.name }), l2 = { ...a10.options, expires: o10 };
        return { name: a10.name, value: s2, options: l2 };
      }
      async function oF(e10, t10, r10) {
        try {
          let { logger: n10, cookies: i10, jwt: a10 } = r10;
          if (n10.debug(`PARSE_${e10.toUpperCase()}`, { cookie: t10 }), !t10) throw new eG(`${e10} cookie was missing`);
          let o10 = await nl({ ...a10, token: t10, salt: i10[e10].name });
          if (o10?.value) return o10.value;
          throw Error("Invalid cookie");
        } catch (t11) {
          throw new eG(`${e10} value could not be parsed`, { cause: t11 });
        }
      }
      function oW(e10, t10, r10) {
        let { logger: n10, cookies: i10 } = t10, a10 = i10[e10];
        n10.debug(`CLEAR_${e10.toUpperCase()}`, { cookie: a10 }), r10.push({ name: a10.name, value: "", options: { ...i10[e10].options, maxAge: 0 } });
      }
      function oB(e10, t10) {
        return async function(r10, n10, i10) {
          let { provider: a10, logger: o10 } = i10;
          if (!a10?.checks?.includes(e10)) return;
          let s2 = r10?.[i10.cookies[t10].name];
          o10.debug(`USE_${t10.toUpperCase()}`, { value: s2 });
          let l2 = await oF(t10, s2, i10);
          return oW(t10, i10, n10), l2;
        };
      }
      let oK = { async create(e10) {
        let t10 = a_(), r10 = await av(t10);
        return { cookie: await oV("pkceCodeVerifier", t10, e10), value: r10 };
      }, use: oB("pkce", "pkceCodeVerifier") }, oJ = "encodedState", oG = { async create(e10, t10) {
        let { provider: r10 } = e10;
        if (!r10.checks.includes("state")) {
          if (t10) throw new eG("State data was provided but the provider is not configured to use state");
          return;
        }
        let n10 = { origin: t10, random: a_() }, i10 = await ns({ secret: e10.jwt.secret, token: n10, salt: oJ, maxAge: 900 });
        return { cookie: await oV("state", i10, e10), value: i10 };
      }, use: oB("state", "state"), async decode(e10, t10) {
        try {
          t10.logger.debug("DECODE_STATE", { state: e10 });
          let r10 = await nl({ secret: t10.jwt.secret, token: e10, salt: oJ });
          if (r10) return r10;
          throw Error("Invalid state");
        } catch (e11) {
          throw new eG("State could not be decoded", { cause: e11 });
        }
      } }, oz = { async create(e10) {
        if (!e10.provider.checks.includes("nonce")) return;
        let t10 = a_();
        return { cookie: await oV("nonce", t10, e10), value: t10 };
      }, use: oB("nonce", "nonce") }, oQ = "encodedWebauthnChallenge", oX = { create: async (e10, t10, r10) => ({ cookie: await oV("webauthnChallenge", await ns({ secret: e10.jwt.secret, token: { challenge: t10, registerData: r10 }, salt: oQ, maxAge: 900 }), e10) }), async use(e10, t10, r10) {
        let n10 = t10?.[e10.cookies.webauthnChallenge.name], i10 = await oF("webauthnChallenge", n10, e10), a10 = await nl({ secret: e10.jwt.secret, token: i10, salt: oQ });
        if (oW("webauthnChallenge", e10, r10), !a10) throw new eG("WebAuthn challenge was missing");
        return a10;
      } };
      function oY(e10) {
        return encodeURIComponent(e10).replace(/%20/g, "+");
      }
      async function oZ(e10, t10, r10) {
        let n10, i10, a10;
        let { logger: o10, provider: s2 } = r10, { token: l2, userinfo: c2 } = s2;
        if (l2?.url && "authjs.dev" !== l2.url.host || c2?.url && "authjs.dev" !== c2.url.host) n10 = { issuer: s2.issuer ?? "https://authjs.dev", token_endpoint: l2?.url.toString(), userinfo_endpoint: c2?.url.toString() };
        else {
          let e11 = new URL(s2.issuer), t11 = await af(e11, { [i6]: true, [i9]: s2[nC] });
          if (!(n10 = await ay(e11, t11)).token_endpoint) throw TypeError("TODO: Authorization server did not provide a token endpoint.");
          if (!n10.userinfo_endpoint) throw TypeError("TODO: Authorization server did not provide a userinfo endpoint.");
        }
        let u2 = { client_id: s2.clientId, ...s2.client };
        switch (u2.token_endpoint_auth_method) {
          case void 0:
          case "client_secret_basic":
            i10 = (e11, t11, r11, n11) => {
              n11.set("authorization", function(e12, t12) {
                let r12 = oY(e12), n12 = oY(t12), i11 = btoa(`${r12}:${n12}`);
                return `Basic ${i11}`;
              }(s2.clientId, s2.clientSecret));
            };
            break;
          case "client_secret_post":
            var d2;
            am(d2 = s2.clientSecret, '"clientSecret"'), i10 = (e11, t11, r11, n11) => {
              r11.set("client_id", t11.client_id), r11.set("client_secret", d2);
            };
            break;
          case "client_secret_jwt":
            i10 = function(e11, t11) {
              let r11;
              am(e11, '"clientSecret"');
              let n11 = void 0;
              return async (t12, i11, a11, o11) => {
                r11 ||= await crypto.subtle.importKey("raw", ai(e11), { hash: "SHA-256", name: "HMAC" }, false, ["sign"]);
                let s3 = { alg: "HS256" }, l3 = aP(t12, i11);
                n11?.(s3, l3);
                let c3 = `${aa(ai(JSON.stringify(s3)))}.${aa(ai(JSON.stringify(l3)))}`, u3 = await crypto.subtle.sign(r11.algorithm, r11, ai(c3));
                a11.set("client_id", i11.client_id), a11.set("client_assertion_type", "urn:ietf:params:oauth:client-assertion-type:jwt-bearer"), a11.set("client_assertion", `${c3}.${aa(new Uint8Array(u3))}`);
              };
            }(s2.clientSecret);
            break;
          case "private_key_jwt":
            i10 = function(e11, t11) {
              let { key: r11, kid: n11 } = e11 instanceof CryptoKey ? { key: e11 } : e11?.key instanceof CryptoKey ? (void 0 !== e11.kid && am(e11.kid, '"kid"'), { key: e11.key, kid: e11.kid }) : {};
              return function(e12, t12) {
                if (function(e13, t13) {
                  if (!(e13 instanceof CryptoKey)) throw i3(`${t13} must be a CryptoKey`, i5);
                }(e12, t12), "private" !== e12.type) throw i3(`${t12} must be a private CryptoKey`, i2);
              }(r11, '"clientPrivateKey.key"'), async (e12, i11, a11, o11) => {
                let s3 = { alg: function(e13) {
                  switch (e13.algorithm.name) {
                    case "RSA-PSS":
                      return function(e14) {
                        switch (e14.algorithm.hash.name) {
                          case "SHA-256":
                            return "PS256";
                          case "SHA-384":
                            return "PS384";
                          case "SHA-512":
                            return "PS512";
                          default:
                            throw new ao("unsupported RsaHashedKeyAlgorithm hash name", { cause: e14 });
                        }
                      }(e13);
                    case "RSASSA-PKCS1-v1_5":
                      return function(e14) {
                        switch (e14.algorithm.hash.name) {
                          case "SHA-256":
                            return "RS256";
                          case "SHA-384":
                            return "RS384";
                          case "SHA-512":
                            return "RS512";
                          default:
                            throw new ao("unsupported RsaHashedKeyAlgorithm hash name", { cause: e14 });
                        }
                      }(e13);
                    case "ECDSA":
                      return function(e14) {
                        switch (e14.algorithm.namedCurve) {
                          case "P-256":
                            return "ES256";
                          case "P-384":
                            return "ES384";
                          case "P-521":
                            return "ES512";
                          default:
                            throw new ao("unsupported EcKeyAlgorithm namedCurve", { cause: e14 });
                        }
                      }(e13);
                    case "Ed25519":
                    case "ML-DSA-44":
                    case "ML-DSA-65":
                    case "ML-DSA-87":
                      return e13.algorithm.name;
                    case "EdDSA":
                      return "Ed25519";
                    default:
                      throw new ao("unsupported CryptoKey algorithm name", { cause: e13 });
                  }
                }(r11), kid: n11 }, l3 = aP(e12, i11);
                t11?.[i7]?.(s3, l3), a11.set("client_id", i11.client_id), a11.set("client_assertion_type", "urn:ietf:params:oauth:client-assertion-type:jwt-bearer"), a11.set("client_assertion", await aT(s3, l3, r11));
              };
            }(s2.token.clientPrivateKey, { [i7](e11, t11) {
              t11.aud = [n10.issuer, n10.token_endpoint];
            } });
            break;
          case "none":
            i10 = (e11, t11, r11, n11) => {
              r11.set("client_id", t11.client_id);
            };
            break;
          default:
            throw Error("unsupported client authentication method");
        }
        let p2 = [], h2 = await oG.use(t10, p2, r10);
        try {
          a10 = function(e11, t11, r11, n11) {
            var i11;
            if (ak(e11), ax(t11), r11 instanceof URL && (r11 = r11.searchParams), !(r11 instanceof URLSearchParams)) throw i3('"parameters" must be an instance of URLSearchParams, or URL', i5);
            if (oU(r11, "response")) throw al('"parameters" contains a JARM response, use validateJwtAuthResponse() instead of validateAuthResponse()', og, { parameters: r11 });
            let a11 = oU(r11, "iss"), o11 = oU(r11, "state");
            if (!a11 && e11.authorization_response_iss_parameter_supported) throw al('response parameter "iss" (issuer) missing', og, { parameters: r11 });
            if (a11 && a11 !== e11.issuer) throw al('unexpected "iss" (issuer) response parameter value', og, { expected: e11.issuer, parameters: r11 });
            switch (n11) {
              case void 0:
              case oM:
                if (void 0 !== o11) throw al('unexpected "state" response parameter encountered', og, { expected: void 0, parameters: r11 });
                break;
              case oD:
                break;
              default:
                if (am(n11, '"expectedState" argument'), o11 !== n11) throw al(void 0 === o11 ? 'response parameter "state" missing' : 'unexpected "state" response parameter value', og, { expected: n11, parameters: r11 });
            }
            if (oU(r11, "error")) throw new aU("authorization response from the server is an error", { cause: r11 });
            let s3 = oU(r11, "id_token"), l3 = oU(r11, "token");
            if (void 0 !== s3 || void 0 !== l3) throw new ao("implicit and hybrid flows are not supported");
            return i11 = new URLSearchParams(r11), a7.add(i11), i11;
          }(n10, u2, new URLSearchParams(e10), s2.checks.includes("state") ? h2 : oD);
        } catch (e11) {
          if (e11 instanceof aU) {
            let t11 = { providerId: s2.id, ...Object.fromEntries(e11.cause.entries()) };
            throw o10.debug("OAuthCallbackError", t11), new e1("OAuth Provider returned an error", t11);
          }
          throw e11;
        }
        let f2 = await oK.use(t10, p2, r10), g2 = s2.callbackUrl;
        !r10.isOnRedirectProxy && s2.redirectProxyUrl && (g2 = s2.redirectProxyUrl);
        let m2 = await ot(n10, u2, i10, a10, g2, f2 ?? "decoy", { [i6]: true, [i9]: (...e11) => (s2.checks.includes("pkce") || e11[1].body.delete("code_verifier"), (s2[nC] ?? fetch)(...e11)) });
        s2.token?.conform && (m2 = await s2.token.conform(m2.clone()) ?? m2);
        let y2 = {}, w2 = "oidc" === s2.type;
        if (s2[nO]) switch (s2.id) {
          case "microsoft-entra-id":
          case "azure-ad": {
            let e11 = await m2.clone().json();
            if (e11.error) {
              let t12 = { providerId: s2.id, ...e11 };
              throw new e1(`OAuth Provider returned an error: ${e11.error}`, t12);
            }
            let { tid: t11 } = function(e12) {
              let t12, r11;
              if ("string" != typeof e12) throw new tj("JWTs must use Compact JWS serialization, JWT must be a string");
              let { 1: n11, length: i11 } = e12.split(".");
              if (5 === i11) throw new tj("Only JWTs using Compact JWS serialization can be decoded");
              if (3 !== i11) throw new tj("Invalid JWT");
              if (!n11) throw new tj("JWTs must contain a payload");
              try {
                t12 = tC(n11);
              } catch {
                throw new tj("Failed to base64url decode the payload");
              }
              try {
                r11 = JSON.parse(tE.decode(t12));
              } catch {
                throw new tj("Failed to parse the decoded payload as JSON");
              }
              if (!tK(r11)) throw new tj("Invalid JWT Claims Set");
              return r11;
            }(e11.id_token);
            if ("string" == typeof t11) {
              let e12 = n10.issuer?.match(/microsoftonline\.com\/(\w+)\/v2\.0/)?.[1] ?? "common", r11 = new URL(n10.issuer.replace(e12, t11)), i11 = await af(r11, { [i9]: s2[nC] });
              n10 = await ay(r11, i11);
            }
          }
        }
        let b2 = await oo(n10, u2, m2, { expectedNonce: await oz.use(t10, p2, r10), requireIdToken: w2 });
        if (w2) {
          let t11 = a2(b2);
          if (y2 = t11, s2[nO] && "apple" === s2.id) try {
            y2.user = JSON.parse(e10?.user);
          } catch {
          }
          if (false === s2.idToken) {
            let e11 = await aK(n10, u2, b2.access_token, { [i9]: s2[nC], [i6]: true });
            y2 = await aX(n10, u2, t11.sub, e11);
          }
        } else if (c2?.request) {
          let e11 = await c2.request({ tokens: b2, provider: s2 });
          e11 instanceof Object && (y2 = e11);
        } else if (c2?.url) {
          let e11 = await aK(n10, u2, b2.access_token, { [i9]: s2[nC], [i6]: true });
          y2 = await e11.json();
        } else throw TypeError("No userinfo endpoint configured");
        return b2.expires_in && (b2.expires_at = Math.floor(Date.now() / 1e3) + Number(b2.expires_in)), { ...await o0(y2, s2, b2, o10), profile: y2, cookies: p2 };
      }
      async function o0(e10, t10, r10, n10) {
        try {
          let n11 = await t10.profile(e10, r10);
          return { user: { ...n11, id: crypto.randomUUID(), email: n11.email?.toLowerCase() }, account: { ...r10, provider: t10.id, type: t10.type, providerAccountId: n11.id ?? crypto.randomUUID() } };
        } catch (r11) {
          n10.debug("getProfile error details", e10), n10.error(new e2(r11, { provider: t10.id }));
        }
      }
      var o1 = r(195).Buffer;
      async function o2(e10, t10, r10, n10) {
        let i10 = await o8(e10, t10, r10), { cookie: a10 } = await oX.create(e10, i10.challenge, r10);
        return { status: 200, cookies: [...n10 ?? [], a10], body: { action: "register", options: i10 }, headers: { "Content-Type": "application/json" } };
      }
      async function o5(e10, t10, r10, n10) {
        let i10 = await o4(e10, t10, r10), { cookie: a10 } = await oX.create(e10, i10.challenge);
        return { status: 200, cookies: [...n10 ?? [], a10], body: { action: "authenticate", options: i10 }, headers: { "Content-Type": "application/json" } };
      }
      async function o3(e10, t10, r10) {
        let n10;
        let { adapter: i10, provider: a10 } = e10, o10 = t10.body && "string" == typeof t10.body.data ? JSON.parse(t10.body.data) : void 0;
        if (!o10 || "object" != typeof o10 || !("id" in o10) || "string" != typeof o10.id) throw new ej("Invalid WebAuthn Authentication response");
        let s2 = se(o7(o10.id)), l2 = await i10.getAuthenticator(s2);
        if (!l2) throw new ej(`WebAuthn authenticator not found in database: ${JSON.stringify({ credentialID: s2 })}`);
        let { challenge: c2 } = await oX.use(e10, t10.cookies, r10);
        try {
          let r11 = a10.getRelayingParty(e10, t10);
          n10 = await a10.simpleWebAuthn.verifyAuthenticationResponse({ ...a10.verifyAuthenticationOptions, expectedChallenge: c2, response: o10, authenticator: { ...l2, credentialDeviceType: l2.credentialDeviceType, transports: st(l2.transports), credentialID: o7(l2.credentialID), credentialPublicKey: o7(l2.credentialPublicKey) }, expectedOrigin: r11.origin, expectedRPID: r11.id });
        } catch (e11) {
          throw new to(e11);
        }
        let { verified: u2, authenticationInfo: d2 } = n10;
        if (!u2) throw new to("WebAuthn authentication response could not be verified");
        try {
          let { newCounter: e11 } = d2;
          await i10.updateAuthenticatorCounter(l2.credentialID, e11);
        } catch (e11) {
          throw new eq(`Failed to update authenticator counter. This may cause future authentication attempts to fail. ${JSON.stringify({ credentialID: s2, oldCounter: l2.counter, newCounter: d2.newCounter })}`, e11);
        }
        let p2 = await i10.getAccount(l2.providerAccountId, a10.id);
        if (!p2) throw new ej(`WebAuthn account not found in database: ${JSON.stringify({ credentialID: s2, providerAccountId: l2.providerAccountId })}`);
        let h2 = await i10.getUser(p2.userId);
        if (!h2) throw new ej(`WebAuthn user not found in database: ${JSON.stringify({ credentialID: s2, providerAccountId: l2.providerAccountId, userID: p2.userId })}`);
        return { account: p2, user: h2 };
      }
      async function o6(e10, t10, r10) {
        var n10;
        let i10;
        let { provider: a10 } = e10, o10 = t10.body && "string" == typeof t10.body.data ? JSON.parse(t10.body.data) : void 0;
        if (!o10 || "object" != typeof o10 || !("id" in o10) || "string" != typeof o10.id) throw new ej("Invalid WebAuthn Registration response");
        let { challenge: s2, registerData: l2 } = await oX.use(e10, t10.cookies, r10);
        if (!l2) throw new ej("Missing user registration data in WebAuthn challenge cookie");
        try {
          let r11 = a10.getRelayingParty(e10, t10);
          i10 = await a10.simpleWebAuthn.verifyRegistrationResponse({ ...a10.verifyRegistrationOptions, expectedChallenge: s2, response: o10, expectedOrigin: r11.origin, expectedRPID: r11.id });
        } catch (e11) {
          throw new to(e11);
        }
        if (!i10.verified || !i10.registrationInfo) throw new to("WebAuthn registration response could not be verified");
        let c2 = { providerAccountId: se(i10.registrationInfo.credentialID), provider: e10.provider.id, type: a10.type }, u2 = { providerAccountId: c2.providerAccountId, counter: i10.registrationInfo.counter, credentialID: se(i10.registrationInfo.credentialID), credentialPublicKey: se(i10.registrationInfo.credentialPublicKey), credentialBackedUp: i10.registrationInfo.credentialBackedUp, credentialDeviceType: i10.registrationInfo.credentialDeviceType, transports: (n10 = o10.response.transports, n10?.join(",")) };
        return { user: l2, account: c2, authenticator: u2 };
      }
      async function o4(e10, t10, r10) {
        let { provider: n10, adapter: i10 } = e10, a10 = r10 && r10.id ? await i10.listAuthenticatorsByUserId(r10.id) : null, o10 = n10.getRelayingParty(e10, t10);
        return await n10.simpleWebAuthn.generateAuthenticationOptions({ ...n10.authenticationOptions, rpID: o10.id, allowCredentials: a10?.map((e11) => ({ id: o7(e11.credentialID), type: "public-key", transports: st(e11.transports) })) });
      }
      async function o8(e10, t10, r10) {
        let { provider: n10, adapter: i10 } = e10, a10 = r10.id ? await i10.listAuthenticatorsByUserId(r10.id) : null, o10 = nS(32), s2 = n10.getRelayingParty(e10, t10);
        return await n10.simpleWebAuthn.generateRegistrationOptions({ ...n10.registrationOptions, userID: o10, userName: r10.email, userDisplayName: r10.name ?? void 0, rpID: s2.id, rpName: s2.name, excludeCredentials: a10?.map((e11) => ({ id: o7(e11.credentialID), type: "public-key", transports: st(e11.transports) })) });
      }
      function o9(e10) {
        let { provider: t10, adapter: r10 } = e10;
        if (!r10) throw new eQ("An adapter is required for the WebAuthn provider");
        if (!t10 || "webauthn" !== t10.type) throw new e7("Provider must be WebAuthn");
        return { ...e10, provider: t10, adapter: r10 };
      }
      function o7(e10) {
        return new Uint8Array(o1.from(e10, "base64"));
      }
      function se(e10) {
        return o1.from(e10).toString("base64");
      }
      function st(e10) {
        return e10 ? e10.split(",") : void 0;
      }
      async function sr(e10, t10, r10, n10) {
        if (!t10.provider) throw new e7("Callback route called without provider");
        let { query: i10, body: a10, method: o10, headers: s2 } = e10, { provider: l2, adapter: c2, url: u2, callbackUrl: d2, pages: p2, jwt: h2, events: f2, callbacks: g2, session: { strategy: m2, maxAge: y2 }, logger: w2 } = t10, b2 = "jwt" === m2;
        try {
          if ("oauth" === l2.type || "oidc" === l2.type) {
            let o11;
            let s3 = l2.authorization?.url.searchParams.get("response_mode") === "form_post" ? a10 : i10;
            if (t10.isOnRedirectProxy && s3?.state) {
              let e11 = await oG.decode(s3.state, t10);
              if (e11?.origin && new URL(e11.origin).origin !== t10.url.origin) {
                let t11 = `${e11.origin}?${new URLSearchParams(s3)}`;
                return w2.debug("Proxy redirecting to", t11), { redirect: t11, cookies: n10 };
              }
            }
            let m3 = await oZ(s3, e10.cookies, t10);
            m3.cookies.length && n10.push(...m3.cookies), w2.debug("authorization result", m3);
            let { user: _2, account: v2, profile: S2 } = m3;
            if (!_2 || !v2 || !S2) return { redirect: `${u2}/signin`, cookies: n10 };
            if (c2) {
              let { getUserByAccount: e11 } = c2;
              o11 = await e11({ providerAccountId: v2.providerAccountId, provider: l2.id });
            }
            let E2 = await sn({ user: o11 ?? _2, account: v2, profile: S2 }, t10);
            if (E2) return { redirect: E2, cookies: n10 };
            let { user: A2, session: k2, isNewUser: x2 } = await i0(r10.value, _2, v2, t10);
            if (b2) {
              let e11 = { name: A2.name, email: A2.email, picture: A2.image, sub: A2.id?.toString() }, i11 = await g2.jwt({ token: e11, user: A2, account: v2, profile: S2, isNewUser: x2, trigger: x2 ? "signUp" : "signIn" });
              if (null === i11) n10.push(...r10.clean());
              else {
                let e12 = t10.cookies.sessionToken.name, a11 = await h2.encode({ ...h2, token: i11, salt: e12 }), o12 = /* @__PURE__ */ new Date();
                o12.setTime(o12.getTime() + 1e3 * y2);
                let s4 = r10.chunk(a11, { expires: o12 });
                n10.push(...s4);
              }
            } else n10.push({ name: t10.cookies.sessionToken.name, value: k2.sessionToken, options: { ...t10.cookies.sessionToken.options, expires: k2.expires } });
            if (await f2.signIn?.({ user: A2, account: v2, profile: S2, isNewUser: x2 }), x2 && p2.newUser) return { redirect: `${p2.newUser}${p2.newUser.includes("?") ? "&" : "?"}${new URLSearchParams({ callbackUrl: d2 })}`, cookies: n10 };
            return { redirect: d2, cookies: n10 };
          }
          if ("email" === l2.type) {
            let e11 = i10?.token, a11 = i10?.email;
            if (!e11) {
              let t11 = TypeError("Missing token. The sign-in URL was manually opened without token or the link was not sent correctly in the email.", { cause: { hasToken: !!e11 } });
              throw t11.name = "Configuration", t11;
            }
            let o11 = l2.secret ?? t10.secret, s3 = await c2.useVerificationToken({ identifier: a11, token: await nv(`${e11}${o11}`) }), u3 = !!s3, m3 = u3 && s3.expires.valueOf() < Date.now();
            if (!u3 || m3 || a11 && s3.identifier !== a11) throw new tt({ hasInvite: u3, expired: m3 });
            let { identifier: w3 } = s3, _2 = await c2.getUserByEmail(w3) ?? { id: crypto.randomUUID(), email: w3, emailVerified: null }, v2 = { providerAccountId: _2.email, userId: _2.id, type: "email", provider: l2.id }, S2 = await sn({ user: _2, account: v2 }, t10);
            if (S2) return { redirect: S2, cookies: n10 };
            let { user: E2, session: A2, isNewUser: k2 } = await i0(r10.value, _2, v2, t10);
            if (b2) {
              let e12 = { name: E2.name, email: E2.email, picture: E2.image, sub: E2.id?.toString() }, i11 = await g2.jwt({ token: e12, user: E2, account: v2, isNewUser: k2, trigger: k2 ? "signUp" : "signIn" });
              if (null === i11) n10.push(...r10.clean());
              else {
                let e13 = t10.cookies.sessionToken.name, a12 = await h2.encode({ ...h2, token: i11, salt: e13 }), o12 = /* @__PURE__ */ new Date();
                o12.setTime(o12.getTime() + 1e3 * y2);
                let s4 = r10.chunk(a12, { expires: o12 });
                n10.push(...s4);
              }
            } else n10.push({ name: t10.cookies.sessionToken.name, value: A2.sessionToken, options: { ...t10.cookies.sessionToken.options, expires: A2.expires } });
            if (await f2.signIn?.({ user: E2, account: v2, isNewUser: k2 }), k2 && p2.newUser) return { redirect: `${p2.newUser}${p2.newUser.includes("?") ? "&" : "?"}${new URLSearchParams({ callbackUrl: d2 })}`, cookies: n10 };
            return { redirect: d2, cookies: n10 };
          }
          if ("credentials" === l2.type && "POST" === o10) {
            let e11 = a10 ?? {};
            Object.entries(i10 ?? {}).forEach(([e12, t11]) => u2.searchParams.set(e12, t11));
            let c3 = await l2.authorize(e11, new Request(u2, { headers: s2, method: o10, body: JSON.stringify(a10) }));
            if (c3) c3.id = c3.id?.toString() ?? crypto.randomUUID();
            else throw new eK();
            let p3 = { providerAccountId: c3.id, type: "credentials", provider: l2.id }, m3 = await sn({ user: c3, account: p3, credentials: e11 }, t10);
            if (m3) return { redirect: m3, cookies: n10 };
            let w3 = { name: c3.name, email: c3.email, picture: c3.image, sub: c3.id }, b3 = await g2.jwt({ token: w3, user: c3, account: p3, isNewUser: false, trigger: "signIn" });
            if (null === b3) n10.push(...r10.clean());
            else {
              let e12 = t10.cookies.sessionToken.name, i11 = await h2.encode({ ...h2, token: b3, salt: e12 }), a11 = /* @__PURE__ */ new Date();
              a11.setTime(a11.getTime() + 1e3 * y2);
              let o11 = r10.chunk(i11, { expires: a11 });
              n10.push(...o11);
            }
            return await f2.signIn?.({ user: c3, account: p3 }), { redirect: d2, cookies: n10 };
          }
          if ("webauthn" === l2.type && "POST" === o10) {
            let i11, a11, o11;
            let s3 = e10.body?.action;
            if ("string" != typeof s3 || "authenticate" !== s3 && "register" !== s3) throw new ej("Invalid action parameter");
            let l3 = o9(t10);
            switch (s3) {
              case "authenticate": {
                let t11 = await o3(l3, e10, n10);
                i11 = t11.user, a11 = t11.account;
                break;
              }
              case "register": {
                let r11 = await o6(t10, e10, n10);
                i11 = r11.user, a11 = r11.account, o11 = r11.authenticator;
              }
            }
            await sn({ user: i11, account: a11 }, t10);
            let { user: c3, isNewUser: u3, session: m3, account: w3 } = await i0(r10.value, i11, a11, t10);
            if (!w3) throw new ej("Error creating or finding account");
            if (o11 && c3.id && await l3.adapter.createAuthenticator({ ...o11, userId: c3.id }), b2) {
              let e11 = { name: c3.name, email: c3.email, picture: c3.image, sub: c3.id?.toString() }, i12 = await g2.jwt({ token: e11, user: c3, account: w3, isNewUser: u3, trigger: u3 ? "signUp" : "signIn" });
              if (null === i12) n10.push(...r10.clean());
              else {
                let e12 = t10.cookies.sessionToken.name, a12 = await h2.encode({ ...h2, token: i12, salt: e12 }), o12 = /* @__PURE__ */ new Date();
                o12.setTime(o12.getTime() + 1e3 * y2);
                let s4 = r10.chunk(a12, { expires: o12 });
                n10.push(...s4);
              }
            } else n10.push({ name: t10.cookies.sessionToken.name, value: m3.sessionToken, options: { ...t10.cookies.sessionToken.options, expires: m3.expires } });
            if (await f2.signIn?.({ user: c3, account: w3, isNewUser: u3 }), u3 && p2.newUser) return { redirect: `${p2.newUser}${p2.newUser.includes("?") ? "&" : "?"}${new URLSearchParams({ callbackUrl: d2 })}`, cookies: n10 };
            return { redirect: d2, cookies: n10 };
          }
          throw new e7(`Callback for provider type (${l2.type}) is not supported`);
        } catch (t11) {
          if (t11 instanceof ej) throw t11;
          let e11 = new eV(t11, { provider: l2.id });
          throw w2.debug("callback route error details", { method: o10, query: i10, body: a10 }), e11;
        }
      }
      async function sn(e10, t10) {
        let r10;
        let { signIn: n10, redirect: i10 } = t10.callbacks;
        try {
          r10 = await n10(e10);
        } catch (e11) {
          if (e11 instanceof ej) throw e11;
          throw new eH(e11);
        }
        if (!r10) throw new eH("AccessDenied");
        if ("string" == typeof r10) return await i10({ url: r10, baseUrl: t10.url.origin });
      }
      async function si(e10, t10, r10, n10, i10) {
        let { adapter: a10, jwt: o10, events: s2, callbacks: l2, logger: c2, session: { strategy: u2, maxAge: d2 } } = e10, p2 = { body: null, headers: { "Content-Type": "application/json", ...!n10 && { "Cache-Control": "private, no-cache, no-store", Expires: "0", Pragma: "no-cache" } }, cookies: r10 }, h2 = t10.value;
        if (!h2) return p2;
        if ("jwt" === u2) {
          try {
            let r11 = e10.cookies.sessionToken.name, a11 = await o10.decode({ ...o10, token: h2, salt: r11 });
            if (!a11) throw Error("Invalid JWT");
            let c3 = await l2.jwt({ token: a11, ...n10 && { trigger: "update" }, session: i10 }), u3 = iZ(d2);
            if (null !== c3) {
              let e11 = { user: { name: c3.name, email: c3.email, image: c3.picture }, expires: u3.toISOString() }, n11 = await l2.session({ session: e11, token: c3 });
              p2.body = n11;
              let i11 = await o10.encode({ ...o10, token: c3, salt: r11 }), a12 = t10.chunk(i11, { expires: u3 });
              p2.cookies?.push(...a12), await s2.session?.({ session: n11, token: c3 });
            } else p2.cookies?.push(...t10.clean());
          } catch (e11) {
            c2.error(new ez(e11)), p2.cookies?.push(...t10.clean());
          }
          return p2;
        }
        try {
          let { getSessionAndUser: r11, deleteSession: o11, updateSession: c3 } = a10, u3 = await r11(h2);
          if (u3 && u3.session.expires.valueOf() < Date.now() && (await o11(h2), u3 = null), u3) {
            let { user: t11, session: r12 } = u3, a11 = e10.session.updateAge, o12 = r12.expires.valueOf() - 1e3 * d2 + 1e3 * a11, f2 = iZ(d2);
            o12 <= Date.now() && await c3({ sessionToken: h2, expires: f2 });
            let g2 = await l2.session({ session: { ...r12, user: t11 }, user: t11, newSession: i10, ...n10 ? { trigger: "update" } : {} });
            p2.body = g2, p2.cookies?.push({ name: e10.cookies.sessionToken.name, value: h2, options: { ...e10.cookies.sessionToken.options, expires: f2 } }), await s2.session?.({ session: g2 });
          } else h2 && p2.cookies?.push(...t10.clean());
        } catch (e11) {
          c2.error(new e5(e11));
        }
        return p2;
      }
      async function sa(e10, t10) {
        let r10, n10;
        let { logger: i10, provider: a10 } = t10, o10 = a10.authorization?.url;
        if (!o10 || "authjs.dev" === o10.host) {
          let e11 = new URL(a10.issuer), t11 = await af(e11, { [i9]: a10[nC], [i6]: true }), r11 = await ay(e11, t11).catch((t12) => {
            if (!(t12 instanceof TypeError) || "Invalid URL" !== t12.message) throw t12;
            throw TypeError(`Discovery request responded with an invalid issuer. expected: ${e11}`);
          });
          if (!r11.authorization_endpoint) throw TypeError("Authorization server did not provide an authorization endpoint.");
          o10 = new URL(r11.authorization_endpoint);
        }
        let s2 = o10.searchParams, l2 = a10.callbackUrl;
        !t10.isOnRedirectProxy && a10.redirectProxyUrl && (l2 = a10.redirectProxyUrl, n10 = a10.callbackUrl, i10.debug("using redirect proxy", { redirect_uri: l2, data: n10 }));
        let c2 = Object.assign({ response_type: "code", client_id: a10.clientId, redirect_uri: l2, ...a10.authorization?.params }, Object.fromEntries(a10.authorization?.url.searchParams ?? []), e10);
        for (let e11 in c2) s2.set(e11, c2[e11]);
        let u2 = [];
        a10.authorization?.url.searchParams.get("response_mode") === "form_post" && (t10.cookies.state.options.sameSite = "none", t10.cookies.state.options.secure = true, t10.cookies.nonce.options.sameSite = "none", t10.cookies.nonce.options.secure = true);
        let d2 = await oG.create(t10, n10);
        if (d2 && (s2.set("state", d2.value), u2.push(d2.cookie)), a10.checks?.includes("pkce")) {
          if (r10 && !r10.code_challenge_methods_supported?.includes("S256")) "oidc" === a10.type && (a10.checks = ["nonce"]);
          else {
            let { value: e11, cookie: r11 } = await oK.create(t10);
            s2.set("code_challenge", e11), s2.set("code_challenge_method", "S256"), u2.push(r11);
          }
        }
        let p2 = await oz.create(t10);
        return p2 && (s2.set("nonce", p2.value), u2.push(p2.cookie)), "oidc" !== a10.type || o10.searchParams.has("scope") || o10.searchParams.set("scope", "openid profile email"), i10.debug("authorization url is ready", { url: o10, cookies: u2, provider: a10 }), { redirect: o10.toString(), cookies: u2 };
      }
      async function so(e10, t10) {
        let r10;
        let { body: n10 } = e10, { provider: i10, callbacks: a10, adapter: o10 } = t10, s2 = (i10.normalizeIdentifier ?? function(e11) {
          if (!e11) throw Error("Missing email from request body.");
          let [t11, r11] = e11.toLowerCase().trim().split("@");
          return r11 = r11.split(",")[0], `${t11}@${r11}`;
        })(n10?.email), l2 = { id: crypto.randomUUID(), email: s2, emailVerified: null }, c2 = await o10.getUserByEmail(s2) ?? l2, u2 = { providerAccountId: s2, userId: c2.id, type: "email", provider: i10.id };
        try {
          r10 = await a10.signIn({ user: c2, account: u2, email: { verificationRequest: true } });
        } catch (e11) {
          throw new eH(e11);
        }
        if (!r10) throw new eH("AccessDenied");
        if ("string" == typeof r10) return { redirect: await a10.redirect({ url: r10, baseUrl: t10.url.origin }) };
        let { callbackUrl: d2, theme: p2 } = t10, h2 = await i10.generateVerificationToken?.() ?? nS(32), f2 = new Date(Date.now() + (i10.maxAge ?? 86400) * 1e3), g2 = i10.secret ?? t10.secret, m2 = new URL(t10.basePath, t10.url.origin), y2 = i10.sendVerificationRequest({ identifier: s2, token: h2, expires: f2, url: `${m2}/callback/${i10.id}?${new URLSearchParams({ callbackUrl: d2, token: h2, email: s2 })}`, provider: i10, theme: p2, request: new Request(e10.url, { headers: e10.headers, method: e10.method, body: "POST" === e10.method ? JSON.stringify(e10.body ?? {}) : void 0 }) }), w2 = o10.createVerificationToken?.({ identifier: s2, token: await nv(`${h2}${g2}`), expires: f2 });
        return await Promise.all([y2, w2]), { redirect: `${m2}/verify-request?${new URLSearchParams({ provider: i10.id, type: i10.type })}` };
      }
      async function ss(e10, t10, r10) {
        let n10 = `${r10.url.origin}${r10.basePath}/signin`;
        if (!r10.provider) return { redirect: n10, cookies: t10 };
        switch (r10.provider.type) {
          case "oauth":
          case "oidc": {
            let { redirect: n11, cookies: i10 } = await sa(e10.query, r10);
            return i10 && t10.push(...i10), { redirect: n11, cookies: t10 };
          }
          case "email":
            return { ...await so(e10, r10), cookies: t10 };
          default:
            return { redirect: n10, cookies: t10 };
        }
      }
      async function sl(e10, t10, r10) {
        let { jwt: n10, events: i10, callbackUrl: a10, logger: o10, session: s2 } = r10, l2 = t10.value;
        if (!l2) return { redirect: a10, cookies: e10 };
        try {
          if ("jwt" === s2.strategy) {
            let e11 = r10.cookies.sessionToken.name, t11 = await n10.decode({ ...n10, token: l2, salt: e11 });
            await i10.signOut?.({ token: t11 });
          } else {
            let e11 = await r10.adapter?.deleteSession(l2);
            await i10.signOut?.({ session: e11 });
          }
        } catch (e11) {
          o10.error(new e4(e11));
        }
        return e10.push(...t10.clean()), { redirect: a10, cookies: e10 };
      }
      async function sc(e10, t10) {
        let { adapter: r10, jwt: n10, session: { strategy: i10 } } = e10, a10 = t10.value;
        if (!a10) return null;
        if ("jwt" === i10) {
          let t11 = e10.cookies.sessionToken.name, r11 = await n10.decode({ ...n10, token: a10, salt: t11 });
          if (r11 && r11.sub) return { id: r11.sub, name: r11.name, email: r11.email, image: r11.picture };
        } else {
          let e11 = await r10?.getSessionAndUser(a10);
          if (e11) return e11.user;
        }
        return null;
      }
      async function su(e10, t10, r10, n10) {
        let i10 = o9(t10), { provider: a10 } = i10, { action: o10 } = e10.query ?? {};
        if ("register" !== o10 && "authenticate" !== o10 && void 0 !== o10) return { status: 400, body: { error: "Invalid action" }, cookies: n10, headers: { "Content-Type": "application/json" } };
        let s2 = await sc(t10, r10), l2 = s2 ? { user: s2, exists: true } : await a10.getUserInfo(t10, e10), c2 = l2?.user;
        switch (function(e11, t11, r11) {
          let { user: n11, exists: i11 = false } = r11 ?? {};
          switch (e11) {
            case "authenticate":
              return "authenticate";
            case "register":
              if (n11 && t11 === i11) return "register";
              break;
            case void 0:
              if (!t11) {
                if (!n11 || i11) return "authenticate";
                return "register";
              }
          }
          return null;
        }(o10, !!s2, l2)) {
          case "authenticate":
            return o5(i10, e10, c2, n10);
          case "register":
            if ("string" == typeof c2?.email) return o2(i10, e10, c2, n10);
            break;
          default:
            return { status: 400, body: { error: "Invalid request" }, cookies: n10, headers: { "Content-Type": "application/json" } };
        }
      }
      async function sd(e10, t10) {
        let { action: r10, providerId: n10, error: i10, method: a10 } = e10, o10 = t10.skipCSRFCheck === nP, { options: s2, cookies: l2 } = await nD({ authOptions: t10, action: r10, providerId: n10, url: e10.url, callbackUrl: e10.body?.callbackUrl ?? e10.query?.callbackUrl, csrfToken: e10.body?.csrfToken, cookies: e10.cookies, isPost: "POST" === a10, csrfDisabled: o10 }), c2 = new eM(s2.cookies.sessionToken, e10.cookies, s2.logger);
        if ("GET" === a10) {
          let t11 = iY({ ...s2, query: e10.query, cookies: l2 });
          switch (r10) {
            case "callback":
              return await sr(e10, s2, c2, l2);
            case "csrf":
              return t11.csrf(o10, s2, l2);
            case "error":
              return t11.error(i10);
            case "providers":
              return t11.providers(s2.providers);
            case "session":
              return await si(s2, c2, l2);
            case "signin":
              return t11.signin(n10, i10);
            case "signout":
              return t11.signout();
            case "verify-request":
              return t11.verifyRequest();
            case "webauthn-options":
              return await su(e10, s2, c2, l2);
          }
        } else {
          let { csrfTokenVerified: t11 } = s2;
          switch (r10) {
            case "callback":
              return "credentials" === s2.provider.type && nA(r10, t11), await sr(e10, s2, c2, l2);
            case "session":
              return nA(r10, t11), await si(s2, c2, l2, true, e10.body?.data);
            case "signin":
              return nA(r10, t11), await ss(e10, l2, s2);
            case "signout":
              return nA(r10, t11), await sl(l2, c2, s2);
          }
        }
        throw new e8(`Cannot handle action: ${r10}`);
      }
      function sp(e10, t10, r10, n10, i10) {
        let a10;
        let o10 = i10?.basePath, s2 = n10.AUTH_URL ?? n10.NEXTAUTH_URL;
        if (s2) a10 = new URL(s2), o10 && "/" !== o10 && "/" !== a10.pathname && (a10.pathname !== o10 && nf(i10).warn("env-url-basepath-mismatch"), a10.pathname = "/");
        else {
          let e11 = r10.get("x-forwarded-host") ?? r10.get("host"), n11 = r10.get("x-forwarded-proto") ?? t10 ?? "https", i11 = n11.endsWith(":") ? n11 : n11 + ":";
          a10 = new URL(`${i11}//${e11}`);
        }
        let l2 = a10.toString().replace(/\/$/, "");
        if (o10) {
          let t11 = o10?.replace(/(^\/|\/$)/g, "") ?? "";
          return new URL(`${l2}/${t11}/${e10}`);
        }
        return new URL(`${l2}/${e10}`);
      }
      async function sh(e10, t10) {
        let r10 = nf(t10), n10 = await nb(e10, t10);
        if (!n10) return Response.json("Bad request.", { status: 400 });
        let i10 = function(e11, t11) {
          let { url: r11 } = e11, n11 = [];
          if (!tc && t11.debug && n11.push("debug-enabled"), !t11.trustHost) return new te(`Host must be trusted. URL was: ${e11.url}`);
          if (!t11.secret?.length) return new eZ("Please define a `secret`");
          let i11 = e11.query?.callbackUrl;
          if (i11 && !tu(i11, r11.origin)) return new eB(`Invalid callback URL. Received: ${i11}`);
          let { callbackUrl: a11 } = eD(t11.useSecureCookies ?? "https:" === r11.protocol), o11 = e11.cookies?.[t11.cookies?.callbackUrl?.name ?? a11.name];
          if (o11 && !tu(o11, r11.origin)) return new eB(`Invalid callback URL. Received: ${o11}`);
          let s2 = false;
          for (let e12 of t11.providers) {
            let t12 = "function" == typeof e12 ? e12() : e12;
            if (("oauth" === t12.type || "oidc" === t12.type) && !(t12.issuer ?? t12.options?.issuer)) {
              let e13;
              let { authorization: r12, token: n12, userinfo: i12 } = t12;
              if ("string" == typeof r12 || r12?.url ? "string" == typeof n12 || n12?.url ? "string" == typeof i12 || i12?.url || (e13 = "userinfo") : e13 = "token" : e13 = "authorization", e13) return new eJ(`Provider "${t12.id}" is missing both \`issuer\` and \`${e13}\` endpoint config. At least one of them is required`);
            }
            if ("credentials" === t12.type) td = true;
            else if ("email" === t12.type) tp = true;
            else if ("webauthn" === t12.type) {
              var l2;
              if (th = true, t12.simpleWebAuthnBrowserVersion && (l2 = t12.simpleWebAuthnBrowserVersion, !/^v\d+(?:\.\d+){0,2}$/.test(l2))) return new ej(`Invalid provider config for "${t12.id}": simpleWebAuthnBrowserVersion "${t12.simpleWebAuthnBrowserVersion}" must be a valid semver string.`);
              if (t12.enableConditionalUI) {
                if (s2) return new ti("Multiple webauthn providers have 'enableConditionalUI' set to True. Only one provider can have this option enabled at a time");
                if (s2 = true, !Object.values(t12.formFields).some((e13) => e13.autocomplete && e13.autocomplete.toString().indexOf("webauthn") > -1)) return new ta(`Provider "${t12.id}" has 'enableConditionalUI' set to True, but none of its formFields have 'webauthn' in their autocomplete param`);
              }
            }
          }
          if (td) {
            let e12 = t11.session?.strategy === "database", r12 = !t11.providers.some((e13) => "credentials" !== ("function" == typeof e13 ? e13() : e13).type);
            if (e12 && r12) return new e9("Signing in with credentials only supported if JWT strategy is enabled");
            if (t11.providers.some((e13) => {
              let t12 = "function" == typeof e13 ? e13() : e13;
              return "credentials" === t12.type && !t12.authorize;
            })) return new eY("Must define an authorize() handler to use credentials authentication provider");
          }
          let { adapter: c2, session: u2 } = t11, d2 = [];
          if (tp || u2?.strategy === "database" || !u2?.strategy && c2) {
            if (tp) {
              if (!c2) return new eQ("Email login requires an adapter");
              d2.push(...tf);
            } else {
              if (!c2) return new eQ("Database session requires an adapter");
              d2.push(...tg);
            }
          }
          if (th) {
            if (!t11.experimental?.enableWebAuthn) return new tl("WebAuthn is an experimental feature. To enable it, set `experimental.enableWebAuthn` to `true` in your config");
            if (n11.push("experimental-webauthn"), !c2) return new eQ("WebAuthn requires an adapter");
            d2.push(...tm);
          }
          if (c2) {
            let e12 = d2.filter((e13) => !(e13 in c2));
            if (e12.length) return new eX(`Required adapter methods were missing: ${e12.join(", ")}`);
          }
          return tc || (tc = true), n11;
        }(n10, t10);
        if (Array.isArray(i10)) i10.forEach(r10.warn);
        else if (i10) {
          if (r10.error(i10), !(/* @__PURE__ */ new Set(["signin", "signout", "error", "verify-request"])).has(n10.action) || "GET" !== n10.method) return Response.json({ message: "There was a problem with the server configuration. Check the server logs for more information." }, { status: 500 });
          let { pages: e11, theme: a11 } = t10, o11 = e11?.error && n10.url.searchParams.get("callbackUrl")?.startsWith(e11.error);
          if (!e11?.error || o11) return o11 && r10.error(new eF(`The error page ${e11?.error} should not require authentication`)), n_(iY({ theme: a11 }).error("Configuration"));
          let s2 = `${n10.url.origin}${e11.error}?error=Configuration`;
          return Response.redirect(s2);
        }
        let a10 = e10.headers?.has("X-Auth-Return-Redirect"), o10 = t10.raw === nT;
        try {
          let e11 = await sd(n10, t10);
          if (o10) return e11;
          let r11 = n_(e11), i11 = r11.headers.get("Location");
          if (!a10 || !i11) return r11;
          return Response.json({ url: i11 }, { headers: r11.headers });
        } catch (d2) {
          r10.error(d2);
          let i11 = d2 instanceof ej;
          if (i11 && o10 && !a10) throw d2;
          if ("POST" === e10.method && "session" === n10.action) return Response.json(null, { status: 400 });
          let s2 = new URLSearchParams({ error: d2 instanceof ej && tn.has(d2.type) ? d2.type : "Configuration" });
          d2 instanceof eK && s2.set("code", d2.code);
          let l2 = i11 && d2.kind || "error", c2 = t10.pages?.[l2] ?? `${t10.basePath}/${l2.toLowerCase()}`, u2 = `${n10.url.origin}${c2}?${s2}`;
          if (a10) return Response.json({ url: u2 });
          return Response.redirect(u2);
        }
      }
      function sf(e10) {
        let t10 = process.env.AUTH_URL ?? process.env.NEXTAUTH_URL;
        if (!t10) return e10;
        let { origin: r10 } = new URL(t10), { href: n10, origin: i10 } = e10.nextUrl;
        return new V(n10.replace(i10, r10), e10);
      }
      function sg(e10) {
        try {
          e10.secret ?? (e10.secret = process.env.AUTH_SECRET ?? process.env.NEXTAUTH_SECRET);
          let t10 = process.env.AUTH_URL ?? process.env.NEXTAUTH_URL;
          if (!t10) return;
          let { pathname: r10 } = new URL(t10);
          if ("/" === r10) return;
          e10.basePath || (e10.basePath = r10);
        } catch {
        } finally {
          e10.basePath || (e10.basePath = "/api/auth"), function(e11, t10, r10 = false) {
            try {
              let n10 = e11.AUTH_URL;
              n10 && (t10.basePath ? r10 || nf(t10).warn("env-url-basepath-redundant") : t10.basePath = new URL(n10).pathname);
            } catch {
            } finally {
              t10.basePath ?? (t10.basePath = "/auth");
            }
            if (!t10.secret?.length) {
              t10.secret = [];
              let r11 = e11.AUTH_SECRET;
              for (let n10 of (r11 && t10.secret.push(r11), [1, 2, 3])) {
                let r12 = e11[`AUTH_SECRET_${n10}`];
                r12 && t10.secret.unshift(r12);
              }
            }
            t10.redirectProxyUrl ?? (t10.redirectProxyUrl = e11.AUTH_REDIRECT_PROXY_URL), t10.trustHost ?? (t10.trustHost = !!(e11.AUTH_URL ?? e11.AUTH_TRUST_HOST ?? e11.VERCEL ?? e11.CF_PAGES ?? "production" !== e11.NODE_ENV)), t10.providers = t10.providers.map((t11) => {
              let { id: r11 } = "function" == typeof t11 ? t11({}) : t11, n10 = r11.toUpperCase().replace(/-/g, "_"), i10 = e11[`AUTH_${n10}_ID`], a10 = e11[`AUTH_${n10}_SECRET`], o10 = e11[`AUTH_${n10}_ISSUER`], s2 = e11[`AUTH_${n10}_KEY`], l2 = "function" == typeof t11 ? t11({ clientId: i10, clientSecret: a10, issuer: o10, apiKey: s2 }) : t11;
              return "oauth" === l2.type || "oidc" === l2.type ? (l2.clientId ?? (l2.clientId = i10), l2.clientSecret ?? (l2.clientSecret = a10), l2.issuer ?? (l2.issuer = o10)) : "email" === l2.type && (l2.apiKey ?? (l2.apiKey = s2)), l2;
            });
          }(process.env, e10, true);
        }
      }
      r(340), "undefined" == typeof URLPattern || URLPattern;
      let sm = (0, ek.P)();
      var sy = r(23);
      class sw extends Error {
        constructor(e10) {
          super("Dynamic server usage: " + e10), this.description = e10, this.digest = "DYNAMIC_SERVER_USAGE";
        }
      }
      class sb extends Error {
        constructor(...e10) {
          super(...e10), this.code = "NEXT_STATIC_GEN_BAILOUT";
        }
      }
      let s_ = "function" == typeof sy.unstable_postpone;
      function sv(e10, t10) {
        let r10 = new URL(e10.urlPathname, "http://n").pathname;
        if (e10.isUnstableCacheCallback) throw Error(`Route ${r10} used "${t10}" inside a function cached with "unstable_cache(...)". Accessing Dynamic data sources inside a cache scope is not supported. If you need this data inside a cached function use "${t10}" outside of the cached function and pass the required dynamic data in as an argument. See more info here: https://nextjs.org/docs/app/api-reference/functions/unstable_cache`);
        if (e10.dynamicShouldError) throw new sb(`Route ${r10} with \`dynamic = "error"\` couldn't be rendered statically because it used \`${t10}\`. See more info here: https://nextjs.org/docs/app/building-your-application/rendering/static-and-dynamic#dynamic-rendering`);
        if (e10.prerenderState) !function(e11, t11, r11) {
          !function() {
            if (!s_) throw Error("Invariant: React.unstable_postpone is not defined. This suggests the wrong version of React was loaded. This is a bug in Next.js");
          }();
          let n10 = `Route ${r11} needs to bail out of prerendering at this point because it used ${t11}. React throws this special object to indicate where. It should not be caught by your own try/catch. Learn more: https://nextjs.org/docs/messages/ppr-caught-error`;
          e11.dynamicAccesses.push({ stack: e11.isDebugSkeleton ? Error().stack : void 0, expression: t11 }), sy.unstable_postpone(n10);
        }(e10.prerenderState, t10, r10);
        else if (e10.revalidate = 0, e10.isStaticGeneration) {
          let n10 = new sw(`Route ${r10} couldn't be rendered statically because it used \`${t10}\`. See more info here: https://nextjs.org/docs/messages/dynamic-server-error`);
          throw e10.dynamicUsageDescription = t10, e10.dynamicUsageStack = n10.stack, n10;
        }
      }
      function sS() {
        let e10 = "headers", t10 = ee.A.getStore();
        if (t10) {
          if (t10.forceStatic) return Z.seal(new Headers({}));
          sv(t10, e10);
        }
        return eP(e10).headers;
      }
      function sE() {
        let e10 = "cookies", t10 = ee.A.getStore();
        if (t10) {
          if (t10.forceStatic) return er.seal(new q.RequestCookies(new Headers({})));
          sv(t10, e10);
        }
        let r10 = eP(e10), n10 = sm.getStore();
        return (null == n10 ? void 0 : n10.isAction) || (null == n10 ? void 0 : n10.isAppRoute) ? r10.mutableCookies : r10.cookies;
      }
      async function sA(e10, t10) {
        return sh(new Request(sp("session", e10.get("x-forwarded-proto"), e10, process.env, t10), { headers: { cookie: e10.get("cookie") ?? "" } }), { ...t10, callbacks: { ...t10.callbacks, async session(...e11) {
          let r10 = await t10.callbacks?.session?.(...e11) ?? { ...e11[0].session, expires: e11[0].session.expires?.toISOString?.() ?? e11[0].session.expires };
          return { user: e11[0].user ?? e11[0].token, ...r10 };
        } } });
      }
      function sk(e10) {
        return "function" == typeof e10;
      }
      function sx(e10, t10) {
        return "function" == typeof e10 ? async (...r10) => {
          if (!r10.length) {
            let r11 = await sS(), n11 = await e10(void 0);
            return t10?.(n11), sA(r11, n11).then((e11) => e11.json());
          }
          if (r10[0] instanceof Request) {
            let n11 = r10[0], i11 = r10[1], a11 = await e10(n11);
            return t10?.(a11), sP([n11, i11], a11);
          }
          if (sk(r10[0])) {
            let n11 = r10[0];
            return async (...r11) => {
              let i11 = await e10(r11[0]);
              return t10?.(i11), sP(r11, i11, n11);
            };
          }
          let n10 = "req" in r10[0] ? r10[0].req : r10[0], i10 = "res" in r10[0] ? r10[0].res : r10[1], a10 = await e10(n10);
          return t10?.(a10), sA(new Headers(n10.headers), a10).then(async (e11) => {
            let t11 = await e11.json();
            for (let t12 of e11.headers.getSetCookie()) "headers" in i10 ? i10.headers.append("set-cookie", t12) : i10.appendHeader("set-cookie", t12);
            return t11;
          });
        } : (...t11) => {
          if (!t11.length) return Promise.resolve(sS()).then((t12) => sA(t12, e10).then((e11) => e11.json()));
          if (t11[0] instanceof Request) return sP([t11[0], t11[1]], e10);
          if (sk(t11[0])) {
            let r11 = t11[0];
            return async (...t12) => sP(t12, e10, r11).then((e11) => e11);
          }
          let r10 = "req" in t11[0] ? t11[0].req : t11[0], n10 = "res" in t11[0] ? t11[0].res : t11[1];
          return sA(new Headers(r10.headers), e10).then(async (e11) => {
            let t12 = await e11.json();
            for (let t13 of e11.headers.getSetCookie()) "headers" in n10 ? n10.headers.append("set-cookie", t13) : n10.appendHeader("set-cookie", t13);
            return t12;
          });
        };
      }
      async function sP(e10, t10, r10) {
        let n10 = sf(e10[0]), i10 = await sA(n10.headers, t10), a10 = await i10.json(), o10 = true;
        t10.callbacks?.authorized && (o10 = await t10.callbacks.authorized({ request: n10, auth: a10 }));
        let s2 = J.next?.();
        if (o10 instanceof Response) {
          s2 = o10;
          let e11 = o10.headers.get("Location"), { pathname: r11 } = n10.nextUrl;
          e11 && function(e12, t11, r12) {
            let n11 = t11.replace(`${e12}/`, ""), i11 = Object.values(r12.pages ?? {});
            return (sT.has(n11) || i11.includes(t11)) && t11 === e12;
          }(r11, new URL(e11).pathname, t10) && (o10 = true);
        } else if (r10) n10.auth = a10, s2 = await r10(n10, e10[1]) ?? J.next();
        else if (!o10) {
          let e11 = t10.pages?.signIn ?? `${t10.basePath}/signin`;
          if (n10.nextUrl.pathname !== e11) {
            let t11 = n10.nextUrl.clone();
            t11.pathname = e11, t11.searchParams.set("callbackUrl", n10.nextUrl.href), s2 = J.redirect(t11);
          }
        }
        let l2 = new Response(s2?.body, s2);
        for (let e11 of i10.headers.getSetCookie()) l2.headers.append("set-cookie", e11);
        return l2;
      }
      let sT = /* @__PURE__ */ new Set(["providers", "session", "csrf", "signin", "signout", "callback", "verify-request", "error"]);
      !function(e10) {
        e10[e10.SeeOther = 303] = "SeeOther", e10[e10.TemporaryRedirect = 307] = "TemporaryRedirect", e10[e10.PermanentRedirect = 308] = "PermanentRedirect";
      }(u || (u = {}));
      let sC = "NEXT_REDIRECT";
      function sO(e10, t10) {
        void 0 === t10 && (t10 = "replace");
        let r10 = sm.getStore();
        throw function(e11, t11, r11) {
          void 0 === r11 && (r11 = u.TemporaryRedirect);
          let n10 = Error(sC);
          n10.digest = sC + ";" + t11 + ";" + e11 + ";" + r11 + ";";
          let i10 = ex.getStore();
          return i10 && (n10.mutableCookies = i10.mutableCookies), n10;
        }(e10, t10, (null == r10 ? void 0 : r10.isAction) ? u.SeeOther : u.TemporaryRedirect);
      }
      async function sR(e10, t10 = {}, r10, n10) {
        let i10 = new Headers(await sS()), { redirect: a10 = true, redirectTo: o10, ...s2 } = t10 instanceof FormData ? Object.fromEntries(t10) : t10, l2 = o10?.toString() ?? i10.get("Referer") ?? "/", c2 = sp("signin", i10.get("x-forwarded-proto"), i10, process.env, n10);
        if (!e10) return c2.searchParams.append("callbackUrl", l2), a10 && sO(c2.toString()), c2.toString();
        let u2 = `${c2}/${e10}?${new URLSearchParams(r10)}`, d2 = {};
        for (let t11 of n10.providers) {
          let { options: r11, ...n11 } = "function" == typeof t11 ? t11() : t11, i11 = r11?.id ?? n11.id;
          if (i11 === e10) {
            d2 = { id: i11, type: r11?.type ?? n11.type };
            break;
          }
        }
        if (!d2.id) {
          let e11 = `${c2}?${new URLSearchParams({ callbackUrl: l2 })}`;
          return a10 && sO(e11), e11;
        }
        "credentials" === d2.type && (u2 = u2.replace("signin", "callback")), i10.set("Content-Type", "application/x-www-form-urlencoded");
        let p2 = new Request(u2, { method: "POST", headers: i10, body: new URLSearchParams({ ...s2, callbackUrl: l2 }) }), h2 = await sh(p2, { ...n10, raw: nT, skipCSRFCheck: nP }), f2 = await sE();
        for (let e11 of h2?.cookies ?? []) f2.set(e11.name, e11.value, e11.options);
        let g2 = (h2 instanceof Response ? h2.headers.get("Location") : h2.redirect) ?? u2;
        return a10 ? sO(g2) : g2;
      }
      async function sI(e10, t10) {
        let r10 = new Headers(await sS());
        r10.set("Content-Type", "application/x-www-form-urlencoded");
        let n10 = sp("signout", r10.get("x-forwarded-proto"), r10, process.env, t10), i10 = new URLSearchParams({ callbackUrl: e10?.redirectTo ?? r10.get("Referer") ?? "/" }), a10 = new Request(n10, { method: "POST", headers: r10, body: i10 }), o10 = await sh(a10, { ...t10, raw: nT, skipCSRFCheck: nP }), s2 = await sE();
        for (let e11 of o10?.cookies ?? []) s2.set(e11.name, e11.value, e11.options);
        return e10?.redirect ?? true ? sO(o10.redirect) : o10;
      }
      async function sN(e10, t10) {
        let r10 = new Headers(await sS());
        r10.set("Content-Type", "application/json");
        let n10 = new Request(sp("session", r10.get("x-forwarded-proto"), r10, process.env, t10), { method: "POST", headers: r10, body: JSON.stringify({ data: e10 }) }), i10 = await sh(n10, { ...t10, raw: nT, skipCSRFCheck: nP }), a10 = await sE();
        for (let e11 of i10?.cookies ?? []) a10.set(e11.name, e11.value, e11.options);
        return i10.body;
      }
      function s$(e10) {
        let t10 = {};
        for (let r10 in e10) void 0 !== e10[r10] && (t10[r10] = e10[r10]);
        return { data: t10 };
      }
      !function(e10) {
        e10.push = "push", e10.replace = "replace";
      }(d || (d = {}));
      var sU = r(673);
      let { handlers: sD, auth: sM, signIn: sj, signOut: sL } = function(e10) {
        if ("function" == typeof e10) {
          let t11 = async (t12) => {
            let r10 = await e10(t12);
            return sg(r10), sh(sf(t12), r10);
          };
          return { handlers: { GET: t11, POST: t11 }, auth: sx(e10, (e11) => sg(e11)), signIn: async (t12, r10, n10) => {
            let i10 = await e10(void 0);
            return sg(i10), sR(t12, r10, n10, i10);
          }, signOut: async (t12) => {
            let r10 = await e10(void 0);
            return sg(r10), sI(t12, r10);
          }, unstable_update: async (t12) => {
            let r10 = await e10(void 0);
            return sg(r10), sN(t12, r10);
          } };
        }
        sg(e10);
        let t10 = (t11) => sh(sf(t11), e10);
        return { handlers: { GET: t10, POST: t10 }, auth: sx(e10), signIn: (t11, r10, n10) => sR(t11, r10, n10, e10), signOut: (t11) => sI(t11, e10), unstable_update: (t11) => sN(t11, e10) };
      }({ adapter: /* @__PURE__ */ function(e10) {
        return { createUser: ({ id: t10, ...r10 }) => e10.user.create(s$(r10)), getUser: (t10) => e10.user.findUnique({ where: { id: t10 } }), getUserByEmail: (t10) => e10.user.findUnique({ where: { email: t10 } }), async getUserByAccount(t10) {
          let r10 = await e10.account.findUnique({ where: { provider_providerAccountId: t10 }, include: { user: true } });
          return r10?.user ?? null;
        }, updateUser: ({ id: t10, ...r10 }) => e10.user.update({ where: { id: t10 }, ...s$(r10) }), deleteUser: (t10) => e10.user.delete({ where: { id: t10 } }), linkAccount: (t10) => e10.account.create({ data: t10 }), unlinkAccount: (t10) => e10.account.delete({ where: { provider_providerAccountId: t10 } }), async getSessionAndUser(t10) {
          let r10 = await e10.session.findUnique({ where: { sessionToken: t10 }, include: { user: true } });
          if (!r10) return null;
          let { user: n10, ...i10 } = r10;
          return { user: n10, session: i10 };
        }, createSession: (t10) => e10.session.create(s$(t10)), updateSession: (t10) => e10.session.update({ where: { sessionToken: t10.sessionToken }, ...s$(t10) }), deleteSession: (t10) => e10.session.delete({ where: { sessionToken: t10 } }), async createVerificationToken(t10) {
          let r10 = await e10.verificationToken.create(s$(t10));
          return "id" in r10 && r10.id && delete r10.id, r10;
        }, async useVerificationToken(t10) {
          try {
            let r10 = await e10.verificationToken.delete({ where: { identifier_token: t10 } });
            return "id" in r10 && r10.id && delete r10.id, r10;
          } catch (e11) {
            if (e11 && "object" == typeof e11 && "code" in e11 && "P2025" === e11.code) return null;
            throw e11;
          }
        }, getAccount: async (t10, r10) => e10.account.findFirst({ where: { providerAccountId: t10, provider: r10 } }), createAuthenticator: async (t10) => e10.authenticator.create(s$(t10)), getAuthenticator: async (t10) => e10.authenticator.findUnique({ where: { credentialID: t10 } }), listAuthenticatorsByUserId: async (t10) => e10.authenticator.findMany({ where: { userId: t10 } }), updateAuthenticatorCounter: async (t10, r10) => e10.authenticator.update({ where: { credentialID: t10 }, data: { counter: r10 } }) };
      }(globalThis.prisma ?? new sU.PrismaClient()), providers: [function(e10) {
        return { id: "google", name: "Google", type: "oidc", issuer: "https://accounts.google.com", style: { brandColor: "#1a73e8" }, options: e10 };
      }, { id: "credentials", name: "Credentials", type: "credentials", credentials: {}, authorize: () => null, options: { name: "\uD14C\uC2A4\uD2B8 \uB85C\uADF8\uC778", credentials: { email: { label: "\uC774\uBA54\uC77C", type: "email" } }, authorize: async (e10) => null } }], session: { strategy: "jwt" }, pages: { signIn: "/login" }, callbacks: { jwt: async ({ token: e10, user: t10 }) => (t10 && (e10.id = t10.id), e10), session: async ({ session: e10, token: t10 }) => (t10.id && (e10.user.id = t10.id), e10) } }), sq = sM((e10) => {
        let { pathname: t10 } = e10.nextUrl;
        if (!(["/", "/login"].includes(t10) || t10.startsWith("/api/auth") || t10.startsWith("/_next") || t10.includes(".")) && !e10.auth) {
          let r10 = new URL("/login", e10.url);
          return r10.searchParams.set("callbackUrl", t10), Response.redirect(r10);
        }
      }), sH = { matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"] }, sV = { ...h }, sF = sV.middleware || sV.default, sW = "/src/middleware";
      if ("function" != typeof sF) throw Error(`The Middleware "${sW}" must export a \`middleware\` or a \`default\` function`);
      function sB(e10) {
        return eN({ ...e10, page: sW, handler: sF });
      }
    }, 938: (e) => {
      e.exports = wasm_8ced8cceb8eccc002dffe42c7b6658c446f622f0;
    }, 671: (e, t, r) => {
      e.exports = { ...r(281) };
    }, 442: (e, t, r) => {
      "use strict";
      let n;
      e = r.nmd(e);
      var i = Object.defineProperty, a = Object.getOwnPropertyDescriptor, o = Object.getOwnPropertyNames, s = Object.prototype.hasOwnProperty, l = {};
      ((e10, t2) => {
        for (var r2 in t2) i(e10, r2, { get: t2[r2], enumerable: true });
      })(l, { QueryEngine: () => I, __wbg_String_88810dfeb4021902: () => ef, __wbg_buffer_344d9b41efe96da7: () => em, __wbg_call_53fc3abd42e24ec8: () => eW, __wbg_call_669127b9d730c650: () => eO, __wbg_crypto_58f13aa23ffcb166: () => eS, __wbg_done_bc26bf4ada718266: () => e$, __wbg_entries_6d727b73ee02b7ce: () => e0, __wbg_getRandomValues_504510b5564925af: () => e_, __wbg_getTime_ed6ee333b702f8fc: () => F, __wbg_get_2aff440840bb6202: () => eM, __wbg_get_4a9aa5157afeb382: () => eR, __wbg_get_94990005bd6ca07c: () => eh, __wbg_getwithrefkey_5e6d9547403deab8: () => ed, __wbg_globalThis_17eff828815f7d84: () => eq, __wbg_global_46f939f6541643c5: () => eH, __wbg_has_cdf8b85f6e903c80: () => q, __wbg_instanceof_ArrayBuffer_c7cc317e5c29cc0d: () => eZ, __wbg_instanceof_Promise_cfbcc42300367513: () => K, __wbg_instanceof_Uint8Array_19e6f142a5e7e1e1: () => eY, __wbg_isArray_38525be7442aa21e: () => eF, __wbg_isSafeInteger_c38b0a16d0c7cef7: () => eB, __wbg_iterator_7ee1a391d310f8e4: () => z, __wbg_length_a5587d6cd79ab197: () => ez, __wbg_length_cace2e0b3ddc0502: () => G, __wbg_msCrypto_abcb1295e768d1f2: () => eP, __wbg_new0_ad75dd38f92424e2: () => V, __wbg_new_08236689f0afb357: () => ei, __wbg_new_1b94180eeb48f2a2: () => eo, __wbg_new_c728d68b8b34487e: () => es, __wbg_new_d8a000788389a31e: () => ew, __wbg_new_feb65b865d980ae2: () => U, __wbg_newnoargs_ccdcae30fd002262: () => eV, __wbg_newwithbyteoffsetandlength_2dc04d99088b15e3: () => ey, __wbg_newwithlength_13b5319ab422dcf6: () => eT, __wbg_next_15da6a3df9290720: () => eD, __wbg_next_1989a20442400aaa: () => eN, __wbg_node_523d7bd03ef69fba: () => ek, __wbg_now_28a6b413aca4a96a: () => eQ, __wbg_now_4579335d3581594c: () => B, __wbg_now_8ed1a4454e40ecd1: () => W, __wbg_parse_3f0cb48976ca4123: () => H, __wbg_process_5b786e71d465a513: () => eE, __wbg_push_fd3233d09cf81821: () => ep, __wbg_randomFillSync_a0d98aa11c81fe89: () => ev, __wbg_require_2784e593a4674877: () => ex, __wbg_resolve_a3252b2860f0a09e: () => e9, __wbg_self_3fad056edded10bd: () => ej, __wbg_setTimeout_631fe61f31fa2fad: () => D, __wbg_set_0ac78a2bc07da03c: () => ea, __wbg_set_3355b9f2d3092e3b: () => el, __wbg_set_40f7786a25a9cc7e: () => eK, __wbg_set_841ac57cff3d672b: () => eu, __wbg_set_dcfd613a3420f908: () => eG, __wbg_set_wasm: () => u, __wbg_stringify_4039297315a25b00: () => eJ, __wbg_subarray_6ca5cfa7fbb9abbe: () => eb, __wbg_then_1bbc9edafd859b06: () => e8, __wbg_then_89e1c559530b85cf: () => e4, __wbg_valueOf_ff4b62641803432a: () => eI, __wbg_value_0570714ff7d75f35: () => eU, __wbg_versions_c2ab80650590b6a2: () => eA, __wbg_window_a4f46c98a61d4089: () => eL, __wbindgen_bigint_from_i64: () => Z, __wbindgen_bigint_from_u64: () => et, __wbindgen_bigint_get_as_i64: () => e2, __wbindgen_boolean_get: () => Q, __wbindgen_cb_drop: () => e3, __wbindgen_closure_wrapper6700: () => e7, __wbindgen_debug_string: () => e5, __wbindgen_error_new: () => $, __wbindgen_in: () => ee, __wbindgen_is_bigint: () => X, __wbindgen_is_function: () => eC, __wbindgen_is_object: () => J, __wbindgen_is_string: () => ec, __wbindgen_is_undefined: () => L, __wbindgen_jsval_eq: () => er, __wbindgen_jsval_loose_eq: () => eX, __wbindgen_memory: () => eg, __wbindgen_number_get: () => Y, __wbindgen_number_new: () => en, __wbindgen_object_clone_ref: () => j, __wbindgen_object_drop_ref: () => e6, __wbindgen_string_get: () => N, __wbindgen_string_new: () => M, __wbindgen_throw: () => e1, debug_panic: () => C, getBuildTimeInfo: () => T }), e.exports = ((e10, t2, r2, n2) => {
        if (t2 && "object" == typeof t2 || "function" == typeof t2) for (let l2 of o(t2)) s.call(e10, l2) || l2 === r2 || i(e10, l2, { get: () => t2[l2], enumerable: !(n2 = a(t2, l2)) || n2.enumerable });
        return e10;
      })(i({}, "__esModule", { value: true }), l);
      var c = () => {
      };
      function u(e10) {
        n = e10;
      }
      c.prototype = c;
      let d = Array(128).fill(void 0);
      d.push(void 0, null, true, false);
      let p = 0, h = null;
      function f() {
        return (null === h || 0 === h.byteLength) && (h = new Uint8Array(n.memory.buffer)), h;
      }
      let g = new (typeof TextEncoder > "u" ? (0, e.require)("util").TextEncoder : TextEncoder)("utf-8"), m = "function" == typeof g.encodeInto ? function(e10, t2) {
        return g.encodeInto(e10, t2);
      } : function(e10, t2) {
        let r2 = g.encode(e10);
        return t2.set(r2), { read: e10.length, written: r2.length };
      };
      function y(e10, t2, r2) {
        if (void 0 === r2) {
          let r3 = g.encode(e10), n3 = t2(r3.length, 1) >>> 0;
          return f().subarray(n3, n3 + r3.length).set(r3), p = r3.length, n3;
        }
        let n2 = e10.length, i2 = t2(n2, 1) >>> 0, a2 = f(), o2 = 0;
        for (; o2 < n2; o2++) {
          let t3 = e10.charCodeAt(o2);
          if (t3 > 127) break;
          a2[i2 + o2] = t3;
        }
        if (o2 !== n2) {
          0 !== o2 && (e10 = e10.slice(o2)), i2 = r2(i2, n2, n2 = o2 + 3 * e10.length, 1) >>> 0;
          let t3 = m(e10, f().subarray(i2 + o2, i2 + n2));
          o2 += t3.written, i2 = r2(i2, n2, o2, 1) >>> 0;
        }
        return p = o2, i2;
      }
      function w(e10) {
        return null == e10;
      }
      let b = null;
      function _() {
        return (null === b || true === b.buffer.detached || void 0 === b.buffer.detached && b.buffer !== n.memory.buffer) && (b = new DataView(n.memory.buffer)), b;
      }
      let v = new (typeof TextDecoder > "u" ? (0, e.require)("util").TextDecoder : TextDecoder)("utf-8", { ignoreBOM: true, fatal: true });
      function S(e10, t2) {
        return e10 >>>= 0, v.decode(f().subarray(e10, e10 + t2));
      }
      v.decode();
      let E = d.length;
      function A(e10) {
        E === d.length && d.push(d.length + 1);
        let t2 = E;
        return E = d[t2], d[t2] = e10, t2;
      }
      function k(e10) {
        let t2 = d[e10];
        return e10 < 132 || (d[e10] = E, E = e10), t2;
      }
      let x = typeof FinalizationRegistry > "u" ? { register: () => {
      }, unregister: () => {
      } } : new FinalizationRegistry((e10) => {
        n.__wbindgen_export_2.get(e10.dtor)(e10.a, e10.b);
      });
      function P(e10, t2, r2) {
        n._dyn_core__ops__function__FnMut__A____Output___R_as_wasm_bindgen__closure__WasmClosure___describe__invoke__h9eef02caf99553a1(e10, t2, A(r2));
      }
      function T() {
        return k(n.getBuildTimeInfo());
      }
      function C(e10) {
        try {
          let a2 = n.__wbindgen_add_to_stack_pointer(-16);
          var t2 = w(e10) ? 0 : y(e10, n.__wbindgen_malloc, n.__wbindgen_realloc), r2 = p;
          n.debug_panic(a2, t2, r2);
          var i2 = _().getInt32(a2 + 0, true);
          if (_().getInt32(a2 + 4, true)) throw k(i2);
        } finally {
          n.__wbindgen_add_to_stack_pointer(16);
        }
      }
      function O(e10, t2) {
        try {
          return e10.apply(this, t2);
        } catch (e11) {
          n.__wbindgen_exn_store(A(e11));
        }
      }
      let R = typeof FinalizationRegistry > "u" ? { register: () => {
      }, unregister: () => {
      } } : new FinalizationRegistry((e10) => n.__wbg_queryengine_free(e10 >>> 0, 1));
      class I {
        __destroy_into_raw() {
          let e10 = this.__wbg_ptr;
          return this.__wbg_ptr = 0, R.unregister(this), e10;
        }
        free() {
          let e10 = this.__destroy_into_raw();
          n.__wbg_queryengine_free(e10, 0);
        }
        constructor(e10, t2, r2) {
          try {
            let o2 = n.__wbindgen_add_to_stack_pointer(-16);
            n.queryengine_new(o2, A(e10), A(t2), A(r2));
            var i2 = _().getInt32(o2 + 0, true), a2 = _().getInt32(o2 + 4, true);
            if (_().getInt32(o2 + 8, true)) throw k(a2);
            return this.__wbg_ptr = i2 >>> 0, R.register(this, this.__wbg_ptr, this), this;
          } finally {
            n.__wbindgen_add_to_stack_pointer(16);
          }
        }
        connect(e10) {
          let t2 = y(e10, n.__wbindgen_malloc, n.__wbindgen_realloc), r2 = p;
          return k(n.queryengine_connect(this.__wbg_ptr, t2, r2));
        }
        disconnect(e10) {
          let t2 = y(e10, n.__wbindgen_malloc, n.__wbindgen_realloc), r2 = p;
          return k(n.queryengine_disconnect(this.__wbg_ptr, t2, r2));
        }
        query(e10, t2, r2) {
          let i2 = y(e10, n.__wbindgen_malloc, n.__wbindgen_realloc), a2 = p, o2 = y(t2, n.__wbindgen_malloc, n.__wbindgen_realloc), s2 = p;
          var l2 = w(r2) ? 0 : y(r2, n.__wbindgen_malloc, n.__wbindgen_realloc), c2 = p;
          return k(n.queryengine_query(this.__wbg_ptr, i2, a2, o2, s2, l2, c2));
        }
        startTransaction(e10, t2) {
          let r2 = y(e10, n.__wbindgen_malloc, n.__wbindgen_realloc), i2 = p, a2 = y(t2, n.__wbindgen_malloc, n.__wbindgen_realloc), o2 = p;
          return k(n.queryengine_startTransaction(this.__wbg_ptr, r2, i2, a2, o2));
        }
        commitTransaction(e10, t2) {
          let r2 = y(e10, n.__wbindgen_malloc, n.__wbindgen_realloc), i2 = p, a2 = y(t2, n.__wbindgen_malloc, n.__wbindgen_realloc), o2 = p;
          return k(n.queryengine_commitTransaction(this.__wbg_ptr, r2, i2, a2, o2));
        }
        rollbackTransaction(e10, t2) {
          let r2 = y(e10, n.__wbindgen_malloc, n.__wbindgen_realloc), i2 = p, a2 = y(t2, n.__wbindgen_malloc, n.__wbindgen_realloc), o2 = p;
          return k(n.queryengine_rollbackTransaction(this.__wbg_ptr, r2, i2, a2, o2));
        }
        metrics(e10) {
          let t2 = y(e10, n.__wbindgen_malloc, n.__wbindgen_realloc), r2 = p;
          return k(n.queryengine_metrics(this.__wbg_ptr, t2, r2));
        }
      }
      function N(e10, t2) {
        let r2 = d[t2], i2 = "string" == typeof r2 ? r2 : void 0;
        var a2 = w(i2) ? 0 : y(i2, n.__wbindgen_malloc, n.__wbindgen_realloc), o2 = p;
        _().setInt32(e10 + 4, o2, true), _().setInt32(e10 + 0, a2, true);
      }
      function $(e10, t2) {
        return A(Error(S(e10, t2)));
      }
      function U(e10, t2) {
        try {
          var r2 = { a: e10, b: t2 };
          let i2 = new Promise((e11, t3) => {
            let i3 = r2.a;
            r2.a = 0;
            try {
              var a2;
              return a2 = r2.b, void n.wasm_bindgen__convert__closures__invoke2_mut__h174c8485536aed69(i3, a2, A(e11), A(t3));
            } finally {
              r2.a = i3;
            }
          });
          return A(i2);
        } finally {
          r2.a = r2.b = 0;
        }
      }
      function D(e10, t2) {
        return setTimeout(d[e10], t2 >>> 0);
      }
      function M(e10, t2) {
        return A(S(e10, t2));
      }
      function j(e10) {
        return A(d[e10]);
      }
      function L(e10) {
        return void 0 === d[e10];
      }
      function q() {
        return O(function(e10, t2) {
          return Reflect.has(d[e10], d[t2]);
        }, arguments);
      }
      function H() {
        return O(function(e10, t2) {
          return A(JSON.parse(S(e10, t2)));
        }, arguments);
      }
      function V() {
        return A(/* @__PURE__ */ new Date());
      }
      function F(e10) {
        return d[e10].getTime();
      }
      function W(e10) {
        return d[e10].now();
      }
      function B() {
        return Date.now();
      }
      function K(e10) {
        let t2;
        try {
          t2 = d[e10] instanceof Promise;
        } catch {
          t2 = false;
        }
        return t2;
      }
      function J(e10) {
        let t2 = d[e10];
        return "object" == typeof t2 && null !== t2;
      }
      function G(e10) {
        return d[e10].length;
      }
      function z() {
        return A(Symbol.iterator);
      }
      function Q(e10) {
        let t2 = d[e10];
        return "boolean" == typeof t2 ? t2 ? 1 : 0 : 2;
      }
      function X(e10) {
        return "bigint" == typeof d[e10];
      }
      function Y(e10, t2) {
        let r2 = d[t2], n2 = "number" == typeof r2 ? r2 : void 0;
        _().setFloat64(e10 + 8, w(n2) ? 0 : n2, true), _().setInt32(e10 + 0, !w(n2), true);
      }
      function Z(e10) {
        return A(e10);
      }
      function ee(e10, t2) {
        return d[e10] in d[t2];
      }
      function et(e10) {
        return A(BigInt.asUintN(64, e10));
      }
      function er(e10, t2) {
        return d[e10] === d[t2];
      }
      function en(e10) {
        return A(e10);
      }
      function ei() {
        return A([]);
      }
      function ea(e10, t2, r2) {
        d[e10][t2 >>> 0] = k(r2);
      }
      function eo() {
        return A(/* @__PURE__ */ new Map());
      }
      function es() {
        return A({});
      }
      function el(e10, t2, r2) {
        return A(d[e10].set(d[t2], d[r2]));
      }
      function ec(e10) {
        return "string" == typeof d[e10];
      }
      function eu(e10, t2, r2) {
        d[e10][k(t2)] = k(r2);
      }
      function ed(e10, t2) {
        return A(d[e10][d[t2]]);
      }
      function ep(e10, t2) {
        return d[e10].push(d[t2]);
      }
      function eh() {
        return O(function(e10, t2) {
          return A(d[e10][k(t2)]);
        }, arguments);
      }
      function ef(e10, t2) {
        let r2 = y(String(d[t2]), n.__wbindgen_malloc, n.__wbindgen_realloc), i2 = p;
        _().setInt32(e10 + 4, i2, true), _().setInt32(e10 + 0, r2, true);
      }
      function eg() {
        return A(n.memory);
      }
      function em(e10) {
        return A(d[e10].buffer);
      }
      function ey(e10, t2, r2) {
        return A(new Uint8Array(d[e10], t2 >>> 0, r2 >>> 0));
      }
      function ew(e10) {
        return A(new Uint8Array(d[e10]));
      }
      function eb(e10, t2, r2) {
        return A(d[e10].subarray(t2 >>> 0, r2 >>> 0));
      }
      function e_() {
        return O(function(e10, t2) {
          d[e10].getRandomValues(d[t2]);
        }, arguments);
      }
      function ev() {
        return O(function(e10, t2) {
          d[e10].randomFillSync(k(t2));
        }, arguments);
      }
      function eS(e10) {
        return A(d[e10].crypto);
      }
      function eE(e10) {
        return A(d[e10].process);
      }
      function eA(e10) {
        return A(d[e10].versions);
      }
      function ek(e10) {
        return A(d[e10].node);
      }
      function ex() {
        return O(function() {
          return A(e.require);
        }, arguments);
      }
      function eP(e10) {
        return A(d[e10].msCrypto);
      }
      function eT(e10) {
        return A(new Uint8Array(e10 >>> 0));
      }
      function eC(e10) {
        return "function" == typeof d[e10];
      }
      function eO() {
        return O(function(e10, t2) {
          return A(d[e10].call(d[t2]));
        }, arguments);
      }
      function eR(e10, t2) {
        return A(d[e10][t2 >>> 0]);
      }
      function eI(e10) {
        return d[e10].valueOf();
      }
      function eN() {
        return O(function(e10) {
          return A(d[e10].next());
        }, arguments);
      }
      function e$(e10) {
        return d[e10].done;
      }
      function eU(e10) {
        return A(d[e10].value);
      }
      function eD(e10) {
        return A(d[e10].next);
      }
      function eM() {
        return O(function(e10, t2) {
          return A(Reflect.get(d[e10], d[t2]));
        }, arguments);
      }
      function ej() {
        return O(function() {
          return A(self.self);
        }, arguments);
      }
      function eL() {
        return O(function() {
          return A(window.window);
        }, arguments);
      }
      function eq() {
        return O(function() {
          return A(globalThis.globalThis);
        }, arguments);
      }
      function eH() {
        return O(function() {
          return A(r.g.global);
        }, arguments);
      }
      function eV(e10, t2) {
        return A(new c(S(e10, t2)));
      }
      function eF(e10) {
        return Array.isArray(d[e10]);
      }
      function eW() {
        return O(function(e10, t2, r2) {
          return A(d[e10].call(d[t2], d[r2]));
        }, arguments);
      }
      function eB(e10) {
        return Number.isSafeInteger(d[e10]);
      }
      function eK() {
        return O(function(e10, t2, r2) {
          return Reflect.set(d[e10], d[t2], d[r2]);
        }, arguments);
      }
      function eJ() {
        return O(function(e10) {
          return A(JSON.stringify(d[e10]));
        }, arguments);
      }
      function eG(e10, t2, r2) {
        d[e10].set(d[t2], r2 >>> 0);
      }
      function ez(e10) {
        return d[e10].length;
      }
      function eQ() {
        return O(function() {
          return Date.now();
        }, arguments);
      }
      function eX(e10, t2) {
        return d[e10] == d[t2];
      }
      function eY(e10) {
        let t2;
        try {
          t2 = d[e10] instanceof Uint8Array;
        } catch {
          t2 = false;
        }
        return t2;
      }
      function eZ(e10) {
        let t2;
        try {
          t2 = d[e10] instanceof ArrayBuffer;
        } catch {
          t2 = false;
        }
        return t2;
      }
      function e0(e10) {
        return A(Object.entries(d[e10]));
      }
      function e1(e10, t2) {
        throw Error(S(e10, t2));
      }
      function e2(e10, t2) {
        let r2 = d[t2], n2 = "bigint" == typeof r2 ? r2 : void 0;
        _().setBigInt64(e10 + 8, w(n2) ? BigInt(0) : n2, true), _().setInt32(e10 + 0, !w(n2), true);
      }
      function e5(e10, t2) {
        let r2 = y(function e11(t3) {
          let r3;
          let n2 = typeof t3;
          if ("number" == n2 || "boolean" == n2 || null == t3) return `${t3}`;
          if ("string" == n2) return `"${t3}"`;
          if ("symbol" == n2) {
            let e12 = t3.description;
            return null == e12 ? "Symbol" : `Symbol(${e12})`;
          }
          if ("function" == n2) {
            let e12 = t3.name;
            return "string" == typeof e12 && e12.length > 0 ? `Function(${e12})` : "Function";
          }
          if (Array.isArray(t3)) {
            let r4 = t3.length, n3 = "[";
            r4 > 0 && (n3 += e11(t3[0]));
            for (let i4 = 1; i4 < r4; i4++) n3 += ", " + e11(t3[i4]);
            return n3 + "]";
          }
          let i3 = /\[object ([^\]]+)\]/.exec(toString.call(t3));
          if (!(i3.length > 1)) return toString.call(t3);
          if ("Object" == (r3 = i3[1])) try {
            return "Object(" + JSON.stringify(t3) + ")";
          } catch {
            return "Object";
          }
          return t3 instanceof Error ? `${t3.name}: ${t3.message}
${t3.stack}` : r3;
        }(d[t2]), n.__wbindgen_malloc, n.__wbindgen_realloc), i2 = p;
        _().setInt32(e10 + 4, i2, true), _().setInt32(e10 + 0, r2, true);
      }
      function e3(e10) {
        let t2 = k(e10).original;
        return 1 == t2.cnt-- && (t2.a = 0, true);
      }
      function e6(e10) {
        k(e10);
      }
      function e4(e10, t2) {
        return A(d[e10].then(d[t2]));
      }
      function e8(e10, t2, r2) {
        return A(d[e10].then(d[t2], d[r2]));
      }
      function e9(e10) {
        return A(Promise.resolve(d[e10]));
      }
      function e7(e10, t2, r2) {
        return A(function(e11, t3, r3, i2) {
          let a2 = { a: e11, b: t3, cnt: 1, dtor: 530 }, o2 = (...e12) => {
            a2.cnt++;
            let t4 = a2.a;
            a2.a = 0;
            try {
              return i2(t4, a2.b, ...e12);
            } finally {
              0 == --a2.cnt ? (n.__wbindgen_export_2.get(a2.dtor)(t4, a2.b), x.unregister(a2)) : a2.a = t4;
            }
          };
          return o2.original = a2, x.register(o2, a2, a2), o2;
        }(e10, t2, 0, P));
      }
    }, 281: (e, t, r) => {
      Object.defineProperty(t, "__esModule", { value: true });
      let { PrismaClientKnownRequestError: n, PrismaClientUnknownRequestError: i, PrismaClientRustPanicError: a, PrismaClientInitializationError: o, PrismaClientValidationError: s, NotFoundError: l, getPrismaClient: c, sqltag: u, empty: d, join: p, raw: h, skip: f, Decimal: g, Debug: m, objectEnumValues: y, makeStrictEnum: w, Extensions: b, warnOnce: _, defineDmmfProperty: v, Public: S, getRuntime: E } = r(523), A = {};
      t.Prisma = A, t.$Enums = {}, A.prismaVersion = { client: "5.22.0", engine: "605197351a3c8bdd595af2d2a9bc3025bca48ea2" }, A.PrismaClientKnownRequestError = n, A.PrismaClientUnknownRequestError = i, A.PrismaClientRustPanicError = a, A.PrismaClientInitializationError = o, A.PrismaClientValidationError = s, A.NotFoundError = l, A.Decimal = g, A.sql = u, A.empty = d, A.join = p, A.raw = h, A.validator = S.validator, A.getExtensionContext = b.getExtensionContext, A.defineExtension = b.defineExtension, A.DbNull = y.instances.DbNull, A.JsonNull = y.instances.JsonNull, A.AnyNull = y.instances.AnyNull, A.NullTypes = { DbNull: y.classes.DbNull, JsonNull: y.classes.JsonNull, AnyNull: y.classes.AnyNull }, t.Prisma.TransactionIsolationLevel = w({ Serializable: "Serializable" }), t.Prisma.AccountScalarFieldEnum = { id: "id", userId: "userId", type: "type", provider: "provider", providerAccountId: "providerAccountId", refresh_token: "refresh_token", access_token: "access_token", expires_at: "expires_at", token_type: "token_type", scope: "scope", id_token: "id_token", session_state: "session_state" }, t.Prisma.SessionScalarFieldEnum = { id: "id", sessionToken: "sessionToken", userId: "userId", expires: "expires" }, t.Prisma.VerificationTokenScalarFieldEnum = { identifier: "identifier", token: "token", expires: "expires" }, t.Prisma.UserScalarFieldEnum = { id: "id", name: "name", email: "email", emailVerified: "emailVerified", image: "image", subscription: "subscription", createdAt: "createdAt", updatedAt: "updatedAt" }, t.Prisma.PetScalarFieldEnum = { id: "id", userId: "userId", name: "name", species: "species", photoUrl: "photoUrl", birthday: "birthday", adoptedAt: "adoptedAt", passedAt: "passedAt", personality: "personality", createdAt: "createdAt", updatedAt: "updatedAt" }, t.Prisma.PetPhotoScalarFieldEnum = { id: "id", petId: "petId", photoData: "photoData", caption: "caption", createdAt: "createdAt" }, t.Prisma.PetMessageScalarFieldEnum = { id: "id", petId: "petId", role: "role", content: "content", scheduledAt: "scheduledAt", deliveredAt: "deliveredAt", createdAt: "createdAt" }, t.Prisma.WalletScalarFieldEnum = { id: "id", userId: "userId", balance: "balance", expiresAt: "expiresAt", createdAt: "createdAt", updatedAt: "updatedAt" }, t.Prisma.CodeRedemptionScalarFieldEnum = { id: "id", userId: "userId", code: "code", credits: "credits", usedAt: "usedAt" }, t.Prisma.SortOrder = { asc: "asc", desc: "desc" }, t.Prisma.NullsOrder = { first: "first", last: "last" }, t.Prisma.ModelName = { Account: "Account", Session: "Session", VerificationToken: "VerificationToken", User: "User", Pet: "Pet", PetPhoto: "PetPhoto", PetMessage: "PetMessage", Wallet: "Wallet", CodeRedemption: "CodeRedemption" };
      let k = { generator: { name: "client", provider: { fromEnvVar: null, value: "prisma-client-js" }, output: { value: "/Users/yuseong/Desktop/hologram-pet/node_modules/@prisma/client", fromEnvVar: null }, config: { engineType: "library" }, binaryTargets: [{ fromEnvVar: null, value: "darwin-arm64", native: true }], previewFeatures: ["driverAdapters"], sourceFilePath: "/Users/yuseong/Desktop/hologram-pet/prisma/schema.prisma" }, relativeEnvPaths: { rootEnvPath: null, schemaEnvPath: "../../../.env" }, relativePath: "../../../prisma", clientVersion: "5.22.0", engineVersion: "605197351a3c8bdd595af2d2a9bc3025bca48ea2", datasourceNames: ["db"], activeProvider: "sqlite", postinstall: false, inlineDatasources: { db: { url: { fromEnvVar: "DATABASE_URL", value: null } } }, inlineSchema: 'generator client {\n  provider        = "prisma-client-js"\n  previewFeatures = ["driverAdapters"]\n}\n\ndatasource db {\n  provider = "sqlite"\n  url      = env("DATABASE_URL")\n}\n\n// \u2500\u2500\u2500 NextAuth \uC778\uC99D \uBAA8\uB378 \u2500\u2500\u2500\n\nmodel Account {\n  id                String  @id @default(cuid())\n  userId            String\n  type              String\n  provider          String\n  providerAccountId String\n  refresh_token     String?\n  access_token      String?\n  expires_at        Int?\n  token_type        String?\n  scope             String?\n  id_token          String?\n  session_state     String?\n\n  user User @relation(fields: [userId], references: [id], onDelete: Cascade)\n\n  @@unique([provider, providerAccountId])\n}\n\nmodel Session {\n  id           String   @id @default(cuid())\n  sessionToken String   @unique\n  userId       String\n  expires      DateTime\n\n  user User @relation(fields: [userId], references: [id], onDelete: Cascade)\n}\n\nmodel VerificationToken {\n  identifier String\n  token      String   @unique\n  expires    DateTime\n\n  @@unique([identifier, token])\n}\n\n// \u2500\u2500\u2500 \uC0AC\uC6A9\uC790 \u2500\u2500\u2500\n\nmodel User {\n  id            String    @id @default(cuid())\n  name          String?\n  email         String?   @unique\n  emailVerified DateTime?\n  image         String?\n  subscription  String    @default("free") // free | basic | premium\n\n  createdAt DateTime @default(now())\n  updatedAt DateTime @updatedAt\n\n  accounts        Account[]\n  sessions        Session[]\n  pets            Pet[]\n  wallet          Wallet?\n  codeRedemptions CodeRedemption[]\n}\n\n// \u2500\u2500\u2500 \uBC18\uB824\uB3D9\uBB3C \u2500\u2500\u2500\n\nmodel Pet {\n  id          String    @id @default(cuid())\n  userId      String\n  name        String\n  species     String    @default("dog") // dog | cat | etc\n  photoUrl    String?\n  birthday    DateTime?\n  adoptedAt   DateTime?\n  passedAt    DateTime?\n  personality String?\n\n  createdAt DateTime @default(now())\n  updatedAt DateTime @updatedAt\n\n  user     User         @relation(fields: [userId], references: [id], onDelete: Cascade)\n  messages PetMessage[]\n  photos   PetPhoto[]\n}\n\n// \u2500\u2500\u2500 \uD3AB \uC0AC\uC9C4 \uC568\uBC94 \u2500\u2500\u2500\n\nmodel PetPhoto {\n  id        String   @id @default(cuid())\n  petId     String\n  photoData String // base64 encoded image\n  caption   String?\n  createdAt DateTime @default(now())\n\n  pet Pet @relation(fields: [petId], references: [id], onDelete: Cascade)\n}\n\n// \u2500\u2500\u2500 \uD3AB \uBA54\uC2E0\uC800 \uBA54\uC2DC\uC9C0 \u2500\u2500\u2500\n\nmodel PetMessage {\n  id          String    @id @default(cuid())\n  petId       String\n  role        String // user | pet\n  content     String\n  scheduledAt DateTime? // \uC9C0\uC5F0 \uC751\uB2F5 \uC2A4\uCF00\uC904\n  deliveredAt DateTime? // \uC2E4\uC81C \uC804\uB2EC \uC2DC\uAC04\n\n  createdAt DateTime @default(now())\n\n  pet Pet @relation(fields: [petId], references: [id], onDelete: Cascade)\n}\n\n// \u2500\u2500\u2500 \uD06C\uB808\uB527 \uC9C0\uAC11 \u2500\u2500\u2500\n\nmodel Wallet {\n  id        String    @id @default(cuid())\n  userId    String    @unique\n  balance   Int       @default(0)\n  expiresAt DateTime?\n\n  createdAt DateTime @default(now())\n  updatedAt DateTime @updatedAt\n\n  user User @relation(fields: [userId], references: [id], onDelete: Cascade)\n}\n\n// \u2500\u2500\u2500 \uCF54\uB4DC \uB4F1\uB85D \uAE30\uB85D \u2500\u2500\u2500\n\nmodel CodeRedemption {\n  id      String   @id @default(cuid())\n  userId  String\n  code    String\n  credits Int\n  usedAt  DateTime @default(now())\n\n  user User @relation(fields: [userId], references: [id], onDelete: Cascade)\n}\n', inlineSchemaHash: "c93e1980919e188d33aaddb7300c828d842b50610fa5b46535b464584fa670fe", copyEngine: true };
      k.dirname = "/", k.runtimeDataModel = JSON.parse('{"models":{"Account":{"fields":[{"name":"id","kind":"scalar","type":"String"},{"name":"userId","kind":"scalar","type":"String"},{"name":"type","kind":"scalar","type":"String"},{"name":"provider","kind":"scalar","type":"String"},{"name":"providerAccountId","kind":"scalar","type":"String"},{"name":"refresh_token","kind":"scalar","type":"String"},{"name":"access_token","kind":"scalar","type":"String"},{"name":"expires_at","kind":"scalar","type":"Int"},{"name":"token_type","kind":"scalar","type":"String"},{"name":"scope","kind":"scalar","type":"String"},{"name":"id_token","kind":"scalar","type":"String"},{"name":"session_state","kind":"scalar","type":"String"},{"name":"user","kind":"object","type":"User","relationName":"AccountToUser"}],"dbName":null},"Session":{"fields":[{"name":"id","kind":"scalar","type":"String"},{"name":"sessionToken","kind":"scalar","type":"String"},{"name":"userId","kind":"scalar","type":"String"},{"name":"expires","kind":"scalar","type":"DateTime"},{"name":"user","kind":"object","type":"User","relationName":"SessionToUser"}],"dbName":null},"VerificationToken":{"fields":[{"name":"identifier","kind":"scalar","type":"String"},{"name":"token","kind":"scalar","type":"String"},{"name":"expires","kind":"scalar","type":"DateTime"}],"dbName":null},"User":{"fields":[{"name":"id","kind":"scalar","type":"String"},{"name":"name","kind":"scalar","type":"String"},{"name":"email","kind":"scalar","type":"String"},{"name":"emailVerified","kind":"scalar","type":"DateTime"},{"name":"image","kind":"scalar","type":"String"},{"name":"subscription","kind":"scalar","type":"String"},{"name":"createdAt","kind":"scalar","type":"DateTime"},{"name":"updatedAt","kind":"scalar","type":"DateTime"},{"name":"accounts","kind":"object","type":"Account","relationName":"AccountToUser"},{"name":"sessions","kind":"object","type":"Session","relationName":"SessionToUser"},{"name":"pets","kind":"object","type":"Pet","relationName":"PetToUser"},{"name":"wallet","kind":"object","type":"Wallet","relationName":"UserToWallet"},{"name":"codeRedemptions","kind":"object","type":"CodeRedemption","relationName":"CodeRedemptionToUser"}],"dbName":null},"Pet":{"fields":[{"name":"id","kind":"scalar","type":"String"},{"name":"userId","kind":"scalar","type":"String"},{"name":"name","kind":"scalar","type":"String"},{"name":"species","kind":"scalar","type":"String"},{"name":"photoUrl","kind":"scalar","type":"String"},{"name":"birthday","kind":"scalar","type":"DateTime"},{"name":"adoptedAt","kind":"scalar","type":"DateTime"},{"name":"passedAt","kind":"scalar","type":"DateTime"},{"name":"personality","kind":"scalar","type":"String"},{"name":"createdAt","kind":"scalar","type":"DateTime"},{"name":"updatedAt","kind":"scalar","type":"DateTime"},{"name":"user","kind":"object","type":"User","relationName":"PetToUser"},{"name":"messages","kind":"object","type":"PetMessage","relationName":"PetToPetMessage"},{"name":"photos","kind":"object","type":"PetPhoto","relationName":"PetToPetPhoto"}],"dbName":null},"PetPhoto":{"fields":[{"name":"id","kind":"scalar","type":"String"},{"name":"petId","kind":"scalar","type":"String"},{"name":"photoData","kind":"scalar","type":"String"},{"name":"caption","kind":"scalar","type":"String"},{"name":"createdAt","kind":"scalar","type":"DateTime"},{"name":"pet","kind":"object","type":"Pet","relationName":"PetToPetPhoto"}],"dbName":null},"PetMessage":{"fields":[{"name":"id","kind":"scalar","type":"String"},{"name":"petId","kind":"scalar","type":"String"},{"name":"role","kind":"scalar","type":"String"},{"name":"content","kind":"scalar","type":"String"},{"name":"scheduledAt","kind":"scalar","type":"DateTime"},{"name":"deliveredAt","kind":"scalar","type":"DateTime"},{"name":"createdAt","kind":"scalar","type":"DateTime"},{"name":"pet","kind":"object","type":"Pet","relationName":"PetToPetMessage"}],"dbName":null},"Wallet":{"fields":[{"name":"id","kind":"scalar","type":"String"},{"name":"userId","kind":"scalar","type":"String"},{"name":"balance","kind":"scalar","type":"Int"},{"name":"expiresAt","kind":"scalar","type":"DateTime"},{"name":"createdAt","kind":"scalar","type":"DateTime"},{"name":"updatedAt","kind":"scalar","type":"DateTime"},{"name":"user","kind":"object","type":"User","relationName":"UserToWallet"}],"dbName":null},"CodeRedemption":{"fields":[{"name":"id","kind":"scalar","type":"String"},{"name":"userId","kind":"scalar","type":"String"},{"name":"code","kind":"scalar","type":"String"},{"name":"credits","kind":"scalar","type":"Int"},{"name":"usedAt","kind":"scalar","type":"DateTime"},{"name":"user","kind":"object","type":"User","relationName":"CodeRedemptionToUser"}],"dbName":null}},"enums":{},"types":{}}'), v(t.Prisma, k.runtimeDataModel), k.engineWasm = { getRuntime: () => r(442), getQueryEngineWasmModule: async () => {
        let e2 = (await Promise.resolve().then(r.bind(r, 379))).default;
        return (await e2).default;
      } }, k.injectableEdgeEnv = () => ({ parsed: { DATABASE_URL: "undefined" != typeof globalThis && globalThis.DATABASE_URL || "undefined" != typeof process && process.env && process.env.DATABASE_URL || void 0 } }), ("undefined" != typeof globalThis && globalThis.DEBUG || "undefined" != typeof process && process.env && process.env.DEBUG) && m.enable("undefined" != typeof globalThis && globalThis.DEBUG || "undefined" != typeof process && process.env && process.env.DEBUG || void 0);
      let x = c(k);
      t.PrismaClient = x, Object.assign(t, A);
    }, 673: (e, t, r) => {
      e.exports = { ...r(671) };
    }, 523: (e) => {
      "use strict";
      var t = Object.create, r = Object.defineProperty, n = Object.getOwnPropertyDescriptor, i = Object.getOwnPropertyNames, a = Object.getPrototypeOf, o = Object.prototype.hasOwnProperty, s = (e10, t10) => () => (e10 && (t10 = e10(e10 = 0)), t10), l = (e10, t10) => () => (t10 || e10((t10 = { exports: {} }).exports, t10), t10.exports), c = (e10, t10) => {
        for (var n4 in t10) r(e10, n4, { get: t10[n4], enumerable: true });
      }, u = (e10, t10, a2, s2) => {
        if (t10 && "object" == typeof t10 || "function" == typeof t10) for (let l2 of i(t10)) o.call(e10, l2) || l2 === a2 || r(e10, l2, { get: () => t10[l2], enumerable: !(s2 = n(t10, l2)) || s2.enumerable });
        return e10;
      }, d = (e10, n4, i2) => (i2 = null != e10 ? t(a(e10)) : {}, u(!n4 && e10 && e10.__esModule ? i2 : r(i2, "default", { value: e10, enumerable: true }), e10));
      function p(e10, t10) {
        if ("utf8" === (t10 = t10.toLowerCase()) || "utf-8" === t10) return new _(S.encode(e10));
        if ("base64" === t10 || "base64url" === t10) return e10 = (e10 = e10.replace(/-/g, "+").replace(/_/g, "/")).replace(/[^A-Za-z0-9+/]/g, ""), new _([...atob(e10)].map((e11) => e11.charCodeAt(0)));
        if ("binary" === t10 || "ascii" === t10 || "latin1" === t10 || "latin-1" === t10) return new _([...e10].map((e11) => e11.charCodeAt(0)));
        if ("ucs2" === t10 || "ucs-2" === t10 || "utf16le" === t10 || "utf-16le" === t10) {
          let t11 = new _(2 * e10.length), r10 = new DataView(t11.buffer);
          for (let t12 = 0; t12 < e10.length; t12++) r10.setUint16(2 * t12, e10.charCodeAt(t12), true);
          return t11;
        }
        if ("hex" === t10) {
          let t11 = new _(e10.length / 2);
          for (let r10 = 0, n4 = 0; n4 < e10.length; n4 += 2, r10++) t11[r10] = parseInt(e10.slice(n4, n4 + 2), 16);
          return t11;
        }
        h(`encoding "${t10}"`);
      }
      function h(e10) {
        throw Error(`Buffer polyfill does not implement "${e10}"`);
      }
      function f(e10, t10) {
        if (!(e10 instanceof Uint8Array)) throw TypeError(`The "${t10}" argument must be an instance of Buffer or Uint8Array`);
      }
      function g(e10, t10, r10 = k + 1) {
        if (e10 < 0 || e10 > r10) {
          let n4 = RangeError(`The value of "${t10}" is out of range. It must be >= 0 && <= ${r10}. Received ${e10}`);
          throw n4.code = "ERR_OUT_OF_RANGE", n4;
        }
      }
      function m(e10, t10) {
        if ("number" != typeof e10) {
          let r10 = TypeError(`The "${t10}" argument must be of type number. Received type ${typeof e10}.`);
          throw r10.code = "ERR_INVALID_ARG_TYPE", r10;
        }
      }
      function y(e10, t10) {
        if (!Number.isInteger(e10) || Number.isNaN(e10)) {
          let r10 = RangeError(`The value of "${t10}" is out of range. It must be an integer. Received ${e10}`);
          throw r10.code = "ERR_OUT_OF_RANGE", r10;
        }
      }
      function w(e10, t10) {
        if ("string" != typeof e10) {
          let r10 = TypeError(`The "${t10}" argument must be of type string. Received type ${typeof e10}`);
          throw r10.code = "ERR_INVALID_ARG_TYPE", r10;
        }
      }
      function b(e10, t10 = "utf8") {
        return _.from(e10, t10);
      }
      var _, v, S, E, A, k, x, P, T, C, O, R = s(() => {
        _ = class e10 extends Uint8Array {
          constructor() {
            super(...arguments), this._isBuffer = true;
          }
          get offset() {
            return this.byteOffset;
          }
          static alloc(t10, r10 = 0, n4 = "utf8") {
            return w(n4, "encoding"), e10.allocUnsafe(t10).fill(r10, n4);
          }
          static allocUnsafe(t10) {
            return e10.from(t10);
          }
          static allocUnsafeSlow(t10) {
            return e10.from(t10);
          }
          static isBuffer(e11) {
            return e11 && !!e11._isBuffer;
          }
          static byteLength(e11, t10 = "utf8") {
            if ("string" == typeof e11) return p(e11, t10).byteLength;
            if (e11 && e11.byteLength) return e11.byteLength;
            let r10 = TypeError('The "string" argument must be of type string or an instance of Buffer or ArrayBuffer.');
            throw r10.code = "ERR_INVALID_ARG_TYPE", r10;
          }
          static isEncoding(e11) {
            return A.includes(e11);
          }
          static compare(e11, t10) {
            f(e11, "buff1"), f(t10, "buff2");
            for (let r10 = 0; r10 < e11.length; r10++) {
              if (e11[r10] < t10[r10]) return -1;
              if (e11[r10] > t10[r10]) return 1;
            }
            return e11.length === t10.length ? 0 : e11.length > t10.length ? 1 : -1;
          }
          static from(t10, r10 = "utf8") {
            if (t10 && "object" == typeof t10 && "Buffer" === t10.type) return new e10(t10.data);
            if ("number" == typeof t10) return new e10(new Uint8Array(t10));
            if ("string" == typeof t10) return p(t10, r10);
            if (ArrayBuffer.isView(t10)) {
              let { byteOffset: r11, byteLength: n4, buffer: i2 } = t10;
              return "map" in t10 && "function" == typeof t10.map ? new e10(t10.map((e11) => e11 % 256), r11, n4) : new e10(i2, r11, n4);
            }
            if (t10 && "object" == typeof t10 && ("length" in t10 || "byteLength" in t10 || "buffer" in t10)) return new e10(t10);
            throw TypeError("First argument must be a string, Buffer, ArrayBuffer, Array, or array-like object.");
          }
          static concat(t10, r10) {
            if (0 === t10.length) return e10.alloc(0);
            let n4 = [].concat(...t10.map((e11) => [...e11])), i2 = e10.alloc(void 0 !== r10 ? r10 : n4.length);
            return i2.set(void 0 !== r10 ? n4.slice(0, r10) : n4), i2;
          }
          slice(e11 = 0, t10 = this.length) {
            return this.subarray(e11, t10);
          }
          subarray(t10 = 0, r10 = this.length) {
            return Object.setPrototypeOf(super.subarray(t10, r10), e10.prototype);
          }
          reverse() {
            return super.reverse(), this;
          }
          readIntBE(e11, t10) {
            m(e11, "offset"), y(e11, "offset"), g(e11, "offset", this.length - 1), m(t10, "byteLength"), y(t10, "byteLength");
            let r10 = new DataView(this.buffer, e11, t10), n4 = 0;
            for (let e12 = 0; e12 < t10; e12++) n4 = 256 * n4 + r10.getUint8(e12);
            return 128 & r10.getUint8(0) && (n4 -= Math.pow(256, t10)), n4;
          }
          readIntLE(e11, t10) {
            m(e11, "offset"), y(e11, "offset"), g(e11, "offset", this.length - 1), m(t10, "byteLength"), y(t10, "byteLength");
            let r10 = new DataView(this.buffer, e11, t10), n4 = 0;
            for (let e12 = 0; e12 < t10; e12++) n4 += r10.getUint8(e12) * Math.pow(256, e12);
            return 128 & r10.getUint8(t10 - 1) && (n4 -= Math.pow(256, t10)), n4;
          }
          readUIntBE(e11, t10) {
            m(e11, "offset"), y(e11, "offset"), g(e11, "offset", this.length - 1), m(t10, "byteLength"), y(t10, "byteLength");
            let r10 = new DataView(this.buffer, e11, t10), n4 = 0;
            for (let e12 = 0; e12 < t10; e12++) n4 = 256 * n4 + r10.getUint8(e12);
            return n4;
          }
          readUintBE(e11, t10) {
            return this.readUIntBE(e11, t10);
          }
          readUIntLE(e11, t10) {
            m(e11, "offset"), y(e11, "offset"), g(e11, "offset", this.length - 1), m(t10, "byteLength"), y(t10, "byteLength");
            let r10 = new DataView(this.buffer, e11, t10), n4 = 0;
            for (let e12 = 0; e12 < t10; e12++) n4 += r10.getUint8(e12) * Math.pow(256, e12);
            return n4;
          }
          readUintLE(e11, t10) {
            return this.readUIntLE(e11, t10);
          }
          writeIntBE(e11, t10, r10) {
            return e11 = e11 < 0 ? e11 + Math.pow(256, r10) : e11, this.writeUIntBE(e11, t10, r10);
          }
          writeIntLE(e11, t10, r10) {
            return e11 = e11 < 0 ? e11 + Math.pow(256, r10) : e11, this.writeUIntLE(e11, t10, r10);
          }
          writeUIntBE(e11, t10, r10) {
            m(t10, "offset"), y(t10, "offset"), g(t10, "offset", this.length - 1), m(r10, "byteLength"), y(r10, "byteLength");
            let n4 = new DataView(this.buffer, t10, r10);
            for (let t11 = r10 - 1; t11 >= 0; t11--) n4.setUint8(t11, 255 & e11), e11 /= 256;
            return t10 + r10;
          }
          writeUintBE(e11, t10, r10) {
            return this.writeUIntBE(e11, t10, r10);
          }
          writeUIntLE(e11, t10, r10) {
            m(t10, "offset"), y(t10, "offset"), g(t10, "offset", this.length - 1), m(r10, "byteLength"), y(r10, "byteLength");
            let n4 = new DataView(this.buffer, t10, r10);
            for (let t11 = 0; t11 < r10; t11++) n4.setUint8(t11, 255 & e11), e11 /= 256;
            return t10 + r10;
          }
          writeUintLE(e11, t10, r10) {
            return this.writeUIntLE(e11, t10, r10);
          }
          toJSON() {
            return { type: "Buffer", data: Array.from(this) };
          }
          swap16() {
            let e11 = new DataView(this.buffer, this.byteOffset, this.byteLength);
            for (let t10 = 0; t10 < this.length; t10 += 2) e11.setUint16(t10, e11.getUint16(t10, true), false);
            return this;
          }
          swap32() {
            let e11 = new DataView(this.buffer, this.byteOffset, this.byteLength);
            for (let t10 = 0; t10 < this.length; t10 += 4) e11.setUint32(t10, e11.getUint32(t10, true), false);
            return this;
          }
          swap64() {
            let e11 = new DataView(this.buffer, this.byteOffset, this.byteLength);
            for (let t10 = 0; t10 < this.length; t10 += 8) e11.setBigUint64(t10, e11.getBigUint64(t10, true), false);
            return this;
          }
          compare(t10, r10 = 0, n4 = t10.length, i2 = 0, a2 = this.length) {
            return f(t10, "target"), m(r10, "targetStart"), m(n4, "targetEnd"), m(i2, "sourceStart"), m(a2, "sourceEnd"), g(r10, "targetStart"), g(n4, "targetEnd", t10.length), g(i2, "sourceStart"), g(a2, "sourceEnd", this.length), e10.compare(this.slice(i2, a2), t10.slice(r10, n4));
          }
          equals(e11) {
            return f(e11, "otherBuffer"), this.length === e11.length && this.every((t10, r10) => t10 === e11[r10]);
          }
          copy(e11, t10 = 0, r10 = 0, n4 = this.length) {
            g(t10, "targetStart"), g(r10, "sourceStart", this.length), g(n4, "sourceEnd"), t10 >>>= 0, r10 >>>= 0, n4 >>>= 0;
            let i2 = 0;
            for (; r10 < n4 && !(void 0 === this[r10] || void 0 === e11[t10]); ) e11[t10] = this[r10], i2++, r10++, t10++;
            return i2;
          }
          write(e11, t10, r10, n4 = "utf8") {
            let i2 = "string" == typeof t10 ? 0 : t10 ?? 0, a2 = "string" == typeof r10 ? this.length - i2 : r10 ?? this.length - i2;
            return n4 = "string" == typeof t10 ? t10 : "string" == typeof r10 ? r10 : n4, m(i2, "offset"), m(a2, "length"), g(i2, "offset", this.length), g(a2, "length", this.length), ("ucs2" === n4 || "ucs-2" === n4 || "utf16le" === n4 || "utf-16le" === n4) && (a2 -= a2 % 2), p(e11, n4).copy(this, i2, 0, a2);
          }
          fill(t10 = 0, r10 = 0, n4 = this.length, i2 = "utf-8") {
            let a2 = "string" == typeof r10 ? 0 : r10, o2 = "string" == typeof n4 ? this.length : n4;
            if (i2 = "string" == typeof r10 ? r10 : "string" == typeof n4 ? n4 : i2, t10 = e10.from("number" == typeof t10 ? [t10] : t10 ?? [], i2), w(i2, "encoding"), g(a2, "offset", this.length), g(o2, "end", this.length), 0 !== t10.length) for (let e11 = a2; e11 < o2; e11 += t10.length) super.set(t10.slice(0, t10.length + e11 >= this.length ? this.length - e11 : t10.length), e11);
            return this;
          }
          includes(e11, t10 = null, r10 = "utf-8") {
            return -1 !== this.indexOf(e11, t10, r10);
          }
          lastIndexOf(e11, t10 = null, r10 = "utf-8") {
            return this.indexOf(e11, t10, r10, true);
          }
          indexOf(t10, r10 = null, n4 = "utf-8", i2 = false) {
            let a2 = i2 ? this.findLastIndex.bind(this) : this.findIndex.bind(this);
            n4 = "string" == typeof r10 ? r10 : n4;
            let o2 = e10.from("number" == typeof t10 ? [t10] : t10, n4), s2 = "string" == typeof r10 ? 0 : r10;
            return s2 = Number.isNaN(s2 = "number" == typeof r10 ? s2 : null) ? null : s2, s2 ??= i2 ? this.length : 0, s2 = s2 < 0 ? this.length + s2 : s2, 0 === o2.length && false === i2 ? s2 >= this.length ? this.length : s2 : 0 === o2.length && true === i2 ? (s2 >= this.length ? this.length : s2) || this.length : a2((e11, t11) => (i2 ? t11 <= s2 : t11 >= s2) && this[t11] === o2[0] && o2.every((e12, r11) => this[t11 + r11] === e12));
          }
          toString(e11 = "utf8", t10 = 0, r10 = this.length) {
            if (t10 = t10 < 0 ? 0 : t10, e11 = e11.toString().toLowerCase(), r10 <= 0) return "";
            if ("utf8" === e11 || "utf-8" === e11) return E.decode(this.slice(t10, r10));
            if ("base64" === e11 || "base64url" === e11) {
              let t11 = btoa(this.reduce((e12, t12) => e12 + P(t12), ""));
              return "base64url" === e11 ? t11.replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "") : t11;
            }
            if ("binary" === e11 || "ascii" === e11 || "latin1" === e11 || "latin-1" === e11) return this.slice(t10, r10).reduce((t11, r11) => t11 + P(r11 & ("ascii" === e11 ? 127 : 255)), "");
            if ("ucs2" === e11 || "ucs-2" === e11 || "utf16le" === e11 || "utf-16le" === e11) {
              let e12 = new DataView(this.buffer.slice(t10, r10));
              return Array.from({ length: e12.byteLength / 2 }, (t11, r11) => 2 * r11 + 1 < e12.byteLength ? P(e12.getUint16(2 * r11, true)) : "").join("");
            }
            if ("hex" === e11) return this.slice(t10, r10).reduce((e12, t11) => e12 + t11.toString(16).padStart(2, "0"), "");
            h(`encoding "${e11}"`);
          }
          toLocaleString() {
            return this.toString();
          }
          inspect() {
            return `<Buffer ${this.toString("hex").match(/.{1,2}/g).join(" ")}>`;
          }
        }, v = { int8: [-128, 127], int16: [-32768, 32767], int32: [-2147483648, 2147483647], uint8: [0, 255], uint16: [0, 65535], uint32: [0, 4294967295], float32: [-1 / 0, 1 / 0], float64: [-1 / 0, 1 / 0], bigint64: [-0x8000000000000000n, 0x7fffffffffffffffn], biguint64: [0n, 0xffffffffffffffffn] }, S = new TextEncoder(), E = new TextDecoder(), A = ["utf8", "utf-8", "hex", "base64", "ascii", "binary", "base64url", "ucs2", "ucs-2", "utf16le", "utf-16le", "latin1", "latin-1"], k = 4294967295, function(e10) {
          let t10 = Object.getOwnPropertyNames(DataView.prototype).filter((e11) => e11.startsWith("get") || e11.startsWith("set")), r10 = t10.map((e11) => e11.replace("get", "read").replace("set", "write")), n4 = (e11, r11) => function(n7 = 0) {
            return m(n7, "offset"), y(n7, "offset"), g(n7, "offset", this.length - 1), new DataView(this.buffer)[t10[e11]](n7, r11);
          }, i2 = (e11, r11) => function(n7, i3 = 0) {
            let a3 = v[t10[e11].match(/set(\w+\d+)/)[1].toLowerCase()];
            return m(i3, "offset"), y(i3, "offset"), g(i3, "offset", this.length - 1), function(e12, t11, r12, n8) {
              if (e12 < r12 || e12 > n8) {
                let i4 = RangeError(`The value of "${t11}" is out of range. It must be >= ${r12} and <= ${n8}. Received ${e12}`);
                throw i4.code = "ERR_OUT_OF_RANGE", i4;
              }
            }(n7, "value", a3[0], a3[1]), new DataView(this.buffer)[t10[e11]](i3, n7, r11), i3 + parseInt(t10[e11].match(/\d+/)[0]) / 8;
          }, a2 = (t11) => {
            t11.forEach((t12) => {
              t12.includes("Uint") && (e10[t12.replace("Uint", "UInt")] = e10[t12]), t12.includes("Float64") && (e10[t12.replace("Float64", "Double")] = e10[t12]), t12.includes("Float32") && (e10[t12.replace("Float32", "Float")] = e10[t12]);
            });
          };
          r10.forEach((t11, r11) => {
            t11.startsWith("read") && (e10[t11] = n4(r11, false), e10[t11 + "LE"] = n4(r11, true), e10[t11 + "BE"] = n4(r11, false)), t11.startsWith("write") && (e10[t11] = i2(r11, false), e10[t11 + "LE"] = i2(r11, true), e10[t11 + "BE"] = i2(r11, false)), a2([t11, t11 + "LE", t11 + "BE"]);
          });
        }(_.prototype), x = new Proxy(b, { construct: (e10, [t10, r10]) => _.from(t10, r10), get: (e10, t10) => _[t10] }), P = String.fromCodePoint;
      }), I = s(() => {
        T = { nextTick: (e10, ...t10) => {
          setTimeout(() => {
            e10(...t10);
          }, 0);
        }, env: {}, version: "", cwd: () => "/", stderr: {}, argv: ["/bin/node"] };
      }), N = s(() => {
        globalThis.performance ?? (() => {
          let e10 = Date.now();
          return { now: () => Date.now() - e10 };
        })();
      }), $ = s(() => {
        (C = () => {
        }).prototype = C;
      }), U = s(() => {
        O = class {
          constructor(e10) {
            this.value = e10;
          }
          deref() {
            return this.value;
          }
        };
      });
      function D(e10, t10) {
        var r10, n4, i2, a2, o2, s2, l2, c2, u2 = e10.constructor, d2 = u2.precision;
        if (!e10.s || !t10.s) return t10.s || (t10 = new u2(e10)), Z ? B(t10, d2) : t10;
        if (l2 = e10.d, c2 = t10.d, o2 = e10.e, i2 = t10.e, l2 = l2.slice(), a2 = o2 - i2) {
          for (a2 < 0 ? (n4 = l2, a2 = -a2, s2 = c2.length) : (n4 = c2, i2 = o2, s2 = l2.length), a2 > (s2 = (o2 = Math.ceil(d2 / el)) > s2 ? o2 + 1 : s2 + 1) && (a2 = s2, n4.length = 1), n4.reverse(); a2--; ) n4.push(0);
          n4.reverse();
        }
        for ((s2 = l2.length) - (a2 = c2.length) < 0 && (a2 = s2, n4 = c2, c2 = l2, l2 = n4), r10 = 0; a2; ) r10 = (l2[--a2] = l2[a2] + c2[a2] + r10) / es | 0, l2[a2] %= es;
        for (r10 && (l2.unshift(r10), ++i2), s2 = l2.length; 0 == l2[--s2]; ) l2.pop();
        return t10.d = l2, t10.e = i2, Z ? B(t10, d2) : t10;
      }
      function M(e10, t10, r10) {
        if (e10 !== ~~e10 || e10 < t10 || e10 > r10) throw Error(et + e10);
      }
      function j(e10) {
        var t10, r10, n4, i2 = e10.length - 1, a2 = "", o2 = e10[0];
        if (i2 > 0) {
          for (a2 += o2, t10 = 1; t10 < i2; t10++) n4 = e10[t10] + "", (r10 = el - n4.length) && (a2 += V(r10)), a2 += n4;
          n4 = (o2 = e10[t10]) + "", (r10 = el - n4.length) && (a2 += V(r10));
        } else if (0 === o2) return "0";
        for (; o2 % 10 == 0; ) o2 /= 10;
        return a2 + o2;
      }
      function L(e10, t10) {
        var r10, n4, i2, a2, o2, s2 = 0, l2 = 0, c2 = e10.constructor, u2 = c2.precision;
        if (q(e10) > 16) throw Error(er + q(e10));
        if (!e10.s) return new c2(eo);
        for (null == t10 ? (Z = false, o2 = u2) : o2 = t10, a2 = new c2(0.03125); e10.abs().gte(0.1); ) e10 = e10.times(a2), l2 += 5;
        for (o2 += Math.log(ei(2, l2)) / Math.LN10 * 2 + 5 | 0, r10 = n4 = i2 = new c2(eo), c2.precision = o2; ; ) {
          if (n4 = B(n4.times(e10), o2), r10 = r10.times(++s2), j((a2 = i2.plus(ed(n4, r10, o2))).d).slice(0, o2) === j(i2.d).slice(0, o2)) {
            for (; l2--; ) i2 = B(i2.times(i2), o2);
            return c2.precision = u2, null == t10 ? (Z = true, B(i2, u2)) : i2;
          }
          i2 = a2;
        }
      }
      function q(e10) {
        for (var t10 = e10.e * el, r10 = e10.d[0]; r10 >= 10; r10 /= 10) t10++;
        return t10;
      }
      function H(e10, t10, r10) {
        if (t10 > e10.LN10.sd()) throw Z = true, r10 && (e10.precision = r10), Error(ee + "LN10 precision limit exceeded");
        return B(new e10(e10.LN10), t10);
      }
      function V(e10) {
        for (var t10 = ""; e10--; ) t10 += "0";
        return t10;
      }
      function F(e10, t10) {
        var r10, n4, i2, a2, o2, s2, l2, c2, u2, d2 = 1, p2 = e10, h2 = p2.d, f2 = p2.constructor, g2 = f2.precision;
        if (p2.s < 1) throw Error(ee + (p2.s ? "NaN" : "-Infinity"));
        if (p2.eq(eo)) return new f2(0);
        if (null == t10 ? (Z = false, c2 = g2) : c2 = t10, p2.eq(10)) return null == t10 && (Z = true), H(f2, c2);
        if (c2 += 10, f2.precision = c2, n4 = (r10 = j(h2)).charAt(0), !(15e14 > Math.abs(a2 = q(p2)))) return l2 = H(f2, c2 + 2, g2).times(a2 + ""), p2 = F(new f2(n4 + "." + r10.slice(1)), c2 - 10).plus(l2), f2.precision = g2, null == t10 ? (Z = true, B(p2, g2)) : p2;
        for (; n4 < 7 && 1 != n4 || 1 == n4 && r10.charAt(1) > 3; ) n4 = (r10 = j((p2 = p2.times(e10)).d)).charAt(0), d2++;
        for (a2 = q(p2), n4 > 1 ? (p2 = new f2("0." + r10), a2++) : p2 = new f2(n4 + "." + r10.slice(1)), s2 = o2 = p2 = ed(p2.minus(eo), p2.plus(eo), c2), u2 = B(p2.times(p2), c2), i2 = 3; ; ) {
          if (o2 = B(o2.times(u2), c2), j((l2 = s2.plus(ed(o2, new f2(i2), c2))).d).slice(0, c2) === j(s2.d).slice(0, c2)) return s2 = s2.times(2), 0 !== a2 && (s2 = s2.plus(H(f2, c2 + 2, g2).times(a2 + ""))), s2 = ed(s2, new f2(d2), c2), f2.precision = g2, null == t10 ? (Z = true, B(s2, g2)) : s2;
          s2 = l2, i2 += 2;
        }
      }
      function W(e10, t10) {
        var r10, n4, i2;
        for ((r10 = t10.indexOf(".")) > -1 && (t10 = t10.replace(".", "")), (n4 = t10.search(/e/i)) > 0 ? (r10 < 0 && (r10 = n4), r10 += +t10.slice(n4 + 1), t10 = t10.substring(0, n4)) : r10 < 0 && (r10 = t10.length), n4 = 0; 48 === t10.charCodeAt(n4); ) ++n4;
        for (i2 = t10.length; 48 === t10.charCodeAt(i2 - 1); ) --i2;
        if (t10 = t10.slice(n4, i2)) {
          if (i2 -= n4, r10 = r10 - n4 - 1, e10.e = en(r10 / el), e10.d = [], n4 = (r10 + 1) % el, r10 < 0 && (n4 += el), n4 < i2) {
            for (n4 && e10.d.push(+t10.slice(0, n4)), i2 -= el; n4 < i2; ) e10.d.push(+t10.slice(n4, n4 += el));
            t10 = t10.slice(n4), n4 = el - t10.length;
          } else n4 -= i2;
          for (; n4--; ) t10 += "0";
          if (e10.d.push(+t10), Z && (e10.e > ec || e10.e < -ec)) throw Error(er + r10);
        } else e10.s = 0, e10.e = 0, e10.d = [0];
        return e10;
      }
      function B(e10, t10, r10) {
        var n4, i2, a2, o2, s2, l2, c2, u2, d2 = e10.d;
        for (o2 = 1, a2 = d2[0]; a2 >= 10; a2 /= 10) o2++;
        if ((n4 = t10 - o2) < 0) n4 += el, i2 = t10, c2 = d2[u2 = 0];
        else {
          if ((u2 = Math.ceil((n4 + 1) / el)) >= (a2 = d2.length)) return e10;
          for (c2 = a2 = d2[u2], o2 = 1; a2 >= 10; a2 /= 10) o2++;
          n4 %= el, i2 = n4 - el + o2;
        }
        if (void 0 !== r10 && (s2 = c2 / (a2 = ei(10, o2 - i2 - 1)) % 10 | 0, l2 = t10 < 0 || void 0 !== d2[u2 + 1] || c2 % a2, l2 = r10 < 4 ? (s2 || l2) && (0 == r10 || r10 == (e10.s < 0 ? 3 : 2)) : s2 > 5 || 5 == s2 && (4 == r10 || l2 || 6 == r10 && (n4 > 0 ? i2 > 0 ? c2 / ei(10, o2 - i2) : 0 : d2[u2 - 1]) % 10 & 1 || r10 == (e10.s < 0 ? 8 : 7))), t10 < 1 || !d2[0]) return l2 ? (a2 = q(e10), d2.length = 1, t10 = t10 - a2 - 1, d2[0] = ei(10, (el - t10 % el) % el), e10.e = en(-t10 / el) || 0) : (d2.length = 1, d2[0] = e10.e = e10.s = 0), e10;
        if (0 == n4 ? (d2.length = u2, a2 = 1, u2--) : (d2.length = u2 + 1, a2 = ei(10, el - n4), d2[u2] = i2 > 0 ? (c2 / ei(10, o2 - i2) % ei(10, i2) | 0) * a2 : 0), l2) for (; ; ) if (0 == u2) {
          (d2[0] += a2) == es && (d2[0] = 1, ++e10.e);
          break;
        } else {
          if (d2[u2] += a2, d2[u2] != es) break;
          d2[u2--] = 0, a2 = 1;
        }
        for (n4 = d2.length; 0 === d2[--n4]; ) d2.pop();
        if (Z && (e10.e > ec || e10.e < -ec)) throw Error(er + q(e10));
        return e10;
      }
      function K(e10, t10) {
        var r10, n4, i2, a2, o2, s2, l2, c2, u2, d2, p2 = e10.constructor, h2 = p2.precision;
        if (!e10.s || !t10.s) return t10.s ? t10.s = -t10.s : t10 = new p2(e10), Z ? B(t10, h2) : t10;
        if (l2 = e10.d, d2 = t10.d, n4 = t10.e, c2 = e10.e, l2 = l2.slice(), o2 = c2 - n4) {
          for ((u2 = o2 < 0) ? (r10 = l2, o2 = -o2, s2 = d2.length) : (r10 = d2, n4 = c2, s2 = l2.length), o2 > (i2 = Math.max(Math.ceil(h2 / el), s2) + 2) && (o2 = i2, r10.length = 1), r10.reverse(), i2 = o2; i2--; ) r10.push(0);
          r10.reverse();
        } else {
          for ((u2 = (i2 = l2.length) < (s2 = d2.length)) && (s2 = i2), i2 = 0; i2 < s2; i2++) if (l2[i2] != d2[i2]) {
            u2 = l2[i2] < d2[i2];
            break;
          }
          o2 = 0;
        }
        for (u2 && (r10 = l2, l2 = d2, d2 = r10, t10.s = -t10.s), s2 = l2.length, i2 = d2.length - s2; i2 > 0; --i2) l2[s2++] = 0;
        for (i2 = d2.length; i2 > o2; ) {
          if (l2[--i2] < d2[i2]) {
            for (a2 = i2; a2 && 0 === l2[--a2]; ) l2[a2] = es - 1;
            --l2[a2], l2[i2] += es;
          }
          l2[i2] -= d2[i2];
        }
        for (; 0 === l2[--s2]; ) l2.pop();
        for (; 0 === l2[0]; l2.shift()) --n4;
        return l2[0] ? (t10.d = l2, t10.e = n4, Z ? B(t10, h2) : t10) : new p2(0);
      }
      function J(e10, t10, r10) {
        var n4, i2 = q(e10), a2 = j(e10.d), o2 = a2.length;
        return t10 ? (r10 && (n4 = r10 - o2) > 0 ? a2 = a2.charAt(0) + "." + a2.slice(1) + V(n4) : o2 > 1 && (a2 = a2.charAt(0) + "." + a2.slice(1)), a2 = a2 + (i2 < 0 ? "e" : "e+") + i2) : i2 < 0 ? (a2 = "0." + V(-i2 - 1) + a2, r10 && (n4 = r10 - o2) > 0 && (a2 += V(n4))) : i2 >= o2 ? (a2 += V(i2 + 1 - o2), r10 && (n4 = r10 - i2 - 1) > 0 && (a2 = a2 + "." + V(n4))) : ((n4 = i2 + 1) < o2 && (a2 = a2.slice(0, n4) + "." + a2.slice(n4)), r10 && (n4 = r10 - o2) > 0 && (i2 + 1 === o2 && (a2 += "."), a2 += V(n4))), e10.s < 0 ? "-" + a2 : a2;
      }
      function G(e10, t10) {
        if (e10.length > t10) return e10.length = t10, true;
      }
      function z(e10) {
        if (!e10 || "object" != typeof e10) throw Error(ee + "Object expected");
        var t10, r10, n4, i2 = ["precision", 1, Q, "rounding", 0, 8, "toExpNeg", -1 / 0, 0, "toExpPos", 0, 1 / 0];
        for (t10 = 0; t10 < i2.length; t10 += 3) if (void 0 !== (n4 = e10[r10 = i2[t10]])) {
          if (en(n4) === n4 && n4 >= i2[t10 + 1] && n4 <= i2[t10 + 2]) this[r10] = n4;
          else throw Error(et + r10 + ": " + n4);
        }
        if (void 0 !== (n4 = e10[r10 = "LN10"])) {
          if (n4 == Math.LN10) this[r10] = new this(n4);
          else throw Error(et + r10 + ": " + n4);
        }
        return this;
      }
      var Q, X, Y, Z, ee, et, er, en, ei, ea, eo, es, el, ec, eu, ed, ep, eh, ef, eg = s(() => {
        R(), I(), N(), $(), U(), em(), Q = 1e9, X = { precision: 20, rounding: 4, toExpNeg: -7, toExpPos: 21, LN10: "2.302585092994045684017991454684364207601101488628772976033327900967572609677352480235997205089598298341967784042286" }, Z = true, et = (ee = "[DecimalError] ") + "Invalid argument: ", er = ee + "Exponent out of range: ", en = Math.floor, ei = Math.pow, ea = /^(\d+(\.\d*)?|\.\d+)(e[+-]?\d+)?$/i, es = 1e7, ec = en(9007199254740991 / (el = 7)), (eu = {}).absoluteValue = eu.abs = function() {
          var e10 = new this.constructor(this);
          return e10.s && (e10.s = 1), e10;
        }, eu.comparedTo = eu.cmp = function(e10) {
          var t10, r10, n4, i2;
          if (e10 = new this.constructor(e10), this.s !== e10.s) return this.s || -e10.s;
          if (this.e !== e10.e) return this.e > e10.e ^ this.s < 0 ? 1 : -1;
          for (n4 = this.d.length, i2 = e10.d.length, t10 = 0, r10 = n4 < i2 ? n4 : i2; t10 < r10; ++t10) if (this.d[t10] !== e10.d[t10]) return this.d[t10] > e10.d[t10] ^ this.s < 0 ? 1 : -1;
          return n4 === i2 ? 0 : n4 > i2 ^ this.s < 0 ? 1 : -1;
        }, eu.decimalPlaces = eu.dp = function() {
          var e10 = this.d.length - 1, t10 = (e10 - this.e) * el;
          if (e10 = this.d[e10]) for (; e10 % 10 == 0; e10 /= 10) t10--;
          return t10 < 0 ? 0 : t10;
        }, eu.dividedBy = eu.div = function(e10) {
          return ed(this, new this.constructor(e10));
        }, eu.dividedToIntegerBy = eu.idiv = function(e10) {
          var t10 = this.constructor;
          return B(ed(this, new t10(e10), 0, 1), t10.precision);
        }, eu.equals = eu.eq = function(e10) {
          return !this.cmp(e10);
        }, eu.exponent = function() {
          return q(this);
        }, eu.greaterThan = eu.gt = function(e10) {
          return this.cmp(e10) > 0;
        }, eu.greaterThanOrEqualTo = eu.gte = function(e10) {
          return this.cmp(e10) >= 0;
        }, eu.isInteger = eu.isint = function() {
          return this.e > this.d.length - 2;
        }, eu.isNegative = eu.isneg = function() {
          return this.s < 0;
        }, eu.isPositive = eu.ispos = function() {
          return this.s > 0;
        }, eu.isZero = function() {
          return 0 === this.s;
        }, eu.lessThan = eu.lt = function(e10) {
          return 0 > this.cmp(e10);
        }, eu.lessThanOrEqualTo = eu.lte = function(e10) {
          return 1 > this.cmp(e10);
        }, eu.logarithm = eu.log = function(e10) {
          var t10, r10 = this.constructor, n4 = r10.precision, i2 = n4 + 5;
          if (void 0 === e10) e10 = new r10(10);
          else if ((e10 = new r10(e10)).s < 1 || e10.eq(eo)) throw Error(ee + "NaN");
          if (this.s < 1) throw Error(ee + (this.s ? "NaN" : "-Infinity"));
          return this.eq(eo) ? new r10(0) : (Z = false, t10 = ed(F(this, i2), F(e10, i2), i2), Z = true, B(t10, n4));
        }, eu.minus = eu.sub = function(e10) {
          return e10 = new this.constructor(e10), this.s == e10.s ? K(this, e10) : D(this, (e10.s = -e10.s, e10));
        }, eu.modulo = eu.mod = function(e10) {
          var t10, r10 = this.constructor, n4 = r10.precision;
          if (!(e10 = new r10(e10)).s) throw Error(ee + "NaN");
          return this.s ? (Z = false, t10 = ed(this, e10, 0, 1).times(e10), Z = true, this.minus(t10)) : B(new r10(this), n4);
        }, eu.naturalExponential = eu.exp = function() {
          return L(this);
        }, eu.naturalLogarithm = eu.ln = function() {
          return F(this);
        }, eu.negated = eu.neg = function() {
          var e10 = new this.constructor(this);
          return e10.s = -e10.s || 0, e10;
        }, eu.plus = eu.add = function(e10) {
          return e10 = new this.constructor(e10), this.s == e10.s ? D(this, e10) : K(this, (e10.s = -e10.s, e10));
        }, eu.precision = eu.sd = function(e10) {
          var t10, r10, n4;
          if (void 0 !== e10 && !!e10 !== e10 && 1 !== e10 && 0 !== e10) throw Error(et + e10);
          if (t10 = q(this) + 1, r10 = (n4 = this.d.length - 1) * el + 1, n4 = this.d[n4]) {
            for (; n4 % 10 == 0; n4 /= 10) r10--;
            for (n4 = this.d[0]; n4 >= 10; n4 /= 10) r10++;
          }
          return e10 && t10 > r10 ? t10 : r10;
        }, eu.squareRoot = eu.sqrt = function() {
          var e10, t10, r10, n4, i2, a2, o2, s2 = this.constructor;
          if (this.s < 1) {
            if (!this.s) return new s2(0);
            throw Error(ee + "NaN");
          }
          for (e10 = q(this), Z = false, 0 == (i2 = Math.sqrt(+this)) || i2 == 1 / 0 ? (((t10 = j(this.d)).length + e10) % 2 == 0 && (t10 += "0"), i2 = Math.sqrt(t10), e10 = en((e10 + 1) / 2) - (e10 < 0 || e10 % 2), n4 = new s2(t10 = i2 == 1 / 0 ? "5e" + e10 : (t10 = i2.toExponential()).slice(0, t10.indexOf("e") + 1) + e10)) : n4 = new s2(i2.toString()), i2 = o2 = (r10 = s2.precision) + 3; ; ) if (n4 = (a2 = n4).plus(ed(this, a2, o2 + 2)).times(0.5), j(a2.d).slice(0, o2) === (t10 = j(n4.d)).slice(0, o2)) {
            if (t10 = t10.slice(o2 - 3, o2 + 1), i2 == o2 && "4999" == t10) {
              if (B(a2, r10 + 1, 0), a2.times(a2).eq(this)) {
                n4 = a2;
                break;
              }
            } else if ("9999" != t10) break;
            o2 += 4;
          }
          return Z = true, B(n4, r10);
        }, eu.times = eu.mul = function(e10) {
          var t10, r10, n4, i2, a2, o2, s2, l2, c2, u2 = this.constructor, d2 = this.d, p2 = (e10 = new u2(e10)).d;
          if (!this.s || !e10.s) return new u2(0);
          for (e10.s *= this.s, r10 = this.e + e10.e, (l2 = d2.length) < (c2 = p2.length) && (a2 = d2, d2 = p2, p2 = a2, o2 = l2, l2 = c2, c2 = o2), a2 = [], n4 = o2 = l2 + c2; n4--; ) a2.push(0);
          for (n4 = c2; --n4 >= 0; ) {
            for (t10 = 0, i2 = l2 + n4; i2 > n4; ) s2 = a2[i2] + p2[n4] * d2[i2 - n4 - 1] + t10, a2[i2--] = s2 % es | 0, t10 = s2 / es | 0;
            a2[i2] = (a2[i2] + t10) % es | 0;
          }
          for (; !a2[--o2]; ) a2.pop();
          return t10 ? ++r10 : a2.shift(), e10.d = a2, e10.e = r10, Z ? B(e10, u2.precision) : e10;
        }, eu.toDecimalPlaces = eu.todp = function(e10, t10) {
          var r10 = this, n4 = r10.constructor;
          return r10 = new n4(r10), void 0 === e10 ? r10 : (M(e10, 0, Q), void 0 === t10 ? t10 = n4.rounding : M(t10, 0, 8), B(r10, e10 + q(r10) + 1, t10));
        }, eu.toExponential = function(e10, t10) {
          var r10, n4 = this, i2 = n4.constructor;
          return void 0 === e10 ? r10 = J(n4, true) : (M(e10, 0, Q), void 0 === t10 ? t10 = i2.rounding : M(t10, 0, 8), r10 = J(n4 = B(new i2(n4), e10 + 1, t10), true, e10 + 1)), r10;
        }, eu.toFixed = function(e10, t10) {
          var r10, n4, i2 = this.constructor;
          return void 0 === e10 ? J(this) : (M(e10, 0, Q), void 0 === t10 ? t10 = i2.rounding : M(t10, 0, 8), r10 = J((n4 = B(new i2(this), e10 + q(this) + 1, t10)).abs(), false, e10 + q(n4) + 1), this.isneg() && !this.isZero() ? "-" + r10 : r10);
        }, eu.toInteger = eu.toint = function() {
          var e10 = this.constructor;
          return B(new e10(this), q(this) + 1, e10.rounding);
        }, eu.toNumber = function() {
          return +this;
        }, eu.toPower = eu.pow = function(e10) {
          var t10, r10, n4, i2, a2, o2, s2 = this, l2 = s2.constructor, c2 = +(e10 = new l2(e10));
          if (!e10.s) return new l2(eo);
          if (!(s2 = new l2(s2)).s) {
            if (e10.s < 1) throw Error(ee + "Infinity");
            return s2;
          }
          if (s2.eq(eo)) return s2;
          if (n4 = l2.precision, e10.eq(eo)) return B(s2, n4);
          if (o2 = (t10 = e10.e) >= (r10 = e10.d.length - 1), a2 = s2.s, o2) {
            if ((r10 = c2 < 0 ? -c2 : c2) <= 9007199254740991) {
              for (i2 = new l2(eo), t10 = Math.ceil(n4 / el + 4), Z = false; r10 % 2 && G((i2 = i2.times(s2)).d, t10), 0 !== (r10 = en(r10 / 2)); ) G((s2 = s2.times(s2)).d, t10);
              return Z = true, e10.s < 0 ? new l2(eo).div(i2) : B(i2, n4);
            }
          } else if (a2 < 0) throw Error(ee + "NaN");
          return a2 = a2 < 0 && 1 & e10.d[Math.max(t10, r10)] ? -1 : 1, s2.s = 1, Z = false, i2 = e10.times(F(s2, n4 + 12)), Z = true, (i2 = L(i2)).s = a2, i2;
        }, eu.toPrecision = function(e10, t10) {
          var r10, n4, i2 = this, a2 = i2.constructor;
          return void 0 === e10 ? (r10 = q(i2), n4 = J(i2, r10 <= a2.toExpNeg || r10 >= a2.toExpPos)) : (M(e10, 1, Q), void 0 === t10 ? t10 = a2.rounding : M(t10, 0, 8), r10 = q(i2 = B(new a2(i2), e10, t10)), n4 = J(i2, e10 <= r10 || r10 <= a2.toExpNeg, e10)), n4;
        }, eu.toSignificantDigits = eu.tosd = function(e10, t10) {
          var r10 = this.constructor;
          return void 0 === e10 ? (e10 = r10.precision, t10 = r10.rounding) : (M(e10, 1, Q), void 0 === t10 ? t10 = r10.rounding : M(t10, 0, 8)), B(new r10(this), e10, t10);
        }, eu.toString = eu.valueOf = eu.val = eu.toJSON = eu[Symbol.for("nodejs.util.inspect.custom")] = function() {
          var e10 = q(this), t10 = this.constructor;
          return J(this, e10 <= t10.toExpNeg || e10 >= t10.toExpPos);
        }, ed = /* @__PURE__ */ function() {
          function e10(e11, t11) {
            var r11, n4 = 0, i2 = e11.length;
            for (e11 = e11.slice(); i2--; ) r11 = e11[i2] * t11 + n4, e11[i2] = r11 % es | 0, n4 = r11 / es | 0;
            return n4 && e11.unshift(n4), e11;
          }
          function t10(e11, t11, r11, n4) {
            var i2, a2;
            if (r11 != n4) a2 = r11 > n4 ? 1 : -1;
            else for (i2 = a2 = 0; i2 < r11; i2++) if (e11[i2] != t11[i2]) {
              a2 = e11[i2] > t11[i2] ? 1 : -1;
              break;
            }
            return a2;
          }
          function r10(e11, t11, r11) {
            for (var n4 = 0; r11--; ) e11[r11] -= n4, n4 = e11[r11] < t11[r11] ? 1 : 0, e11[r11] = n4 * es + e11[r11] - t11[r11];
            for (; !e11[0] && e11.length > 1; ) e11.shift();
          }
          return function(n4, i2, a2, o2) {
            var s2, l2, c2, u2, d2, p2, h2, f2, g2, m2, y2, w2, b2, _2, v2, S2, E2, A2, k2 = n4.constructor, x2 = n4.s == i2.s ? 1 : -1, P2 = n4.d, T2 = i2.d;
            if (!n4.s) return new k2(n4);
            if (!i2.s) throw Error(ee + "Division by zero");
            for (l2 = n4.e - i2.e, E2 = T2.length, v2 = P2.length, f2 = (h2 = new k2(x2)).d = [], c2 = 0; T2[c2] == (P2[c2] || 0); ) ++c2;
            if (T2[c2] > (P2[c2] || 0) && --l2, (w2 = null == a2 ? a2 = k2.precision : o2 ? a2 + (q(n4) - q(i2)) + 1 : a2) < 0) return new k2(0);
            if (w2 = w2 / el + 2 | 0, c2 = 0, 1 == E2) for (u2 = 0, T2 = T2[0], w2++; (c2 < v2 || u2) && w2--; c2++) b2 = u2 * es + (P2[c2] || 0), f2[c2] = b2 / T2 | 0, u2 = b2 % T2 | 0;
            else {
              for ((u2 = es / (T2[0] + 1) | 0) > 1 && (T2 = e10(T2, u2), P2 = e10(P2, u2), E2 = T2.length, v2 = P2.length), _2 = E2, m2 = (g2 = P2.slice(0, E2)).length; m2 < E2; ) g2[m2++] = 0;
              (A2 = T2.slice()).unshift(0), S2 = T2[0], T2[1] >= es / 2 && ++S2;
              do
                u2 = 0, (s2 = t10(T2, g2, E2, m2)) < 0 ? (y2 = g2[0], E2 != m2 && (y2 = y2 * es + (g2[1] || 0)), (u2 = y2 / S2 | 0) > 1 ? (u2 >= es && (u2 = es - 1), p2 = (d2 = e10(T2, u2)).length, m2 = g2.length, 1 == (s2 = t10(d2, g2, p2, m2)) && (u2--, r10(d2, E2 < p2 ? A2 : T2, p2))) : (0 == u2 && (s2 = u2 = 1), d2 = T2.slice()), (p2 = d2.length) < m2 && d2.unshift(0), r10(g2, d2, m2), -1 == s2 && (m2 = g2.length, (s2 = t10(T2, g2, E2, m2)) < 1 && (u2++, r10(g2, E2 < m2 ? A2 : T2, m2))), m2 = g2.length) : 0 === s2 && (u2++, g2 = [0]), f2[c2++] = u2, s2 && g2[0] ? g2[m2++] = P2[_2] || 0 : (g2 = [P2[_2]], m2 = 1);
              while ((_2++ < v2 || void 0 !== g2[0]) && w2--);
            }
            return f2[0] || f2.shift(), h2.e = l2, B(h2, o2 ? a2 + q(h2) + 1 : a2);
          };
        }(), eo = new (Y = function e10(t10) {
          var r10, n4, i2;
          function a2(e11) {
            if (!(this instanceof a2)) return new a2(e11);
            if (this.constructor = a2, e11 instanceof a2) {
              this.s = e11.s, this.e = e11.e, this.d = (e11 = e11.d) ? e11.slice() : e11;
              return;
            }
            if ("number" == typeof e11) {
              if (0 * e11 != 0) throw Error(et + e11);
              if (e11 > 0) this.s = 1;
              else if (e11 < 0) e11 = -e11, this.s = -1;
              else {
                this.s = 0, this.e = 0, this.d = [0];
                return;
              }
              if (e11 === ~~e11 && e11 < 1e7) {
                this.e = 0, this.d = [e11];
                return;
              }
              return W(this, e11.toString());
            }
            if ("string" != typeof e11) throw Error(et + e11);
            if (45 === e11.charCodeAt(0) ? (e11 = e11.slice(1), this.s = -1) : this.s = 1, ea.test(e11)) W(this, e11);
            else throw Error(et + e11);
          }
          if (a2.prototype = eu, a2.ROUND_UP = 0, a2.ROUND_DOWN = 1, a2.ROUND_CEIL = 2, a2.ROUND_FLOOR = 3, a2.ROUND_HALF_UP = 4, a2.ROUND_HALF_DOWN = 5, a2.ROUND_HALF_EVEN = 6, a2.ROUND_HALF_CEIL = 7, a2.ROUND_HALF_FLOOR = 8, a2.clone = e10, a2.config = a2.set = z, void 0 === t10 && (t10 = {}), t10) for (i2 = ["precision", "rounding", "toExpNeg", "toExpPos", "LN10"], r10 = 0; r10 < i2.length; ) t10.hasOwnProperty(n4 = i2[r10++]) || (t10[n4] = this[n4]);
          return a2.config(t10), a2;
        }(X))(1), ep = Y;
      }), em = s(() => {
        eg(), ef = eh = class extends ep {
          static isDecimal(e10) {
            return e10 instanceof ep;
          }
          static random(e10 = 20) {
            {
              let t10 = crypto.getRandomValues(new Uint8Array(e10)).reduce((e11, t11) => e11 + t11, "");
              return new ep(`0.${t10.slice(0, e10)}`);
            }
          }
        };
      });
      function ey() {
        return false;
      }
      var ew, eb = s(() => {
        R(), I(), N(), $(), U(), em(), ew = { existsSync: ey, promises: {} };
      });
      function e_(...e10) {
        return e10.join("/");
      }
      function ev(...e10) {
        return e10.join("/");
      }
      var eS, eE, eA = s(() => {
        R(), I(), N(), $(), U(), em(), eS = { resolve: e_, posix: { sep: "/" }, join: ev, sep: "/" };
      }), ek = s(() => {
        R(), I(), N(), $(), U(), em(), eE = class {
          constructor() {
            this.events = {};
          }
          on(e10, t10) {
            return this.events[e10] || (this.events[e10] = []), this.events[e10].push(t10), this;
          }
          emit(e10, ...t10) {
            return !!this.events[e10] && (this.events[e10].forEach((e11) => {
              e11(...t10);
            }), true);
          }
        };
      }), ex = l((e10, t10) => {
        R(), I(), N(), $(), U(), em(), t10.exports = (e11, t11 = 1, r10) => {
          if (r10 = { indent: " ", includeEmptyLines: false, ...r10 }, "string" != typeof e11) throw TypeError(`Expected \`input\` to be a \`string\`, got \`${typeof e11}\``);
          if ("number" != typeof t11) throw TypeError(`Expected \`count\` to be a \`number\`, got \`${typeof t11}\``);
          if ("string" != typeof r10.indent) throw TypeError(`Expected \`options.indent\` to be a \`string\`, got \`${typeof r10.indent}\``);
          if (0 === t11) return e11;
          let n4 = r10.includeEmptyLines ? /^/gm : /^(?!\s*$)/gm;
          return e11.replace(n4, r10.indent.repeat(t11));
        };
      }), eP = l((e10, t10) => {
        R(), I(), N(), $(), U(), em(), t10.exports = ({ onlyFirst: e11 = false } = {}) => RegExp("[\\u001B\\u009B][[\\]()#;?]*(?:(?:(?:(?:;[-a-zA-Z\\d\\/#&.:=?%@~_]+)*|[a-zA-Z\\d]+(?:;[-a-zA-Z\\d\\/#&.:=?%@~_]*)*)?\\u0007)|(?:(?:\\d{1,4}(?:;\\d{0,4})*)?[\\dA-PR-TZcf-ntqry=><~]))", e11 ? void 0 : "g");
      }), eT = l((e10, t10) => {
        R(), I(), N(), $(), U(), em();
        var r10 = eP();
        t10.exports = (e11) => "string" == typeof e11 ? e11.replace(r10(), "") : e11;
      }), eC = l((e10, t10) => {
        R(), I(), N(), $(), U(), em(), t10.exports = /* @__PURE__ */ function() {
          function e11(e12, t11, r10, n4, i2) {
            return e12 < t11 || r10 < t11 ? e12 > r10 ? r10 + 1 : e12 + 1 : n4 === i2 ? t11 : t11 + 1;
          }
          return function(t11, r10) {
            if (t11 === r10) return 0;
            if (t11.length > r10.length) {
              var n4 = t11;
              t11 = r10, r10 = n4;
            }
            for (var i2 = t11.length, a2 = r10.length; i2 > 0 && t11.charCodeAt(i2 - 1) === r10.charCodeAt(a2 - 1); ) i2--, a2--;
            for (var o2 = 0; o2 < i2 && t11.charCodeAt(o2) === r10.charCodeAt(o2); ) o2++;
            if (i2 -= o2, a2 -= o2, 0 === i2 || a2 < 3) return a2;
            var s2, l2, c2, u2, d2, p2, h2, f2, g2, m2, y2, w2, b2 = 0, _2 = [];
            for (s2 = 0; s2 < i2; s2++) _2.push(s2 + 1), _2.push(t11.charCodeAt(o2 + s2));
            for (var v2 = _2.length - 1; b2 < a2 - 3; ) for (g2 = r10.charCodeAt(o2 + (l2 = b2)), m2 = r10.charCodeAt(o2 + (c2 = b2 + 1)), y2 = r10.charCodeAt(o2 + (u2 = b2 + 2)), w2 = r10.charCodeAt(o2 + (d2 = b2 + 3)), p2 = b2 += 4, s2 = 0; s2 < v2; s2 += 2) l2 = e11(h2 = _2[s2], l2, c2, g2, f2 = _2[s2 + 1]), c2 = e11(l2, c2, u2, m2, f2), u2 = e11(c2, u2, d2, y2, f2), p2 = e11(u2, d2, p2, w2, f2), _2[s2] = p2, d2 = u2, u2 = c2, c2 = l2, l2 = h2;
            for (; b2 < a2; ) for (g2 = r10.charCodeAt(o2 + (l2 = b2)), p2 = ++b2, s2 = 0; s2 < v2; s2 += 2) h2 = _2[s2], _2[s2] = p2 = e11(h2, l2, p2, g2, _2[s2 + 1]), l2 = h2;
            return p2;
          };
        }();
      }), eO = l((e10, t10) => {
        t10.exports = { name: "@prisma/engines-version", version: "5.22.0-44.605197351a3c8bdd595af2d2a9bc3025bca48ea2", main: "index.js", types: "index.d.ts", license: "Apache-2.0", author: "Tim Suchanek <suchanek@prisma.io>", prisma: { enginesVersion: "605197351a3c8bdd595af2d2a9bc3025bca48ea2" }, repository: { type: "git", url: "https://github.com/prisma/engines-wrapper.git", directory: "packages/engines-version" }, devDependencies: { "@types/node": "18.19.34", typescript: "4.9.5" }, files: ["index.js", "index.d.ts"], scripts: { build: "tsc -d" } };
      }), eR = l(() => {
        R(), I(), N(), $(), U(), em();
      }), eI = {};
      c(eI, { Debug: () => e4, Decimal: () => ef, Extensions: () => eN, MetricsClient: () => ry, NotFoundError: () => tf, PrismaClientInitializationError: () => tg, PrismaClientKnownRequestError: () => th, PrismaClientRustPanicError: () => tm, PrismaClientUnknownRequestError: () => ty, PrismaClientValidationError: () => tw, Public: () => eD, Sql: () => rI, defineDmmfProperty: () => r_, deserializeJsonResponse: () => tb, dmmfToRuntimeDataModel: () => rw, empty: () => rU, getPrismaClient: () => n2, getRuntime: () => nl, join: () => rN, makeStrictEnum: () => n6, makeTypedQueryFactory: () => rA, objectEnumValues: () => t6, raw: () => r$, serializeJsonQuery: () => rf, skip: () => ru, sqltag: () => rD, warnEnvConflicts: () => void 0, warnOnce: () => tp }), e.exports = u(r({}, "__esModule", { value: true }), eI), R(), I(), N(), $(), U(), em();
      var eN = {};
      function e$(e10) {
        return "function" == typeof e10 ? e10 : (t10) => t10.$extends(e10);
      }
      function eU(e10) {
        return e10;
      }
      c(eN, { defineExtension: () => e$, getExtensionContext: () => eU }), R(), I(), N(), $(), U(), em(), R(), I(), N(), $(), U(), em(), R(), I(), N(), $(), U(), em();
      var eD = {};
      function eM(...e10) {
        return (e11) => e11;
      }
      c(eD, { validator: () => eM }), R(), I(), N(), $(), U(), em(), R(), I(), N(), $(), U(), em(), R(), I(), N(), $(), U(), em(), R(), I(), N(), $(), U(), em(), R(), I(), N(), $(), U(), em();
      var ej, eL, eq, eH, eV = true;
      "u" > typeof T && ({ FORCE_COLOR: ej, NODE_DISABLE_COLORS: eL, NO_COLOR: eq, TERM: eH } = T.env || {}, eV = T.stdout && T.stdout.isTTY);
      var eF = { enabled: !eL && null == eq && "dumb" !== eH && (null != ej && "0" !== ej || eV) };
      function eW(e10, t10) {
        let r10 = RegExp(`\\x1b\\[${t10}m`, "g"), n4 = `\x1B[${e10}m`, i2 = `\x1B[${t10}m`;
        return function(e11) {
          return eF.enabled && null != e11 ? n4 + (~("" + e11).indexOf(i2) ? e11.replace(r10, i2 + n4) : e11) + i2 : e11;
        };
      }
      eW(0, 0);
      var eB = eW(1, 22), eK = eW(2, 22), eJ = (eW(3, 23), eW(4, 24)), eG = (eW(7, 27), eW(8, 28), eW(9, 29), eW(30, 39), eW(31, 39)), ez = eW(32, 39), eQ = eW(33, 39), eX = eW(34, 39), eY = (eW(35, 39), eW(36, 39)), eZ = (eW(37, 39), eW(90, 39));
      eW(90, 39), eW(40, 49), eW(41, 49), eW(42, 49), eW(43, 49), eW(44, 49), eW(45, 49), eW(46, 49), eW(47, 49), R(), I(), N(), $(), U(), em();
      var e0 = ["green", "yellow", "blue", "magenta", "cyan", "red"], e1 = [], e2 = Date.now(), e5 = 0, e3 = "u" > typeof T ? T.env : {};
      globalThis.DEBUG ??= e3.DEBUG ?? "", globalThis.DEBUG_COLORS ??= !e3.DEBUG_COLORS || "true" === e3.DEBUG_COLORS;
      var e6 = { enable(e10) {
        "string" == typeof e10 && (globalThis.DEBUG = e10);
      }, disable() {
        let e10 = globalThis.DEBUG;
        return globalThis.DEBUG = "", e10;
      }, enabled(e10) {
        let t10 = globalThis.DEBUG.split(",").map((e11) => e11.replace(/[.+?^${}()|[\]\\]/g, "\\$&")), r10 = t10.some((t11) => "" !== t11 && "-" !== t11[0] && e10.match(RegExp(t11.split("*").join(".*") + "$"))), n4 = t10.some((t11) => "" !== t11 && "-" === t11[0] && e10.match(RegExp(t11.slice(1).split("*").join(".*") + "$")));
        return r10 && !n4;
      }, log: (...e10) => {
        let [t10, r10, ...n4] = e10;
        (console.warn ?? console.log)(`${t10} ${r10}`, ...n4);
      }, formatters: {} }, e4 = new Proxy(function(e10) {
        let t10 = { color: e0[e5++ % e0.length], enabled: e6.enabled(e10), namespace: e10, log: e6.log, extend: () => {
        } };
        return new Proxy((...e11) => {
          let { enabled: r10, namespace: n4, color: i2, log: a2 } = t10;
          if (0 !== e11.length && e1.push([n4, ...e11]), e1.length > 100 && e1.shift(), e6.enabled(n4) || r10) {
            let t11 = e11.map((e12) => "string" == typeof e12 ? e12 : function(e13, t12 = 2) {
              let r12 = /* @__PURE__ */ new Set();
              return JSON.stringify(e13, (e14, t13) => {
                if ("object" == typeof t13 && null !== t13) {
                  if (r12.has(t13)) return "[Circular *]";
                  r12.add(t13);
                } else if ("bigint" == typeof t13) return t13.toString();
                return t13;
              }, t12);
            }(e12)), r11 = `+${Date.now() - e2}ms`;
            e2 = Date.now(), a2(n4, ...t11, r11);
          }
        }, { get: (e11, r10) => t10[r10], set: (e11, r10, n4) => t10[r10] = n4 });
      }, { get: (e10, t10) => e6[t10], set: (e10, t10, r10) => e6[t10] = r10 });
      function e8(e10) {
        let t10;
        return ("library" === (t10 = T.env.PRISMA_CLIENT_ENGINE_TYPE) ? "library" : "binary" === t10 ? "binary" : void 0) || (e10?.config.engineType === "library" ? "library" : e10?.config.engineType === "binary" ? "binary" : "library");
      }
      R(), I(), N(), $(), U(), em(), R(), I(), N(), $(), U(), em(), R(), I(), N(), $(), U(), em(), R(), I(), N(), $(), U(), em(), R(), I(), N(), $(), U(), em(), ((e10) => {
        let t10;
        (t10 = e10.ModelAction ||= {}).findUnique = "findUnique", t10.findUniqueOrThrow = "findUniqueOrThrow", t10.findFirst = "findFirst", t10.findFirstOrThrow = "findFirstOrThrow", t10.findMany = "findMany", t10.create = "create", t10.createMany = "createMany", t10.createManyAndReturn = "createManyAndReturn", t10.update = "update", t10.updateMany = "updateMany", t10.upsert = "upsert", t10.delete = "delete", t10.deleteMany = "deleteMany", t10.groupBy = "groupBy", t10.count = "count", t10.aggregate = "aggregate", t10.findRaw = "findRaw", t10.aggregateRaw = "aggregateRaw";
      })(nu ||= {});
      var e9 = {};
      c(e9, { error: () => ti, info: () => tn, log: () => tt, query: () => ta, should: () => te, tags: () => e7, warn: () => tr }), R(), I(), N(), $(), U(), em();
      var e7 = { error: eG("prisma:error"), warn: eQ("prisma:warn"), info: eY("prisma:info"), query: eX("prisma:query") }, te = { warn: () => !T.env.PRISMA_DISABLE_WARNINGS };
      function tt(...e10) {
        console.log(...e10);
      }
      function tr(e10, ...t10) {
        te.warn() && console.warn(`${e7.warn} ${e10}`, ...t10);
      }
      function tn(e10, ...t10) {
        console.info(`${e7.info} ${e10}`, ...t10);
      }
      function ti(e10, ...t10) {
        console.error(`${e7.error} ${e10}`, ...t10);
      }
      function ta(e10, ...t10) {
        console.log(`${e7.query} ${e10}`, ...t10);
      }
      function to(e10, t10) {
        if (!e10) throw Error(`${t10}. This should never happen. If you see this error, please, open an issue at https://pris.ly/prisma-prisma-bug-report`);
      }
      function ts(e10, t10) {
        throw Error(t10);
      }
      R(), I(), N(), $(), U(), em(), R(), I(), N(), $(), U(), em(), R(), I(), N(), $(), U(), em(), R(), I(), N(), $(), U(), em();
      var tl = (e10, t10) => e10.reduce((e11, r10) => (e11[t10(r10)] = r10, e11), {});
      function tc(e10, t10) {
        let r10 = {};
        for (let n4 of Object.keys(e10)) r10[n4] = t10(e10[n4], n4);
        return r10;
      }
      function tu(e10, t10) {
        Object.defineProperty(e10, "name", { value: t10, configurable: true });
      }
      R(), I(), N(), $(), U(), em(), R(), I(), N(), $(), U(), em(), R(), I(), N(), $(), U(), em(), R(), I(), N(), $(), U(), em();
      var td = /* @__PURE__ */ new Set(), tp = (e10, t10, ...r10) => {
        td.has(e10) || (td.add(e10), tr(t10, ...r10));
      };
      R(), I(), N(), $(), U(), em();
      var th = class extends Error {
        constructor(e10, { code: t10, clientVersion: r10, meta: n4, batchRequestIdx: i2 }) {
          super(e10), this.name = "PrismaClientKnownRequestError", this.code = t10, this.clientVersion = r10, this.meta = n4, Object.defineProperty(this, "batchRequestIdx", { value: i2, enumerable: false, writable: true });
        }
        get [Symbol.toStringTag]() {
          return "PrismaClientKnownRequestError";
        }
      };
      tu(th, "PrismaClientKnownRequestError");
      var tf = class extends th {
        constructor(e10, t10) {
          super(e10, { code: "P2025", clientVersion: t10 }), this.name = "NotFoundError";
        }
      };
      tu(tf, "NotFoundError"), R(), I(), N(), $(), U(), em();
      var tg = class e10 extends Error {
        constructor(t10, r10, n4) {
          super(t10), this.name = "PrismaClientInitializationError", this.clientVersion = r10, this.errorCode = n4, Error.captureStackTrace(e10);
        }
        get [Symbol.toStringTag]() {
          return "PrismaClientInitializationError";
        }
      };
      tu(tg, "PrismaClientInitializationError"), R(), I(), N(), $(), U(), em();
      var tm = class extends Error {
        constructor(e10, t10) {
          super(e10), this.name = "PrismaClientRustPanicError", this.clientVersion = t10;
        }
        get [Symbol.toStringTag]() {
          return "PrismaClientRustPanicError";
        }
      };
      tu(tm, "PrismaClientRustPanicError"), R(), I(), N(), $(), U(), em();
      var ty = class extends Error {
        constructor(e10, { clientVersion: t10, batchRequestIdx: r10 }) {
          super(e10), this.name = "PrismaClientUnknownRequestError", this.clientVersion = t10, Object.defineProperty(this, "batchRequestIdx", { value: r10, writable: true, enumerable: false });
        }
        get [Symbol.toStringTag]() {
          return "PrismaClientUnknownRequestError";
        }
      };
      tu(ty, "PrismaClientUnknownRequestError"), R(), I(), N(), $(), U(), em();
      var tw = class extends Error {
        constructor(e10, { clientVersion: t10 }) {
          super(e10), this.name = "PrismaClientValidationError", this.clientVersion = t10;
        }
        get [Symbol.toStringTag]() {
          return "PrismaClientValidationError";
        }
      };
      function tb(e10) {
        return null === e10 ? e10 : Array.isArray(e10) ? e10.map(tb) : "object" == typeof e10 ? null !== e10 && "object" == typeof e10 && "string" == typeof e10.$type ? function({ $type: e11, value: t10 }) {
          switch (e11) {
            case "BigInt":
              return BigInt(t10);
            case "Bytes":
              return x.from(t10, "base64");
            case "DateTime":
              return new Date(t10);
            case "Decimal":
              return new ef(t10);
            case "Json":
              return JSON.parse(t10);
            default:
              ts(t10, "Unknown tagged value");
          }
        }(e10) : tc(e10, tb) : e10;
      }
      function t_(e10) {
        return e10.substring(0, 1).toLowerCase() + e10.substring(1);
      }
      function tv(e10) {
        return e10 instanceof Date || "[object Date]" === Object.prototype.toString.call(e10);
      }
      function tS(e10) {
        return "Invalid Date" !== e10.toString();
      }
      function tE(e10) {
        return !!eh.isDecimal(e10) || null !== e10 && "object" == typeof e10 && "number" == typeof e10.s && "number" == typeof e10.e && "function" == typeof e10.toFixed && Array.isArray(e10.d);
      }
      tu(tw, "PrismaClientValidationError"), R(), I(), N(), $(), U(), em(), em(), R(), I(), N(), $(), U(), em(), R(), I(), N(), $(), U(), em(), R(), I(), N(), $(), U(), em(), R(), I(), N(), $(), U(), em(), em(), R(), I(), N(), $(), U(), em(), R(), I(), N(), $(), U(), em(), d(ex());
      var tA = { red: eG, gray: eZ, dim: eK, bold: eB, underline: eJ, highlightSource: (e10) => e10.highlight() }, tk = { red: (e10) => e10, gray: (e10) => e10, dim: (e10) => e10, bold: (e10) => e10, underline: (e10) => e10, highlightSource: (e10) => e10 };
      function tx(e10) {
        let t10 = e10.showColors ? tA : tk, r10;
        return "u" > typeof $getTemplateParameters ? r10 = $getTemplateParameters(e10, t10) : r10 = function({ message: e11, originalMethod: t11, isPanic: r11, callArguments: n4 }) {
          return { functionName: `prisma.${t11}()`, message: e11, isPanic: r11 ?? false, callArguments: n4 };
        }(e10), function({ functionName: e11, location: t11, message: r11, isPanic: n4, contextLines: i2, callArguments: a2 }, o2) {
          let s2, l2 = [""], c2 = t11 ? " in" : ":";
          if (n4 ? (l2.push(o2.red(`Oops, an unknown error occurred! This is ${o2.bold("on us")}, you did nothing wrong.`)), l2.push(o2.red(`It occurred in the ${o2.bold(`\`${e11}\``)} invocation${c2}`))) : l2.push(o2.red(`Invalid ${o2.bold(`\`${e11}\``)} invocation${c2}`)), t11 && l2.push(o2.underline((s2 = [t11.fileName], t11.lineNumber && s2.push(String(t11.lineNumber)), t11.columnNumber && s2.push(String(t11.columnNumber)), s2.join(":")))), i2) {
            l2.push("");
            let e12 = [i2.toString()];
            a2 && (e12.push(a2), e12.push(o2.dim(")"))), l2.push(e12.join("")), a2 && l2.push("");
          } else l2.push(""), a2 && l2.push(a2), l2.push("");
          return l2.push(r11), l2.join(`
`);
        }(r10, t10);
      }
      R(), I(), N(), $(), U(), em();
      var tP = d(eC());
      function tT(e10) {
        let t10 = 0;
        return Array.isArray(e10.selectionPath) && (t10 += e10.selectionPath.length), Array.isArray(e10.argumentPath) && (t10 += e10.argumentPath.length), t10;
      }
      function tC(e10) {
        switch (e10.kind) {
          case "InvalidArgumentValue":
          case "ValueTooLarge":
            return 20;
          case "InvalidArgumentType":
            return 10;
          case "RequiredArgumentMissing":
            return -10;
          default:
            return 0;
        }
      }
      R(), I(), N(), $(), U(), em(), R(), I(), N(), $(), U(), em();
      var tO = class {
        constructor(e10, t10) {
          this.name = e10, this.value = t10, this.isRequired = false;
        }
        makeRequired() {
          return this.isRequired = true, this;
        }
        write(e10) {
          let { colors: { green: t10 } } = e10.context;
          e10.addMarginSymbol(t10(this.isRequired ? "+" : "?")), e10.write(t10(this.name)), this.isRequired || e10.write(t10("?")), e10.write(t10(": ")), "string" == typeof this.value ? e10.write(t10(this.value)) : e10.write(this.value);
        }
      };
      R(), I(), N(), $(), U(), em(), R(), I(), N(), $(), U(), em();
      var tR = class {
        constructor(e10 = 0, t10) {
          this.context = t10, this.lines = [], this.currentLine = "", this.currentIndent = 0, this.currentIndent = e10;
        }
        write(e10) {
          return "string" == typeof e10 ? this.currentLine += e10 : e10.write(this), this;
        }
        writeJoined(e10, t10, r10 = (e11, t11) => t11.write(e11)) {
          let n4 = t10.length - 1;
          for (let i2 = 0; i2 < t10.length; i2++) r10(t10[i2], this), i2 !== n4 && this.write(e10);
          return this;
        }
        writeLine(e10) {
          return this.write(e10).newLine();
        }
        newLine() {
          this.lines.push(this.indentedCurrentLine()), this.currentLine = "", this.marginSymbol = void 0;
          let e10 = this.afterNextNewLineCallback;
          return this.afterNextNewLineCallback = void 0, e10?.(), this;
        }
        withIndent(e10) {
          return this.indent(), e10(this), this.unindent(), this;
        }
        afterNextNewline(e10) {
          return this.afterNextNewLineCallback = e10, this;
        }
        indent() {
          return this.currentIndent++, this;
        }
        unindent() {
          return this.currentIndent > 0 && this.currentIndent--, this;
        }
        addMarginSymbol(e10) {
          return this.marginSymbol = e10, this;
        }
        toString() {
          return this.lines.concat(this.indentedCurrentLine()).join(`
`);
        }
        getCurrentLineLength() {
          return this.currentLine.length;
        }
        indentedCurrentLine() {
          let e10 = this.currentLine.padStart(this.currentLine.length + 2 * this.currentIndent);
          return this.marginSymbol ? this.marginSymbol + e10.slice(1) : e10;
        }
      };
      R(), I(), N(), $(), U(), em(), R(), I(), N(), $(), U(), em();
      var tI = class {
        constructor(e10) {
          this.value = e10;
        }
        write(e10) {
          e10.write(this.value);
        }
        markAsError() {
          this.value.markAsError();
        }
      };
      R(), I(), N(), $(), U(), em();
      var tN = (e10) => e10, t$ = { bold: tN, red: tN, green: tN, dim: tN, enabled: false }, tU = { bold: eB, red: eG, green: ez, dim: eK, enabled: true }, tD = { write(e10) {
        e10.writeLine(",");
      } };
      R(), I(), N(), $(), U(), em();
      var tM = class {
        constructor(e10) {
          this.contents = e10, this.isUnderlined = false, this.color = (e11) => e11;
        }
        underline() {
          return this.isUnderlined = true, this;
        }
        setColor(e10) {
          return this.color = e10, this;
        }
        write(e10) {
          let t10 = e10.getCurrentLineLength();
          e10.write(this.color(this.contents)), this.isUnderlined && e10.afterNextNewline(() => {
            e10.write(" ".repeat(t10)).writeLine(this.color("~".repeat(this.contents.length)));
          });
        }
      };
      R(), I(), N(), $(), U(), em();
      var tj = class {
        constructor() {
          this.hasError = false;
        }
        markAsError() {
          return this.hasError = true, this;
        }
      }, tL = class extends tj {
        constructor() {
          super(...arguments), this.items = [];
        }
        addItem(e10) {
          return this.items.push(new tI(e10)), this;
        }
        getField(e10) {
          return this.items[e10];
        }
        getPrintWidth() {
          return 0 === this.items.length ? 2 : Math.max(...this.items.map((e10) => e10.value.getPrintWidth())) + 2;
        }
        write(e10) {
          if (0 === this.items.length) {
            this.writeEmpty(e10);
            return;
          }
          this.writeWithItems(e10);
        }
        writeEmpty(e10) {
          let t10 = new tM("[]");
          this.hasError && t10.setColor(e10.context.colors.red).underline(), e10.write(t10);
        }
        writeWithItems(e10) {
          let { colors: t10 } = e10.context;
          e10.writeLine("[").withIndent(() => e10.writeJoined(tD, this.items).newLine()).write("]"), this.hasError && e10.afterNextNewline(() => {
            e10.writeLine(t10.red("~".repeat(this.getPrintWidth())));
          });
        }
        asObject() {
        }
      }, tq = class e10 extends tj {
        constructor() {
          super(...arguments), this.fields = {}, this.suggestions = [];
        }
        addField(e11) {
          this.fields[e11.name] = e11;
        }
        addSuggestion(e11) {
          this.suggestions.push(e11);
        }
        getField(e11) {
          return this.fields[e11];
        }
        getDeepField(t10) {
          let [r10, ...n4] = t10, i2 = this.getField(r10);
          if (!i2) return;
          let a2 = i2;
          for (let t11 of n4) {
            let r11;
            if (a2.value instanceof e10 ? r11 = a2.value.getField(t11) : a2.value instanceof tL && (r11 = a2.value.getField(Number(t11))), !r11) return;
            a2 = r11;
          }
          return a2;
        }
        getDeepFieldValue(e11) {
          return 0 === e11.length ? this : this.getDeepField(e11)?.value;
        }
        hasField(e11) {
          return !!this.getField(e11);
        }
        removeAllFields() {
          this.fields = {};
        }
        removeField(e11) {
          delete this.fields[e11];
        }
        getFields() {
          return this.fields;
        }
        isEmpty() {
          return 0 === Object.keys(this.fields).length;
        }
        getFieldValue(e11) {
          return this.getField(e11)?.value;
        }
        getDeepSubSelectionValue(t10) {
          let r10 = this;
          for (let n4 of t10) {
            if (!(r10 instanceof e10)) return;
            let t11 = r10.getSubSelectionValue(n4);
            if (!t11) return;
            r10 = t11;
          }
          return r10;
        }
        getDeepSelectionParent(t10) {
          let r10 = this.getSelectionParent();
          if (!r10) return;
          let n4 = r10;
          for (let r11 of t10) {
            let t11 = n4.value.getFieldValue(r11);
            if (!t11 || !(t11 instanceof e10)) return;
            let i2 = t11.getSelectionParent();
            if (!i2) return;
            n4 = i2;
          }
          return n4;
        }
        getSelectionParent() {
          let e11 = this.getField("select")?.value.asObject();
          if (e11) return { kind: "select", value: e11 };
          let t10 = this.getField("include")?.value.asObject();
          if (t10) return { kind: "include", value: t10 };
        }
        getSubSelectionValue(e11) {
          return this.getSelectionParent()?.value.fields[e11].value;
        }
        getPrintWidth() {
          let e11 = Object.values(this.fields);
          return 0 == e11.length ? 2 : Math.max(...e11.map((e12) => e12.getPrintWidth())) + 2;
        }
        write(e11) {
          let t10 = Object.values(this.fields);
          if (0 === t10.length && 0 === this.suggestions.length) {
            this.writeEmpty(e11);
            return;
          }
          this.writeWithContents(e11, t10);
        }
        asObject() {
          return this;
        }
        writeEmpty(e11) {
          let t10 = new tM("{}");
          this.hasError && t10.setColor(e11.context.colors.red).underline(), e11.write(t10);
        }
        writeWithContents(e11, t10) {
          e11.writeLine("{").withIndent(() => {
            e11.writeJoined(tD, [...t10, ...this.suggestions]).newLine();
          }), e11.write("}"), this.hasError && e11.afterNextNewline(() => {
            e11.writeLine(e11.context.colors.red("~".repeat(this.getPrintWidth())));
          });
        }
      };
      R(), I(), N(), $(), U(), em();
      var tH = class extends tj {
        constructor(e10) {
          super(), this.text = e10;
        }
        getPrintWidth() {
          return this.text.length;
        }
        write(e10) {
          let t10 = new tM(this.text);
          this.hasError && t10.underline().setColor(e10.context.colors.red), e10.write(t10);
        }
        asObject() {
        }
      };
      R(), I(), N(), $(), U(), em();
      var tV = class {
        constructor() {
          this.fields = [];
        }
        addField(e10, t10) {
          return this.fields.push({ write(r10) {
            let { green: n4, dim: i2 } = r10.context.colors;
            r10.write(n4(i2(`${e10}: ${t10}`))).addMarginSymbol(n4(i2("+")));
          } }), this;
        }
        write(e10) {
          let { colors: { green: t10 } } = e10.context;
          e10.writeLine(t10("{")).withIndent(() => {
            e10.writeJoined(tD, this.fields).newLine();
          }).write(t10("}")).addMarginSymbol(t10("+"));
        }
      };
      function tF(e10, t10, r10) {
        let n4 = [`Unknown argument \`${e10.red(t10)}\`.`], i2 = function(e11, t11) {
          let r11 = 1 / 0, n7;
          for (let i3 of t11) {
            let t12 = (0, tP.default)(e11, i3);
            t12 > 3 || t12 < r11 && (r11 = t12, n7 = i3);
          }
          return n7;
        }(t10, r10);
        return i2 && n4.push(`Did you mean \`${e10.green(i2)}\`?`), r10.length > 0 && n4.push(tG(e10)), n4.join(" ");
      }
      function tW(e10, t10) {
        for (let r10 of t10.fields) e10.hasField(r10.name) || e10.addSuggestion(new tO(r10.name, "true"));
      }
      function tB(e10, t10) {
        let [r10, n4] = tJ(e10), i2 = t10.arguments.getDeepSubSelectionValue(r10)?.asObject();
        if (!i2) return { parentKind: "unknown", fieldName: n4 };
        let a2 = i2.getFieldValue("select")?.asObject(), o2 = i2.getFieldValue("include")?.asObject(), s2 = i2.getFieldValue("omit")?.asObject(), l2 = a2?.getField(n4);
        return a2 && l2 ? { parentKind: "select", parent: a2, field: l2, fieldName: n4 } : (l2 = o2?.getField(n4), o2 && l2 ? { parentKind: "include", field: l2, parent: o2, fieldName: n4 } : (l2 = s2?.getField(n4), s2 && l2 ? { parentKind: "omit", field: l2, parent: s2, fieldName: n4 } : { parentKind: "unknown", fieldName: n4 }));
      }
      function tK(e10, t10) {
        if ("object" === t10.kind) for (let r10 of t10.fields) e10.hasField(r10.name) || e10.addSuggestion(new tO(r10.name, r10.typeNames.join(" | ")));
      }
      function tJ(e10) {
        let t10 = [...e10], r10 = t10.pop();
        if (!r10) throw Error("unexpected empty path");
        return [t10, r10];
      }
      function tG({ green: e10, enabled: t10 }) {
        return "Available options are " + (t10 ? `listed in ${e10("green")}` : "marked with ?") + ".";
      }
      function tz(e10, t10) {
        if (1 === t10.length) return t10[0];
        let r10 = [...t10], n4 = r10.pop();
        return `${r10.join(", ")} ${e10} ${n4}`;
      }
      R(), I(), N(), $(), U(), em(), R(), I(), N(), $(), U(), em(), R(), I(), N(), $(), U(), em();
      var tQ = class {
        constructor(e10, t10, r10, n4, i2) {
          this.modelName = e10, this.name = t10, this.typeName = r10, this.isList = n4, this.isEnum = i2;
        }
        _toGraphQLInputType() {
          let e10 = this.isList ? "List" : "", t10 = this.isEnum ? "Enum" : "";
          return `${e10}${t10}${this.typeName}FieldRefInput<${this.modelName}>`;
        }
      };
      function tX(e10) {
        return e10 instanceof tQ;
      }
      R(), I(), N(), $(), U(), em();
      var tY = Symbol(), tZ = /* @__PURE__ */ new WeakMap(), t0 = class {
        constructor(e10) {
          e10 === tY ? tZ.set(this, `Prisma.${this._getName()}`) : tZ.set(this, `new Prisma.${this._getNamespace()}.${this._getName()}()`);
        }
        _getName() {
          return this.constructor.name;
        }
        toString() {
          return tZ.get(this);
        }
      }, t1 = class extends t0 {
        _getNamespace() {
          return "NullTypes";
        }
      }, t2 = class extends t1 {
      };
      t4(t2, "DbNull");
      var t5 = class extends t1 {
      };
      t4(t5, "JsonNull");
      var t3 = class extends t1 {
      };
      t4(t3, "AnyNull");
      var t6 = { classes: { DbNull: t2, JsonNull: t5, AnyNull: t3 }, instances: { DbNull: new t2(tY), JsonNull: new t5(tY), AnyNull: new t3(tY) } };
      function t4(e10, t10) {
        Object.defineProperty(e10, "name", { value: t10, configurable: true });
      }
      R(), I(), N(), $(), U(), em();
      var t8 = class {
        constructor(e10, t10) {
          this.name = e10, this.value = t10, this.hasError = false;
        }
        markAsError() {
          this.hasError = true;
        }
        getPrintWidth() {
          return this.name.length + this.value.getPrintWidth() + 2;
        }
        write(e10) {
          let t10 = new tM(this.name);
          this.hasError && t10.underline().setColor(e10.context.colors.red), e10.write(t10).write(": ").write(this.value);
        }
      }, t9 = class {
        constructor(e10) {
          this.errorMessages = [], this.arguments = e10;
        }
        write(e10) {
          e10.write(this.arguments);
        }
        addErrorMessage(e10) {
          this.errorMessages.push(e10);
        }
        renderAllMessages(e10) {
          return this.errorMessages.map((t10) => t10(e10)).join(`
`);
        }
      };
      function t7(e10) {
        return new t9(function e11(t10) {
          let r10 = new tq();
          for (let [n4, i2] of Object.entries(t10)) {
            let t11 = new t8(n4, function t12(r11) {
              var n7;
              if ("string" == typeof r11) return new tH(JSON.stringify(r11));
              if ("number" == typeof r11 || "boolean" == typeof r11) return new tH(String(r11));
              if ("bigint" == typeof r11) return new tH(`${r11}n`);
              if (null === r11) return new tH("null");
              if (void 0 === r11) return new tH("undefined");
              if (tE(r11)) return new tH(`new Prisma.Decimal("${r11.toFixed()}")`);
              if (r11 instanceof Uint8Array) return new tH(x.isBuffer(r11) ? `Buffer.alloc(${r11.byteLength})` : `new Uint8Array(${r11.byteLength})`);
              if (r11 instanceof Date) {
                let e12 = tS(r11) ? r11.toISOString() : "Invalid Date";
                return new tH(`new Date("${e12}")`);
              }
              return r11 instanceof t0 ? new tH(`Prisma.${r11._getName()}`) : tX(r11) ? new tH(`prisma.${(n7 = r11.modelName).substring(0, 1).toLowerCase() + n7.substring(1)}.$fields.${r11.name}`) : Array.isArray(r11) ? function(e12) {
                let r12 = new tL();
                for (let n8 of e12) r12.addItem(t12(n8));
                return r12;
              }(r11) : "object" == typeof r11 ? e11(r11) : new tH(Object.prototype.toString.call(r11));
            }(i2));
            r10.addField(t11);
          }
          return r10;
        }(e10));
      }
      function re(e10, t10) {
        let r10 = "pretty" === t10 ? tU : t$;
        return { message: e10.renderAllMessages(r10), args: new tR(0, { colors: r10 }).write(e10).toString() };
      }
      function rt({ args: e10, errors: t10, errorFormat: r10, callsite: n4, originalMethod: i2, clientVersion: a2, globalOmit: o2 }) {
        let s2 = t7(e10);
        for (let e11 of t10) !function e12(t11, r11, n7) {
          switch (t11.kind) {
            case "MutuallyExclusiveFields":
              let i3;
              (i3 = r11.arguments.getDeepSubSelectionValue(t11.selectionPath)?.asObject()) && (i3.getField(t11.firstField)?.markAsError(), i3.getField(t11.secondField)?.markAsError()), r11.addErrorMessage((e13) => `Please ${e13.bold("either")} use ${e13.green(`\`${t11.firstField}\``)} or ${e13.green(`\`${t11.secondField}\``)}, but ${e13.red("not both")} at the same time.`);
              break;
            case "IncludeOnScalar":
              !function(e13, t12) {
                let [r12, n8] = tJ(e13.selectionPath), i4 = e13.outputType, a4 = t12.arguments.getDeepSelectionParent(r12)?.value;
                if (a4 && (a4.getField(n8)?.markAsError(), i4)) for (let e14 of i4.fields) e14.isRelation && a4.addSuggestion(new tO(e14.name, "true"));
                t12.addErrorMessage((e14) => {
                  let t13 = `Invalid scalar field ${e14.red(`\`${n8}\``)} for ${e14.bold("include")} statement`;
                  return i4 ? t13 += ` on model ${e14.bold(i4.name)}. ${tG(e14)}` : t13 += ".", t13 += `
Note that ${e14.bold("include")} statements only accept relation fields.`;
                });
              }(t11, r11);
              break;
            case "EmptySelection":
              !function(e13, t12, r12) {
                let n8 = t12.arguments.getDeepSubSelectionValue(e13.selectionPath)?.asObject();
                if (n8) {
                  let r13 = n8.getField("omit")?.value.asObject();
                  if (r13) {
                    !function(e14, t13, r14) {
                      for (let t14 of (r14.removeAllFields(), e14.outputType.fields)) r14.addSuggestion(new tO(t14.name, "false"));
                      t13.addErrorMessage((t14) => `The ${t14.red("omit")} statement includes every field of the model ${t14.bold(e14.outputType.name)}. At least one field must be included in the result`);
                    }(e13, t12, r13);
                    return;
                  }
                  if (n8.hasField("select")) {
                    let r14, n9, i4;
                    r14 = e13.outputType, n9 = t12.arguments.getDeepSelectionParent(e13.selectionPath)?.value, i4 = n9?.isEmpty() ?? false, n9 && (n9.removeAllFields(), tW(n9, r14)), t12.addErrorMessage((e14) => i4 ? `The ${e14.red("`select`")} statement for type ${e14.bold(r14.name)} must not be empty. ${tG(e14)}` : `The ${e14.red("`select`")} statement for type ${e14.bold(r14.name)} needs ${e14.bold("at least one truthy value")}.`);
                    return;
                  }
                }
                if (r12?.[t_(e13.outputType.name)]) {
                  !function(e14, t13) {
                    let r13 = new tV();
                    for (let t14 of e14.outputType.fields) t14.isRelation || r13.addField(t14.name, "false");
                    let n9 = new tO("omit", r13).makeRequired();
                    if (0 === e14.selectionPath.length) t13.arguments.addSuggestion(n9);
                    else {
                      let [r14, i4] = tJ(e14.selectionPath), a4 = t13.arguments.getDeepSelectionParent(r14)?.value.asObject()?.getField(i4);
                      if (a4) {
                        let e15 = a4?.value.asObject() ?? new tq();
                        e15.addSuggestion(n9), a4.value = e15;
                      }
                    }
                    t13.addErrorMessage((t14) => `The global ${t14.red("omit")} configuration excludes every field of the model ${t14.bold(e14.outputType.name)}. At least one field must be included in the result`);
                  }(e13, t12);
                  return;
                }
                t12.addErrorMessage(() => `Unknown field at "${e13.selectionPath.join(".")} selection"`);
              }(t11, r11, n7);
              break;
            case "UnknownSelectionField":
              !function(e13, t12) {
                let r12 = tB(e13.selectionPath, t12);
                if ("unknown" !== r12.parentKind) {
                  r12.field.markAsError();
                  let t13 = r12.parent;
                  switch (r12.parentKind) {
                    case "select":
                      tW(t13, e13.outputType);
                      break;
                    case "include":
                      !function(e14, t14) {
                        for (let r13 of t14.fields) r13.isRelation && !e14.hasField(r13.name) && e14.addSuggestion(new tO(r13.name, "true"));
                      }(t13, e13.outputType);
                      break;
                    case "omit":
                      !function(e14, t14) {
                        for (let r13 of t14.fields) e14.hasField(r13.name) || r13.isRelation || e14.addSuggestion(new tO(r13.name, "true"));
                      }(t13, e13.outputType);
                  }
                }
                t12.addErrorMessage((t13) => {
                  let n8 = [`Unknown field ${t13.red(`\`${r12.fieldName}\``)}`];
                  return "unknown" !== r12.parentKind && n8.push(`for ${t13.bold(r12.parentKind)} statement`), n8.push(`on model ${t13.bold(`\`${e13.outputType.name}\``)}.`), n8.push(tG(t13)), n8.join(" ");
                });
              }(t11, r11);
              break;
            case "InvalidSelectionValue":
              let a3;
              "unknown" !== (a3 = tB(t11.selectionPath, r11)).parentKind && a3.field.value.markAsError(), r11.addErrorMessage((e13) => `Invalid value for selection field \`${e13.red(a3.fieldName)}\`: ${t11.underlyingError}`);
              break;
            case "UnknownArgument":
              let o3, s3;
              o3 = t11.argumentPath[0], (s3 = r11.arguments.getDeepSubSelectionValue(t11.selectionPath)?.asObject()) && (s3.getField(o3)?.markAsError(), function(e13, t12) {
                for (let r12 of t12) e13.hasField(r12.name) || e13.addSuggestion(new tO(r12.name, r12.typeNames.join(" | ")));
              }(s3, t11.arguments)), r11.addErrorMessage((e13) => tF(e13, o3, t11.arguments.map((e14) => e14.name)));
              break;
            case "UnknownInputField":
              !function(e13, t12) {
                let [r12, n8] = tJ(e13.argumentPath), i4 = t12.arguments.getDeepSubSelectionValue(e13.selectionPath)?.asObject();
                if (i4) {
                  i4.getDeepField(e13.argumentPath)?.markAsError();
                  let t13 = i4.getDeepFieldValue(r12)?.asObject();
                  t13 && tK(t13, e13.inputType);
                }
                t12.addErrorMessage((t13) => tF(t13, n8, e13.inputType.fields.map((e14) => e14.name)));
              }(t11, r11);
              break;
            case "RequiredArgumentMissing":
              !function(e13, t12) {
                let r12;
                t12.addErrorMessage((e14) => r12?.value instanceof tH && "null" === r12.value.text ? `Argument \`${e14.green(a4)}\` must not be ${e14.red("null")}.` : `Argument \`${e14.green(a4)}\` is missing.`);
                let n8 = t12.arguments.getDeepSubSelectionValue(e13.selectionPath)?.asObject();
                if (!n8) return;
                let [i4, a4] = tJ(e13.argumentPath), o4 = new tV(), s4 = n8.getDeepFieldValue(i4)?.asObject();
                if (s4) {
                  if ((r12 = s4.getField(a4)) && s4.removeField(a4), 1 === e13.inputTypes.length && "object" === e13.inputTypes[0].kind) {
                    for (let t13 of e13.inputTypes[0].fields) o4.addField(t13.name, t13.typeNames.join(" | "));
                    s4.addSuggestion(new tO(a4, o4).makeRequired());
                  } else {
                    let t13 = e13.inputTypes.map(function e14(t14) {
                      return "list" === t14.kind ? `${e14(t14.elementType)}[]` : t14.name;
                    }).join(" | ");
                    s4.addSuggestion(new tO(a4, t13).makeRequired());
                  }
                }
              }(t11, r11);
              break;
            case "InvalidArgumentType":
              let l3, c3;
              l3 = t11.argument.name, (c3 = r11.arguments.getDeepSubSelectionValue(t11.selectionPath)?.asObject()) && c3.getDeepFieldValue(t11.argumentPath)?.markAsError(), r11.addErrorMessage((e13) => {
                let r12 = tz("or", t11.argument.typeNames.map((t12) => e13.green(t12)));
                return `Argument \`${e13.bold(l3)}\`: Invalid value provided. Expected ${r12}, provided ${e13.red(t11.inferredType)}.`;
              });
              break;
            case "InvalidArgumentValue":
              let u2, d2;
              u2 = t11.argument.name, (d2 = r11.arguments.getDeepSubSelectionValue(t11.selectionPath)?.asObject()) && d2.getDeepFieldValue(t11.argumentPath)?.markAsError(), r11.addErrorMessage((e13) => {
                let r12 = [`Invalid value for argument \`${e13.bold(u2)}\``];
                if (t11.underlyingError && r12.push(`: ${t11.underlyingError}`), r12.push("."), t11.argument.typeNames.length > 0) {
                  let n8 = tz("or", t11.argument.typeNames.map((t12) => e13.green(t12)));
                  r12.push(` Expected ${n8}.`);
                }
                return r12.join("");
              });
              break;
            case "ValueTooLarge":
              !function(e13, t12) {
                let r12 = e13.argument.name, n8 = t12.arguments.getDeepSubSelectionValue(e13.selectionPath)?.asObject(), i4;
                if (n8) {
                  let t13 = n8.getDeepField(e13.argumentPath)?.value;
                  t13?.markAsError(), t13 instanceof tH && (i4 = t13.text);
                }
                t12.addErrorMessage((e14) => {
                  let t13 = ["Unable to fit value"];
                  return i4 && t13.push(e14.red(i4)), t13.push(`into a 64-bit signed integer for field \`${e14.bold(r12)}\``), t13.join(" ");
                });
              }(t11, r11);
              break;
            case "SomeFieldsMissing":
              !function(e13, t12) {
                let r12 = e13.argumentPath[e13.argumentPath.length - 1], n8 = t12.arguments.getDeepSubSelectionValue(e13.selectionPath)?.asObject();
                if (n8) {
                  let t13 = n8.getDeepFieldValue(e13.argumentPath)?.asObject();
                  t13 && tK(t13, e13.inputType);
                }
                t12.addErrorMessage((t13) => {
                  let n9 = [`Argument \`${t13.bold(r12)}\` of type ${t13.bold(e13.inputType.name)} needs`];
                  return 1 === e13.constraints.minFieldCount ? e13.constraints.requiredFields ? n9.push(`${t13.green("at least one of")} ${tz("or", e13.constraints.requiredFields.map((e14) => `\`${t13.bold(e14)}\``))} arguments.`) : n9.push(`${t13.green("at least one")} argument.`) : n9.push(`${t13.green(`at least ${e13.constraints.minFieldCount}`)} arguments.`), n9.push(tG(t13)), n9.join(" ");
                });
              }(t11, r11);
              break;
            case "TooManyFieldsGiven":
              !function(e13, t12) {
                let r12 = e13.argumentPath[e13.argumentPath.length - 1], n8 = t12.arguments.getDeepSubSelectionValue(e13.selectionPath)?.asObject(), i4 = [];
                if (n8) {
                  let t13 = n8.getDeepFieldValue(e13.argumentPath)?.asObject();
                  t13 && (t13.markAsError(), i4 = Object.keys(t13.getFields()));
                }
                t12.addErrorMessage((t13) => {
                  let n9 = [`Argument \`${t13.bold(r12)}\` of type ${t13.bold(e13.inputType.name)} needs`];
                  return 1 === e13.constraints.minFieldCount && 1 == e13.constraints.maxFieldCount ? n9.push(`${t13.green("exactly one")} argument,`) : 1 == e13.constraints.maxFieldCount ? n9.push(`${t13.green("at most one")} argument,`) : n9.push(`${t13.green(`at most ${e13.constraints.maxFieldCount}`)} arguments,`), n9.push(`but you provided ${tz("and", i4.map((e14) => t13.red(e14)))}. Please choose`), 1 === e13.constraints.maxFieldCount ? n9.push("one.") : n9.push(`${e13.constraints.maxFieldCount}.`), n9.join(" ");
                });
              }(t11, r11);
              break;
            case "Union":
              let p2;
              (p2 = function(e13, t12) {
                if (0 === e13.length) return;
                let r12 = e13[0];
                for (let n8 = 1; n8 < e13.length; n8++) 0 > t12(r12, e13[n8]) && (r12 = e13[n8]);
                return r12;
              }(function(e13) {
                let t12 = /* @__PURE__ */ new Map(), r12 = [];
                for (let a4 of e13) {
                  var n8, i4;
                  if ("InvalidArgumentType" !== a4.kind) {
                    r12.push(a4);
                    continue;
                  }
                  let e14 = `${a4.selectionPath.join(".")}:${a4.argumentPath.join(".")}`, o4 = t12.get(e14);
                  o4 ? t12.set(e14, { ...a4, argument: { ...a4.argument, typeNames: (n8 = o4.argument.typeNames, i4 = a4.argument.typeNames, [...new Set(n8.concat(i4))]) } }) : t12.set(e14, a4);
                }
                return r12.push(...t12.values()), r12;
              }(function e13(t12) {
                return t12.errors.flatMap((t13) => "Union" === t13.kind ? e13(t13) : [t13]);
              }(t11)), (e13, t12) => {
                let r12 = tT(e13), n8 = tT(t12);
                return r12 !== n8 ? r12 - n8 : tC(e13) - tC(t12);
              })) ? e12(p2, r11, n7) : r11.addErrorMessage(() => "Unknown error");
              break;
            default:
              throw Error("not implemented: " + t11.kind);
          }
        }(e11, s2, o2);
        let { message: l2, args: c2 } = re(s2, r10);
        throw new tw(tx({ message: l2, callsite: n4, originalMethod: i2, showColors: "pretty" === r10, callArguments: c2 }), { clientVersion: a2 });
      }
      R(), I(), N(), $(), U(), em(), R(), I(), N(), $(), U(), em();
      var rr = class {
        constructor() {
          this._map = /* @__PURE__ */ new Map();
        }
        get(e10) {
          return this._map.get(e10)?.value;
        }
        set(e10, t10) {
          this._map.set(e10, { value: t10 });
        }
        getOrCreate(e10, t10) {
          let r10 = this._map.get(e10);
          if (r10) return r10.value;
          let n4 = t10();
          return this.set(e10, n4), n4;
        }
      };
      function rn(e10) {
        let t10;
        return { get: () => (t10 || (t10 = { value: e10() }), t10.value) };
      }
      function ri(e10) {
        return e10.replace(/^./, (e11) => e11.toLowerCase());
      }
      function ra(e10, t10, r10) {
        return r10 ? tc(r10, ({ needs: e11, compute: r11 }, n4) => {
          let i2;
          return { name: n4, needs: e11 ? Object.keys(e11).filter((t11) => e11[t11]) : [], compute: (i2 = t10?.[n4]?.compute) ? (e12) => r11({ ...e12, [n4]: i2(e12) }) : r11 };
        }) : {};
      }
      R(), I(), N(), $(), U(), em(), R(), I(), N(), $(), U(), em(), R(), I(), N(), $(), U(), em();
      var ro = class {
        constructor(e10, t10) {
          this.extension = e10, this.previous = t10, this.computedFieldsCache = new rr(), this.modelExtensionsCache = new rr(), this.queryCallbacksCache = new rr(), this.clientExtensions = rn(() => this.extension.client ? { ...this.previous?.getAllClientExtensions(), ...this.extension.client } : this.previous?.getAllClientExtensions()), this.batchCallbacks = rn(() => {
            let e11 = this.previous?.getAllBatchQueryCallbacks() ?? [], t11 = this.extension.query?.$__internalBatch;
            return t11 ? e11.concat(t11) : e11;
          });
        }
        getAllComputedFields(e10) {
          return this.computedFieldsCache.getOrCreate(e10, () => {
            var t10, r10, n4;
            let i2, a2, o2;
            return t10 = this.previous?.getAllComputedFields(e10), r10 = this.extension, i2 = ri(e10), r10.result && (r10.result.$allModels || r10.result[i2]) ? (n4 = { ...t10, ...ra(r10.name, t10, r10.result.$allModels), ...ra(r10.name, t10, r10.result[i2]) }, a2 = new rr(), o2 = (e11, t11) => a2.getOrCreate(e11, () => t11.has(e11) ? [e11] : (t11.add(e11), n4[e11] ? n4[e11].needs.flatMap((e12) => o2(e12, t11)) : [e11])), tc(n4, (e11) => ({ ...e11, needs: o2(e11.name, /* @__PURE__ */ new Set()) }))) : t10;
          });
        }
        getAllClientExtensions() {
          return this.clientExtensions.get();
        }
        getAllModelExtensions(e10) {
          return this.modelExtensionsCache.getOrCreate(e10, () => {
            let t10 = ri(e10);
            return this.extension.model && (this.extension.model[t10] || this.extension.model.$allModels) ? { ...this.previous?.getAllModelExtensions(e10), ...this.extension.model.$allModels, ...this.extension.model[t10] } : this.previous?.getAllModelExtensions(e10);
          });
        }
        getAllQueryCallbacks(e10, t10) {
          return this.queryCallbacksCache.getOrCreate(`${e10}:${t10}`, () => {
            let r10 = this.previous?.getAllQueryCallbacks(e10, t10) ?? [], n4 = [], i2 = this.extension.query;
            return i2 && (i2[e10] || i2.$allModels || i2[t10] || i2.$allOperations) ? (void 0 !== i2[e10] && (void 0 !== i2[e10][t10] && n4.push(i2[e10][t10]), void 0 !== i2[e10].$allOperations && n4.push(i2[e10].$allOperations)), "$none" !== e10 && void 0 !== i2.$allModels && (void 0 !== i2.$allModels[t10] && n4.push(i2.$allModels[t10]), void 0 !== i2.$allModels.$allOperations && n4.push(i2.$allModels.$allOperations)), void 0 !== i2[t10] && n4.push(i2[t10]), void 0 !== i2.$allOperations && n4.push(i2.$allOperations), r10.concat(n4)) : r10;
          });
        }
        getAllBatchQueryCallbacks() {
          return this.batchCallbacks.get();
        }
      }, rs = class e10 {
        constructor(e11) {
          this.head = e11;
        }
        static empty() {
          return new e10();
        }
        static single(t10) {
          return new e10(new ro(t10));
        }
        isEmpty() {
          return void 0 === this.head;
        }
        append(t10) {
          return new e10(new ro(t10, this.head));
        }
        getAllComputedFields(e11) {
          return this.head?.getAllComputedFields(e11);
        }
        getAllClientExtensions() {
          return this.head?.getAllClientExtensions();
        }
        getAllModelExtensions(e11) {
          return this.head?.getAllModelExtensions(e11);
        }
        getAllQueryCallbacks(e11, t10) {
          return this.head?.getAllQueryCallbacks(e11, t10) ?? [];
        }
        getAllBatchQueryCallbacks() {
          return this.head?.getAllBatchQueryCallbacks() ?? [];
        }
      };
      R(), I(), N(), $(), U(), em(), R(), I(), N(), $(), U(), em();
      var rl = Symbol(), rc = class {
        constructor(e10) {
          if (e10 !== rl) throw Error("Skip instance can not be constructed directly");
        }
        ifUndefined(e10) {
          return void 0 === e10 ? ru : e10;
        }
      }, ru = new rc(rl);
      function rd(e10) {
        return e10 instanceof rc;
      }
      var rp = { findUnique: "findUnique", findUniqueOrThrow: "findUniqueOrThrow", findFirst: "findFirst", findFirstOrThrow: "findFirstOrThrow", findMany: "findMany", count: "aggregate", create: "createOne", createMany: "createMany", createManyAndReturn: "createManyAndReturn", update: "updateOne", updateMany: "updateMany", upsert: "upsertOne", delete: "deleteOne", deleteMany: "deleteMany", executeRaw: "executeRaw", queryRaw: "queryRaw", aggregate: "aggregate", groupBy: "groupBy", runCommandRaw: "runCommandRaw", findRaw: "findRaw", aggregateRaw: "aggregateRaw" }, rh = "explicitly `undefined` values are not allowed";
      function rf({ modelName: e10, action: t10, args: r10, runtimeDataModel: n4, extensions: i2 = rs.empty(), callsite: a2, clientMethod: o2, errorFormat: s2, clientVersion: l2, previewFeatures: c2, globalOmit: u2 }) {
        let d2 = new rm({ runtimeDataModel: n4, modelName: e10, action: t10, rootArgs: r10, callsite: a2, extensions: i2, selectionPath: [], argumentPath: [], originalMethod: o2, errorFormat: s2, clientVersion: l2, previewFeatures: c2, globalOmit: u2 });
        return { modelName: e10, action: rp[t10], query: function e11({ select: t11, include: r11, ...n7 } = {}, i3) {
          var a3;
          let o3, s3;
          return i3.isPreviewFeatureOn("omitApi") && (o3 = n7.omit, delete n7.omit), { arguments: function e12(t12, r12) {
            if (t12.$type) return { $type: "Raw", value: t12 };
            let n8 = {};
            for (let i4 in t12) {
              let a4 = t12[i4], o4 = r12.nestArgument(i4);
              rd(a4) || (void 0 !== a4 ? n8[i4] = function t13(r13, n9) {
                if (null === r13) return null;
                if ("string" == typeof r13 || "number" == typeof r13 || "boolean" == typeof r13) return r13;
                if ("bigint" == typeof r13) return { $type: "BigInt", value: String(r13) };
                if (tv(r13)) {
                  if (tS(r13)) return { $type: "DateTime", value: r13.toISOString() };
                  n9.throwValidationError({ kind: "InvalidArgumentValue", selectionPath: n9.getSelectionPath(), argumentPath: n9.getArgumentPath(), argument: { name: n9.getArgumentName(), typeNames: ["Date"] }, underlyingError: "Provided Date object is invalid" });
                }
                if (tX(r13)) return { $type: "FieldRef", value: { _ref: r13.name, _container: r13.modelName } };
                if (Array.isArray(r13)) return function(e13, r14) {
                  let n10 = [];
                  for (let i5 = 0; i5 < e13.length; i5++) {
                    let a5 = r14.nestArgument(String(i5)), o5 = e13[i5];
                    if (void 0 === o5 || rd(o5)) {
                      let e14 = void 0 === o5 ? "undefined" : "Prisma.skip";
                      r14.throwValidationError({ kind: "InvalidArgumentValue", selectionPath: a5.getSelectionPath(), argumentPath: a5.getArgumentPath(), argument: { name: `${r14.getArgumentName()}[${i5}]`, typeNames: [] }, underlyingError: `Can not use \`${e14}\` value within array. Use \`null\` or filter out \`${e14}\` values` });
                    }
                    n10.push(t13(o5, a5));
                  }
                  return n10;
                }(r13, n9);
                if (ArrayBuffer.isView(r13)) return { $type: "Bytes", value: x.from(r13).toString("base64") };
                if ("object" == typeof r13 && null !== r13 && true === r13.__prismaRawParameters__) return r13.values;
                if (tE(r13)) return { $type: "Decimal", value: r13.toFixed() };
                if (r13 instanceof t0) {
                  if (r13 !== t6.instances[r13._getName()]) throw Error("Invalid ObjectEnumValue");
                  return { $type: "Enum", value: r13._getName() };
                }
                return "object" == typeof r13 && null !== r13 && "function" == typeof r13.toJSON ? r13.toJSON() : "object" == typeof r13 ? e12(r13, n9) : void n9.throwValidationError({ kind: "InvalidArgumentValue", selectionPath: n9.getSelectionPath(), argumentPath: n9.getArgumentPath(), argument: { name: n9.getArgumentName(), typeNames: [] }, underlyingError: `We could not serialize ${Object.prototype.toString.call(r13)} value. Serialize the object to JSON or implement a ".toJSON()" method on it` });
              }(a4, o4) : r12.isPreviewFeatureOn("strictUndefinedChecks") && r12.throwValidationError({ kind: "InvalidArgumentValue", argumentPath: o4.getArgumentPath(), selectionPath: r12.getSelectionPath(), argument: { name: r12.getArgumentName(), typeNames: [] }, underlyingError: rh }));
            }
            return n8;
          }(n7, i3), selection: (a3 = o3, t11 ? (r11 ? i3.throwValidationError({ kind: "MutuallyExclusiveFields", firstField: "include", secondField: "select", selectionPath: i3.getSelectionPath() }) : a3 && i3.isPreviewFeatureOn("omitApi") && i3.throwValidationError({ kind: "MutuallyExclusiveFields", firstField: "omit", secondField: "select", selectionPath: i3.getSelectionPath() }), function(t12, r12) {
            let n8 = {}, i4 = r12.getComputedFields();
            for (let [a4, o4] of Object.entries(function(e12, t13) {
              if (!t13) return e12;
              let r13 = { ...e12 };
              for (let n9 of Object.values(t13)) if (e12[n9.name]) for (let e13 of n9.needs) r13[e13] = true;
              return r13;
            }(t12, i4))) {
              if (rd(o4)) continue;
              let t13 = r12.nestSelection(a4);
              rg(o4, t13);
              let s4 = r12.findField(a4);
              if (!(i4?.[a4] && !s4)) {
                if (false === o4 || void 0 === o4 || rd(o4)) {
                  n8[a4] = false;
                  continue;
                }
                if (true === o4) {
                  s4?.kind === "object" ? n8[a4] = e11({}, t13) : n8[a4] = true;
                  continue;
                }
                n8[a4] = e11(o4, t13);
              }
            }
            return n8;
          }(t11, i3)) : (s3 = {}, i3.modelOrType && !i3.isRawAction() && (s3.$composites = true, s3.$scalars = true), r11 && function(t12, r12, n8) {
            for (let [i4, a4] of Object.entries(r12)) {
              if (rd(a4)) continue;
              let r13 = n8.nestSelection(i4);
              if (rg(a4, r13), false === a4 || void 0 === a4) {
                t12[i4] = false;
                continue;
              }
              let o4 = n8.findField(i4);
              if (o4 && "object" !== o4.kind && n8.throwValidationError({ kind: "IncludeOnScalar", selectionPath: n8.getSelectionPath().concat(i4), outputType: n8.getOutputTypeDescription() }), o4) {
                t12[i4] = e11(true === a4 ? {} : a4, r13);
                continue;
              }
              if (true === a4) {
                t12[i4] = true;
                continue;
              }
              t12[i4] = e11(a4, r13);
            }
          }(s3, r11, i3), i3.isPreviewFeatureOn("omitApi") && function(e12, t12, r12) {
            let n8 = r12.getComputedFields();
            for (let [i4, a4] of Object.entries(function(e13, t13) {
              if (!t13) return e13;
              let r13 = { ...e13 };
              for (let n9 of Object.values(t13)) if (!e13[n9.name]) for (let e14 of n9.needs) delete r13[e14];
              return r13;
            }({ ...r12.getGlobalOmit(), ...t12 }, n8))) {
              if (rd(a4)) continue;
              rg(a4, r12.nestSelection(i4));
              let t13 = r12.findField(i4);
              n8?.[i4] && !t13 || (e12[i4] = !a4);
            }
          }(s3, a3, i3), s3)) };
        }(r10, d2) };
      }
      function rg(e10, t10) {
        void 0 === e10 && t10.isPreviewFeatureOn("strictUndefinedChecks") && t10.throwValidationError({ kind: "InvalidSelectionValue", selectionPath: t10.getSelectionPath(), underlyingError: rh });
      }
      var rm = class e10 {
        constructor(e11) {
          this.params = e11, this.params.modelName && (this.modelOrType = this.params.runtimeDataModel.models[this.params.modelName] ?? this.params.runtimeDataModel.types[this.params.modelName]);
        }
        throwValidationError(e11) {
          rt({ errors: [e11], originalMethod: this.params.originalMethod, args: this.params.rootArgs ?? {}, callsite: this.params.callsite, errorFormat: this.params.errorFormat, clientVersion: this.params.clientVersion, globalOmit: this.params.globalOmit });
        }
        getSelectionPath() {
          return this.params.selectionPath;
        }
        getArgumentPath() {
          return this.params.argumentPath;
        }
        getArgumentName() {
          return this.params.argumentPath[this.params.argumentPath.length - 1];
        }
        getOutputTypeDescription() {
          if (!(!this.params.modelName || !this.modelOrType)) return { name: this.params.modelName, fields: this.modelOrType.fields.map((e11) => ({ name: e11.name, typeName: "boolean", isRelation: "object" === e11.kind })) };
        }
        isRawAction() {
          return ["executeRaw", "queryRaw", "runCommandRaw", "findRaw", "aggregateRaw"].includes(this.params.action);
        }
        isPreviewFeatureOn(e11) {
          return this.params.previewFeatures.includes(e11);
        }
        getComputedFields() {
          if (this.params.modelName) return this.params.extensions.getAllComputedFields(this.params.modelName);
        }
        findField(e11) {
          return this.modelOrType?.fields.find((t10) => t10.name === e11);
        }
        nestSelection(t10) {
          let r10 = this.findField(t10), n4 = r10?.kind === "object" ? r10.type : void 0;
          return new e10({ ...this.params, modelName: n4, selectionPath: this.params.selectionPath.concat(t10) });
        }
        getGlobalOmit() {
          return this.params.modelName && this.shouldApplyGlobalOmit() ? this.params.globalOmit?.[t_(this.params.modelName)] ?? {} : {};
        }
        shouldApplyGlobalOmit() {
          switch (this.params.action) {
            case "findFirst":
            case "findFirstOrThrow":
            case "findUniqueOrThrow":
            case "findMany":
            case "upsert":
            case "findUnique":
            case "createManyAndReturn":
            case "create":
            case "update":
            case "delete":
              return true;
            case "executeRaw":
            case "aggregateRaw":
            case "runCommandRaw":
            case "findRaw":
            case "createMany":
            case "deleteMany":
            case "groupBy":
            case "updateMany":
            case "count":
            case "aggregate":
            case "queryRaw":
              return false;
            default:
              ts(this.params.action, "Unknown action");
          }
        }
        nestArgument(t10) {
          return new e10({ ...this.params, argumentPath: this.params.argumentPath.concat(t10) });
        }
      };
      R(), I(), N(), $(), U(), em();
      var ry = class {
        constructor(e10) {
          this._engine = e10;
        }
        prometheus(e10) {
          return this._engine.metrics({ format: "prometheus", ...e10 });
        }
        json(e10) {
          return this._engine.metrics({ format: "json", ...e10 });
        }
      };
      function rw(e10) {
        return { models: rb(e10.models), enums: rb(e10.enums), types: rb(e10.types) };
      }
      function rb(e10) {
        let t10 = {};
        for (let { name: r10, ...n4 } of e10) t10[r10] = n4;
        return t10;
      }
      function r_(e10, t10) {
        let r10 = rn(() => function(e11) {
          throw Error("Prisma.dmmf is not available when running in edge runtimes.");
        }(0));
        Object.defineProperty(e10, "dmmf", { get: () => r10.get() });
      }
      R(), I(), N(), $(), U(), em(), R(), I(), N(), $(), U(), em();
      var rv = /* @__PURE__ */ new WeakMap(), rS = "$$PrismaTypedSql", rE = class {
        constructor(e10, t10) {
          rv.set(this, { sql: e10, values: t10 }), Object.defineProperty(this, rS, { value: rS });
        }
        get sql() {
          return rv.get(this).sql;
        }
        get values() {
          return rv.get(this).values;
        }
      };
      function rA(e10) {
        return (...t10) => new rE(e10, t10);
      }
      function rk(e10) {
        return { ok: false, error: e10, map: () => rk(e10), flatMap: () => rk(e10) };
      }
      R(), I(), N(), $(), U(), em(), R(), I(), N(), $(), U(), em(), R(), I(), N(), $(), U(), em(), R(), I(), N(), $(), U(), em();
      var rx = class {
        constructor() {
          this.registeredErrors = [];
        }
        consumeError(e10) {
          return this.registeredErrors[e10];
        }
        registerNewError(e10) {
          let t10 = 0;
          for (; void 0 !== this.registeredErrors[t10]; ) t10++;
          return this.registeredErrors[t10] = { error: e10 }, t10;
        }
      }, rP = (e10) => {
        var t10;
        let r10 = new rx(), n4 = rO(r10, e10.transactionContext.bind(e10)), i2 = { adapterName: e10.adapterName, errorRegistry: r10, queryRaw: rO(r10, e10.queryRaw.bind(e10)), executeRaw: rO(r10, e10.executeRaw.bind(e10)), provider: e10.provider, transactionContext: async (...e11) => (await n4(...e11)).map((e12) => rT(r10, e12)) };
        return e10.getConnectionInfo && (i2.getConnectionInfo = (t10 = e10.getConnectionInfo.bind(e10), (...e11) => {
          try {
            return t10(...e11);
          } catch (e12) {
            return rk({ kind: "GenericJs", id: r10.registerNewError(e12) });
          }
        })), i2;
      }, rT = (e10, t10) => {
        let r10 = rO(e10, t10.startTransaction.bind(t10));
        return { adapterName: t10.adapterName, provider: t10.provider, queryRaw: rO(e10, t10.queryRaw.bind(t10)), executeRaw: rO(e10, t10.executeRaw.bind(t10)), startTransaction: async (...t11) => (await r10(...t11)).map((t12) => rC(e10, t12)) };
      }, rC = (e10, t10) => ({ adapterName: t10.adapterName, provider: t10.provider, options: t10.options, queryRaw: rO(e10, t10.queryRaw.bind(t10)), executeRaw: rO(e10, t10.executeRaw.bind(t10)), commit: rO(e10, t10.commit.bind(t10)), rollback: rO(e10, t10.rollback.bind(t10)) });
      function rO(e10, t10) {
        return async (...r10) => {
          try {
            return await t10(...r10);
          } catch (t11) {
            return rk({ kind: "GenericJs", id: e10.registerNewError(t11) });
          }
        };
      }
      var rR = d(eO());
      d(eR()), ek(), eb(), eA(), R(), I(), N(), $(), U(), em();
      var rI = class e10 {
        constructor(t10, r10) {
          if (t10.length - 1 !== r10.length) throw 0 === t10.length ? TypeError("Expected at least 1 string") : TypeError(`Expected ${t10.length} strings to have ${t10.length - 1} values`);
          let n4 = r10.reduce((t11, r11) => t11 + (r11 instanceof e10 ? r11.values.length : 1), 0);
          this.values = Array(n4), this.strings = Array(n4 + 1), this.strings[0] = t10[0];
          let i2 = 0, a2 = 0;
          for (; i2 < r10.length; ) {
            let n7 = r10[i2++], o2 = t10[i2];
            if (n7 instanceof e10) {
              this.strings[a2] += n7.strings[0];
              let e11 = 0;
              for (; e11 < n7.values.length; ) this.values[a2++] = n7.values[e11++], this.strings[a2] = n7.strings[e11];
              this.strings[a2] += o2;
            } else this.values[a2++] = n7, this.strings[a2] = o2;
          }
        }
        get sql() {
          let e11 = this.strings.length, t10 = 1, r10 = this.strings[0];
          for (; t10 < e11; ) r10 += `?${this.strings[t10++]}`;
          return r10;
        }
        get statement() {
          let e11 = this.strings.length, t10 = 1, r10 = this.strings[0];
          for (; t10 < e11; ) r10 += `:${t10}${this.strings[t10++]}`;
          return r10;
        }
        get text() {
          let e11 = this.strings.length, t10 = 1, r10 = this.strings[0];
          for (; t10 < e11; ) r10 += `$${t10}${this.strings[t10++]}`;
          return r10;
        }
        inspect() {
          return { sql: this.sql, statement: this.statement, text: this.text, values: this.values };
        }
      };
      function rN(e10, t10 = ",", r10 = "", n4 = "") {
        if (0 === e10.length) throw TypeError("Expected `join([])` to be called with an array of multiple elements, but got an empty array");
        return new rI([r10, ...Array(e10.length - 1).fill(t10), n4], e10);
      }
      function r$(e10) {
        return new rI([e10], []);
      }
      var rU = r$("");
      function rD(e10, ...t10) {
        return new rI(e10, t10);
      }
      function rM(e10) {
        return { getKeys: () => Object.keys(e10), getPropertyValue: (t10) => e10[t10] };
      }
      function rj(e10, t10) {
        return { getKeys: () => [e10], getPropertyValue: () => t10() };
      }
      function rL(e10) {
        let t10 = new rr();
        return { getKeys: () => e10.getKeys(), getPropertyValue: (r10) => t10.getOrCreate(r10, () => e10.getPropertyValue(r10)), getPropertyDescriptor: (t11) => e10.getPropertyDescriptor?.(t11) };
      }
      R(), I(), N(), $(), U(), em(), R(), I(), N(), $(), U(), em(), R(), I(), N(), $(), U(), em(), R(), I(), N(), $(), U(), em(), R(), I(), N(), $(), U(), em(), R(), I(), N(), $(), U(), em();
      var rq = { enumerable: true, configurable: true, writable: true };
      function rH(e10) {
        let t10 = new Set(e10);
        return { getOwnPropertyDescriptor: () => rq, has: (e11, r10) => t10.has(r10), set: (e11, r10, n4) => t10.add(r10) && Reflect.set(e11, r10, n4), ownKeys: () => [...t10] };
      }
      var rV = Symbol.for("nodejs.util.inspect.custom");
      function rF(e10, t10) {
        let r10 = function(e11) {
          let t11 = /* @__PURE__ */ new Map();
          for (let r11 of e11) for (let e12 of r11.getKeys()) t11.set(e12, r11);
          return t11;
        }(t10), n4 = /* @__PURE__ */ new Set(), i2 = new Proxy(e10, { get(e11, t11) {
          if (n4.has(t11)) return e11[t11];
          let i3 = r10.get(t11);
          return i3 ? i3.getPropertyValue(t11) : e11[t11];
        }, has(e11, t11) {
          if (n4.has(t11)) return true;
          let i3 = r10.get(t11);
          return i3 ? i3.has?.(t11) ?? true : Reflect.has(e11, t11);
        }, ownKeys: (e11) => [.../* @__PURE__ */ new Set([...rW(Reflect.ownKeys(e11), r10), ...rW(Array.from(r10.keys()), r10), ...n4])], set: (e11, t11, i3) => r10.get(t11)?.getPropertyDescriptor?.(t11)?.writable !== false && (n4.add(t11), Reflect.set(e11, t11, i3)), getOwnPropertyDescriptor(e11, t11) {
          let n7 = Reflect.getOwnPropertyDescriptor(e11, t11);
          if (n7 && !n7.configurable) return n7;
          let i3 = r10.get(t11);
          return i3 ? i3.getPropertyDescriptor ? { ...rq, ...i3?.getPropertyDescriptor(t11) } : rq : n7;
        }, defineProperty: (e11, t11, r11) => (n4.add(t11), Reflect.defineProperty(e11, t11, r11)) });
        return i2[rV] = function() {
          let e11 = { ...this };
          return delete e11[rV], e11;
        }, i2;
      }
      function rW(e10, t10) {
        return e10.filter((e11) => t10.get(e11)?.has?.(e11) ?? true);
      }
      function rB(e10) {
        return { getKeys: () => e10, has: () => false, getPropertyValue() {
        } };
      }
      function rK(e10, t10) {
        return { batch: e10, transaction: t10?.kind === "batch" ? { isolationLevel: t10.options.isolationLevel } : void 0 };
      }
      function rJ({ error: e10, user_facing_error: t10 }, r10, n4) {
        let i2;
        return t10.error_code ? new th((i2 = t10.message, ("postgresql" === n4 || "postgres" === n4 || "mysql" === n4) && "P2037" === t10.error_code && (i2 += `
Prisma Accelerate has built-in connection pooling to prevent such errors: https://pris.ly/client/error-accelerate`), i2), { code: t10.error_code, clientVersion: r10, meta: t10.meta, batchRequestIdx: t10.batch_request_idx }) : new ty(e10, { clientVersion: r10, batchRequestIdx: t10.batch_request_idx });
      }
      R(), I(), N(), $(), U(), em(), R(), I(), N(), $(), U(), em(), R(), I(), N(), $(), U(), em(), R(), I(), N(), $(), U(), em(), R(), I(), N(), $(), U(), em(), R(), I(), N(), $(), U(), em(), R(), I(), N(), $(), U(), em(), R(), I(), N(), $(), U(), em(), R(), I(), N(), $(), U(), em();
      var rG = class {
        getLocation() {
          return null;
        }
      };
      function rz(e10) {
        return "function" == typeof $EnabledCallSite && "minimal" !== e10 ? new $EnabledCallSite() : new rG();
      }
      R(), I(), N(), $(), U(), em(), R(), I(), N(), $(), U(), em(), R(), I(), N(), $(), U(), em();
      var rQ = { _avg: true, _count: true, _sum: true, _min: true, _max: true };
      function rX(e10 = {}) {
        return Object.entries(function(e11 = {}) {
          return "boolean" == typeof e11._count ? { ...e11, _count: { _all: e11._count } } : e11;
        }(e10)).reduce((e11, [t10, r10]) => (void 0 !== rQ[t10] ? e11.select[t10] = { select: r10 } : e11[t10] = r10, e11), { select: {} });
      }
      function rY(e10 = {}) {
        return (t10) => ("boolean" == typeof e10._count && (t10._count = t10._count._all), t10);
      }
      function rZ(e10 = {}) {
        let { select: t10, ...r10 } = e10;
        return "object" == typeof t10 ? rX({ ...r10, _count: t10 }) : rX({ ...r10, _count: { _all: true } });
      }
      function r0(e10 = {}) {
        let t10 = rX(e10);
        if (Array.isArray(t10.by)) for (let e11 of t10.by) "string" == typeof e11 && (t10.select[e11] = true);
        else "string" == typeof t10.by && (t10.select[t10.by] = true);
        return t10;
      }
      R(), I(), N(), $(), U(), em(), R(), I(), N(), $(), U(), em(), R(), I(), N(), $(), U(), em(), R(), I(), N(), $(), U(), em(), R(), I(), N(), $(), U(), em();
      var r1 = (e10) => Array.isArray(e10) ? e10 : e10.split("."), r2 = (e10, t10) => r1(t10).reduce((e11, t11) => e11 && e11[t11], e10), r5 = (e10, t10, r10) => r1(t10).reduceRight((t11, r11, n4, i2) => Object.assign({}, r2(e10, i2.slice(0, n4)), { [r11]: t11 }), r10);
      R(), I(), N(), $(), U(), em();
      var r3 = ["findUnique", "findUniqueOrThrow", "findFirst", "findFirstOrThrow", "create", "update", "upsert", "delete"], r6 = ["aggregate", "count", "groupBy"];
      function r4(e10, t10) {
        let r10, n4, i2 = e10._extensions.getAllModelExtensions(t10) ?? {};
        return rF({}, [(r10 = ri(t10), n4 = Object.keys(nu.ModelAction).concat("count"), { getKeys: () => n4, getPropertyValue(n7) {
          var i3, a2;
          let o2 = (t11) => e10._request(t11);
          i3 = e10._clientVersion, a2 = o2, o2 = n7 === nu.ModelAction.findFirstOrThrow || n7 === nu.ModelAction.findUniqueOrThrow ? async (e11) => {
            if ("rejectOnNotFound" in e11.args) throw new tw(tx({ originalMethod: e11.clientMethod, callsite: e11.callsite, message: "'rejectOnNotFound' option is not supported" }), { clientVersion: i3 });
            return await a2(e11).catch((e12) => {
              throw e12 instanceof th && "P2025" === e12.code ? new tf(`No ${t10} found`, i3) : e12;
            });
          } : a2;
          let s2 = (i4) => (a3) => {
            let s3 = rz(e10._errorFormat);
            return e10._createPrismaPromise((e11) => {
              let l2 = { args: a3, dataPath: [], action: n7, model: t10, clientMethod: `${r10}.${n7}`, jsModelName: r10, transaction: e11, callsite: s3 };
              return o2({ ...l2, ...i4 });
            });
          };
          return r3.includes(n7) ? function e11(t11, r11, n8, i4, a3, o3) {
            let s3 = t11._runtimeDataModel.models[r11].fields.reduce((e12, t12) => ({ ...e12, [t12.name]: t12 }), {});
            return (l2) => {
              let c2 = rz(t11._errorFormat), u2 = void 0 === i4 || void 0 === a3 ? [] : [...a3, "select", i4], d2 = void 0 === o3 ? l2 ?? {} : r5(o3, u2, l2 || true), p2 = n8({ dataPath: u2, callsite: c2 })(d2), h2 = t11._runtimeDataModel.models[r11].fields.filter((e12) => "object" === e12.kind).map((e12) => e12.name);
              return new Proxy(p2, { get: (r12, i5) => h2.includes(i5) ? e11(t11, s3[i5].type, n8, i5, u2, d2) : r12[i5], ...rH([...h2, ...Object.getOwnPropertyNames(p2)]) });
            };
          }(e10, t10, s2) : r6.includes(n7) ? "aggregate" === n7 ? (e11) => s2({ action: "aggregate", unpacker: rY(e11), argsMapper: rX })(e11) : "count" === n7 ? (e11) => s2({ action: "count", unpacker: function(e12 = {}) {
            return "object" == typeof e12.select ? (t11) => rY(e12)(t11)._count : (t11) => rY(e12)(t11)._count._all;
          }(e11), argsMapper: rZ })(e11) : "groupBy" === n7 ? (e11) => s2({ action: "groupBy", unpacker: /* @__PURE__ */ function(e12 = {}) {
            return (t11) => ("boolean" == typeof e12?._count && t11.forEach((e13) => {
              e13._count = e13._count._all;
            }), t11);
          }(e11), argsMapper: r0 })(e11) : void 0 : s2({});
        } }), rL(rj("fields", () => {
          let r11;
          return new Proxy({}, { get(e11, n7) {
            if (n7 in e11 || "symbol" == typeof n7) return e11[n7];
            let i3 = r11[n7];
            if (i3) return new tQ(t10, n7, i3.type, i3.isList, "enum" === i3.kind);
          }, ...rH(Object.keys(r11 = tl(e10._runtimeDataModel.models[t10].fields.filter((e11) => !e11.relationName), (e11) => e11.name))) });
        })), rM(i2), rj("name", () => t10), rj("$name", () => t10), rj("$parent", () => e10._appliedParent)]);
      }
      R(), I(), N(), $(), U(), em();
      var r8 = Symbol();
      function r9(e10) {
        let t10, r10, n4;
        let i2 = [(r10 = (t10 = Object.keys(e10._runtimeDataModel.models)).map(ri), n4 = [...new Set(t10.concat(r10))], rL({ getKeys: () => n4, getPropertyValue(t11) {
          let r11 = t11.replace(/^./, (e11) => e11.toUpperCase());
          return void 0 !== e10._runtimeDataModel.models[r11] ? r4(e10, r11) : void 0 !== e10._runtimeDataModel.models[t11] ? r4(e10, t11) : void 0;
        }, getPropertyDescriptor(e11) {
          if (!r10.includes(e11)) return { enumerable: false };
        } })), rj(r8, () => e10), rj("$parent", () => e10._appliedParent)], a2 = e10._extensions.getAllClientExtensions();
        return a2 && i2.push(rM(a2)), rF(e10, i2);
      }
      function r7(e10) {
        if ("function" == typeof e10) return e10(this);
        if (e10.client?.__AccelerateEngine) {
          let t10 = e10.client.__AccelerateEngine;
          this._originalClient._engine = new t10(this._originalClient._accelerateEngineConfig);
        }
        return r9(Object.create(this._originalClient, { _extensions: { value: this._extensions.append(e10) }, _appliedParent: { value: this, configurable: true }, $use: { value: void 0 }, $on: { value: void 0 } }));
      }
      function ne({ visitor: e10, result: t10, args: r10, runtimeDataModel: n4, modelName: i2 }) {
        if (Array.isArray(t10)) {
          for (let a3 = 0; a3 < t10.length; a3++) t10[a3] = ne({ result: t10[a3], args: r10, modelName: i2, runtimeDataModel: n4, visitor: e10 });
          return t10;
        }
        let a2 = e10(t10, i2, r10) ?? t10;
        return r10.include && nt({ includeOrSelect: r10.include, result: a2, parentModelName: i2, runtimeDataModel: n4, visitor: e10 }), r10.select && nt({ includeOrSelect: r10.select, result: a2, parentModelName: i2, runtimeDataModel: n4, visitor: e10 }), a2;
      }
      function nt({ includeOrSelect: e10, result: t10, parentModelName: r10, runtimeDataModel: n4, visitor: i2 }) {
        for (let [a2, o2] of Object.entries(e10)) {
          if (!o2 || null == t10[a2] || rd(o2)) continue;
          let e11 = n4.models[r10].fields.find((e12) => e12.name === a2);
          if (!e11 || "object" !== e11.kind || !e11.relationName) continue;
          let s2 = "object" == typeof o2 ? o2 : {};
          t10[a2] = ne({ visitor: i2, result: t10[a2], args: s2, modelName: e11.type, runtimeDataModel: n4 });
        }
      }
      function nr(e10) {
        if ("object" != typeof e10 || null == e10 || e10 instanceof t0 || tX(e10)) return e10;
        if (tE(e10)) return new ef(e10.toFixed());
        if (tv(e10)) return /* @__PURE__ */ new Date(+e10);
        if (ArrayBuffer.isView(e10)) return e10.slice(0);
        if (Array.isArray(e10)) {
          let t10 = e10.length, r10;
          for (r10 = Array(t10); t10--; ) r10[t10] = nr(e10[t10]);
          return r10;
        }
        if ("object" == typeof e10) {
          let t10 = {};
          for (let r10 in e10) "__proto__" === r10 ? Object.defineProperty(t10, r10, { value: nr(e10[r10]), configurable: true, enumerable: true, writable: true }) : t10[r10] = nr(e10[r10]);
          return t10;
        }
        ts(e10, "Unknown value");
      }
      R(), I(), N(), $(), U(), em(), R(), I(), N(), $(), U(), em(), R(), I(), N(), $(), U(), em(), R(), I(), N(), $(), U(), em(), R(), I(), N(), $(), U(), em(), em();
      var nn = (e10) => e10;
      function ni(e10 = nn, t10 = nn) {
        return (r10) => e10(t10(r10));
      }
      R(), I(), N(), $(), U(), em();
      var na = e4("prisma:client"), no = { Vercel: "vercel", "Netlify CI": "netlify" };
      R(), I(), N(), $(), U(), em(), R(), I(), N(), $(), U(), em(), R(), I(), N(), $(), U(), em(), R(), I(), N(), $(), U(), em();
      var ns = { node: "Node.js", workerd: "Cloudflare Workers", deno: "Deno and Deno Deploy", netlify: "Netlify Edge Functions", "edge-light": "Edge Runtime (Vercel Edge Functions, Vercel Edge Middleware, Next.js (Pages Router) Edge API Routes, Next.js (App Router) Edge Route Handlers or Next.js Middleware)" };
      function nl() {
        let e10 = "object" == typeof Netlify ? "netlify" : "edge-light";
        return { id: e10, prettyName: ns[e10] || e10, isEdge: ["workerd", "deno", "netlify", "edge-light"].includes(e10) };
      }
      function nc({ inlineDatasources: e10, overrideDatasources: t10, env: r10, clientVersion: n4 }) {
        let i2, a2 = Object.keys(e10)[0], o2 = e10[a2]?.url, s2 = t10[a2]?.url;
        if (void 0 === a2 ? i2 = void 0 : s2 ? i2 = s2 : o2?.value ? i2 = o2.value : o2?.fromEnvVar && (i2 = r10[o2.fromEnvVar]), o2?.fromEnvVar !== void 0 && void 0 === i2) throw "workerd" === nl().id ? new tg(`error: Environment variable not found: ${o2.fromEnvVar}.

In Cloudflare module Workers, environment variables are available only in the Worker's \`env\` parameter of \`fetch\`.
To solve this, provide the connection string directly: https://pris.ly/d/cloudflare-datasource-url`, n4) : new tg(`error: Environment variable not found: ${o2.fromEnvVar}.`, n4);
        if (void 0 === i2) throw new tg("error: Missing URL environment variable, value, or override.", n4);
        return i2;
      }
      R(), I(), N(), $(), U(), em(), R(), I(), N(), $(), U(), em(), R(), I(), N(), $(), U(), em(), R(), I(), N(), $(), U(), em(), R(), I(), N(), $(), U(), em();
      var nu, nd, np = { async loadLibrary(e10) {
        let { clientVersion: t10, adapter: r10, engineWasm: n4 } = e10;
        if (void 0 === r10) throw new tg(`The \`adapter\` option for \`PrismaClient\` is required in this context (${nl().prettyName})`, t10);
        if (void 0 === n4) throw new tg("WASM engine was unexpectedly `undefined`", t10);
        return void 0 === nd && (nd = (async () => {
          let e11 = n4.getRuntime(), r11 = await n4.getQueryEngineWasmModule();
          if (null == r11) throw new tg("The loaded wasm module was unexpectedly `undefined` or `null` once loaded", t10);
          let i2 = new WebAssembly.Instance(r11, { "./query_engine_bg.js": e11 });
          return e11.__wbg_set_wasm(i2.exports), e11.QueryEngine;
        })()), { debugPanic: () => Promise.reject("{}"), dmmf: () => Promise.resolve("{}"), version: () => ({ commit: "unknown", version: "unknown" }), QueryEngine: await nd };
      } }, nh = e4("prisma:client:libraryEngine"), nf = class {
        constructor(e10, t10) {
          this.name = "LibraryEngine", this.libraryLoader = t10 ?? np, this.config = e10, this.libraryStarted = false, this.logQueries = e10.logQueries ?? false, this.logLevel = e10.logLevel ?? "error", this.logEmitter = e10.logEmitter, this.datamodel = e10.inlineSchema, e10.enableDebugLogs && (this.logLevel = "debug");
          let r10 = Object.keys(e10.overrideDatasources)[0], n4 = e10.overrideDatasources[r10]?.url;
          void 0 !== r10 && void 0 !== n4 && (this.datasourceOverrides = { [r10]: n4 }), this.libraryInstantiationPromise = this.instantiateLibrary();
        }
        async applyPendingMigrations() {
          throw Error("Cannot call this method from this type of engine instance");
        }
        async transaction(e10, t10, r10) {
          await this.start();
          let n4 = JSON.stringify(t10), i2;
          if ("start" === e10) {
            let e11 = JSON.stringify({ max_wait: r10.maxWait, timeout: r10.timeout, isolation_level: r10.isolationLevel });
            i2 = await this.engine?.startTransaction(e11, n4);
          } else "commit" === e10 ? i2 = await this.engine?.commitTransaction(r10.id, n4) : "rollback" === e10 && (i2 = await this.engine?.rollbackTransaction(r10.id, n4));
          let a2 = this.parseEngineResponse(i2);
          if ("object" == typeof a2 && null !== a2 && void 0 !== a2.error_code) {
            let e11 = this.getExternalAdapterError(a2);
            throw e11 ? e11.error : new th(a2.message, { code: a2.error_code, clientVersion: this.config.clientVersion, meta: a2.meta });
          }
          return a2;
        }
        async instantiateLibrary() {
          if (nh("internalSetup"), this.libraryInstantiationPromise) return this.libraryInstantiationPromise;
          this.binaryTarget = await this.getCurrentBinaryTarget(), await this.loadEngine(), this.version();
        }
        async getCurrentBinaryTarget() {
        }
        parseEngineResponse(e10) {
          if (!e10) throw new ty("Response from the Engine was empty", { clientVersion: this.config.clientVersion });
          try {
            return JSON.parse(e10);
          } catch {
            throw new ty("Unable to JSON.parse response from engine", { clientVersion: this.config.clientVersion });
          }
        }
        async loadEngine() {
          if (!this.engine) {
            this.QueryEngineConstructor || (this.library = await this.libraryLoader.loadLibrary(this.config), this.QueryEngineConstructor = this.library.QueryEngine);
            try {
              let e10 = new O(this), { adapter: t10 } = this.config;
              t10 && nh("Using driver adapter: %O", t10), this.engine = new this.QueryEngineConstructor({ datamodel: this.datamodel, env: T.env, logQueries: this.config.logQueries ?? false, ignoreEnvVarErrors: true, datasourceOverrides: this.datasourceOverrides ?? {}, logLevel: this.logLevel, configDir: this.config.cwd, engineProtocol: "json" }, (t11) => {
                e10.deref()?.logger(t11);
              }, t10);
            } catch (t10) {
              let e10 = this.parseInitError(t10.message);
              throw "string" == typeof e10 ? t10 : new tg(e10.message, this.config.clientVersion, e10.error_code);
            }
          }
        }
        logger(e10) {
          let t10 = this.parseEngineResponse(e10);
          if (t10) {
            if ("span" in t10) {
              this.config.tracingHelper.createEngineSpan(t10);
              return;
            }
            t10.level = t10?.level.toLowerCase() ?? "unknown", "query" === t10.item_type && "query" in t10 ? this.logEmitter.emit("query", { timestamp: /* @__PURE__ */ new Date(), query: t10.query, params: t10.params, duration: Number(t10.duration_ms), target: t10.module_path }) : ("level" in t10 && "error" === t10.level && t10.message, this.logEmitter.emit(t10.level, { timestamp: /* @__PURE__ */ new Date(), message: t10.message, target: t10.module_path }));
          }
        }
        parseInitError(e10) {
          try {
            return JSON.parse(e10);
          } catch {
          }
          return e10;
        }
        parseRequestError(e10) {
          try {
            return JSON.parse(e10);
          } catch {
          }
          return e10;
        }
        onBeforeExit() {
          throw Error('"beforeExit" hook is not applicable to the library engine since Prisma 5.0.0, it is only relevant and implemented for the binary engine. Please add your event listener to the `process` object directly instead.');
        }
        async start() {
          if (await this.libraryInstantiationPromise, await this.libraryStoppingPromise, this.libraryStartingPromise) return nh(`library already starting, this.libraryStarted: ${this.libraryStarted}`), this.libraryStartingPromise;
          if (this.libraryStarted) return;
          let e10 = async () => {
            nh("library starting");
            try {
              let e11 = { traceparent: this.config.tracingHelper.getTraceParent() };
              await this.engine?.connect(JSON.stringify(e11)), this.libraryStarted = true, nh("library started");
            } catch (t10) {
              let e11 = this.parseInitError(t10.message);
              throw "string" == typeof e11 ? t10 : new tg(e11.message, this.config.clientVersion, e11.error_code);
            } finally {
              this.libraryStartingPromise = void 0;
            }
          };
          return this.libraryStartingPromise = this.config.tracingHelper.runInChildSpan("connect", e10), this.libraryStartingPromise;
        }
        async stop() {
          if (await this.libraryStartingPromise, await this.executingQueryPromise, this.libraryStoppingPromise) return nh("library is already stopping"), this.libraryStoppingPromise;
          if (!this.libraryStarted) return;
          let e10 = async () => {
            await new Promise((e12) => setTimeout(e12, 5)), nh("library stopping");
            let e11 = { traceparent: this.config.tracingHelper.getTraceParent() };
            await this.engine?.disconnect(JSON.stringify(e11)), this.libraryStarted = false, this.libraryStoppingPromise = void 0, nh("library stopped");
          };
          return this.libraryStoppingPromise = this.config.tracingHelper.runInChildSpan("disconnect", e10), this.libraryStoppingPromise;
        }
        version() {
          return this.versionInfo = this.library?.version(), this.versionInfo?.version ?? "unknown";
        }
        debugPanic(e10) {
          return this.library?.debugPanic(e10);
        }
        async request(e10, { traceparent: t10, interactiveTransaction: r10 }) {
          nh(`sending request, this.libraryStarted: ${this.libraryStarted}`);
          let n4 = JSON.stringify({ traceparent: t10 }), i2 = JSON.stringify(e10);
          try {
            await this.start(), this.executingQueryPromise = this.engine?.query(i2, n4, r10?.id), this.lastQuery = i2;
            let e11 = this.parseEngineResponse(await this.executingQueryPromise);
            if (e11.errors) throw 1 === e11.errors.length ? this.buildQueryError(e11.errors[0]) : new ty(JSON.stringify(e11.errors), { clientVersion: this.config.clientVersion });
            if (this.loggerRustPanic) throw this.loggerRustPanic;
            return { data: e11, elapsed: 0 };
          } catch (t11) {
            if (t11 instanceof tg) throw t11;
            "GenericFailure" === t11.code && t11.message?.startsWith("PANIC:");
            let e11 = this.parseRequestError(t11.message);
            throw "string" == typeof e11 ? t11 : new ty(`${e11.message}
${e11.backtrace}`, { clientVersion: this.config.clientVersion });
          }
        }
        async requestBatch(e10, { transaction: t10, traceparent: r10 }) {
          nh("requestBatch");
          let n4 = rK(e10, t10);
          await this.start(), this.lastQuery = JSON.stringify(n4), this.executingQueryPromise = this.engine.query(this.lastQuery, JSON.stringify({ traceparent: r10 }), function(e11) {
            if (e11?.kind === "itx") return e11.options.id;
          }(t10));
          let i2 = await this.executingQueryPromise, a2 = this.parseEngineResponse(i2);
          if (a2.errors) throw 1 === a2.errors.length ? this.buildQueryError(a2.errors[0]) : new ty(JSON.stringify(a2.errors), { clientVersion: this.config.clientVersion });
          let { batchResult: o2, errors: s2 } = a2;
          if (Array.isArray(o2)) return o2.map((e11) => e11.errors && e11.errors.length > 0 ? this.loggerRustPanic ?? this.buildQueryError(e11.errors[0]) : { data: e11, elapsed: 0 });
          throw s2 && 1 === s2.length ? Error(s2[0].error) : Error(JSON.stringify(a2));
        }
        buildQueryError(e10) {
          e10.user_facing_error.is_panic;
          let t10 = this.getExternalAdapterError(e10.user_facing_error);
          return t10 ? t10.error : rJ(e10, this.config.clientVersion, this.config.activeProvider);
        }
        getExternalAdapterError(e10) {
          if ("P2036" === e10.error_code && this.config.adapter) {
            let t10 = e10.meta?.id;
            to("number" == typeof t10, "Malformed external JS error received from the engine");
            let r10 = this.config.adapter.errorRegistry.consumeError(t10);
            return to(r10, "External error with reported id was not registered"), r10;
          }
        }
        async metrics(e10) {
          await this.start();
          let t10 = await this.engine.metrics(JSON.stringify(e10));
          return "prometheus" === e10.format ? t10 : this.parseEngineResponse(t10);
        }
      };
      R(), I(), N(), $(), U(), em();
      var ng = "Accelerate has not been setup correctly. Make sure your client is using `.$extends(withAccelerate())`. See https://pris.ly/d/accelerate-getting-started", nm = class {
        constructor(e10) {
          this.config = e10, this.name = "AccelerateEngine", this.resolveDatasourceUrl = this.config.accelerateUtils?.resolveDatasourceUrl, this.getBatchRequestPayload = this.config.accelerateUtils?.getBatchRequestPayload, this.prismaGraphQLToJSError = this.config.accelerateUtils?.prismaGraphQLToJSError, this.PrismaClientUnknownRequestError = this.config.accelerateUtils?.PrismaClientUnknownRequestError, this.PrismaClientInitializationError = this.config.accelerateUtils?.PrismaClientInitializationError, this.PrismaClientKnownRequestError = this.config.accelerateUtils?.PrismaClientKnownRequestError, this.debug = this.config.accelerateUtils?.debug, this.engineVersion = this.config.accelerateUtils?.engineVersion, this.clientVersion = this.config.accelerateUtils?.clientVersion;
        }
        onBeforeExit(e10) {
        }
        async start() {
        }
        async stop() {
        }
        version(e10) {
          return "unknown";
        }
        transaction(e10, t10, r10) {
          throw new tg(ng, this.config.clientVersion);
        }
        metrics(e10) {
          throw new tg(ng, this.config.clientVersion);
        }
        request(e10, t10) {
          throw new tg(ng, this.config.clientVersion);
        }
        requestBatch(e10, t10) {
          throw new tg(ng, this.config.clientVersion);
        }
        applyPendingMigrations() {
          throw new tg(ng, this.config.clientVersion);
        }
      };
      function ny({ generator: e10 }) {
        return e10?.previewFeatures ?? [];
      }
      R(), I(), N(), $(), U(), em(), R(), I(), N(), $(), U(), em();
      var nw = (e10) => ({ command: e10 });
      R(), I(), N(), $(), U(), em(), R(), I(), N(), $(), U(), em();
      var nb = (e10) => e10.strings.reduce((e11, t10, r10) => `${e11}@P${r10}${t10}`);
      function n_(e10) {
        try {
          return nv(e10, "fast");
        } catch {
          return nv(e10, "slow");
        }
      }
      function nv(e10, t10) {
        return JSON.stringify(e10.map((e11) => function e12(t11, r10) {
          return Array.isArray(t11) ? t11.map((t12) => e12(t12, r10)) : "bigint" == typeof t11 ? { prisma__type: "bigint", prisma__value: t11.toString() } : tv(t11) ? { prisma__type: "date", prisma__value: t11.toJSON() } : ef.isDecimal(t11) ? { prisma__type: "decimal", prisma__value: t11.toJSON() } : x.isBuffer(t11) ? { prisma__type: "bytes", prisma__value: t11.toString("base64") } : t11 instanceof ArrayBuffer || t11 instanceof SharedArrayBuffer || "object" == typeof t11 && null !== t11 && ("ArrayBuffer" === t11[Symbol.toStringTag] || "SharedArrayBuffer" === t11[Symbol.toStringTag]) || ArrayBuffer.isView(t11) ? { prisma__type: "bytes", prisma__value: x.from(t11).toString("base64") } : "object" == typeof t11 && "slow" === r10 ? nS(t11) : t11;
        }(e11, t10)));
      }
      function nS(e10) {
        if ("object" != typeof e10 || null === e10) return e10;
        if ("function" == typeof e10.toJSON) return e10.toJSON();
        if (Array.isArray(e10)) return e10.map(nE);
        let t10 = {};
        for (let r10 of Object.keys(e10)) t10[r10] = nE(e10[r10]);
        return t10;
      }
      function nE(e10) {
        return "bigint" == typeof e10 ? e10.toString() : nS(e10);
      }
      R(), I(), N(), $(), U(), em(), em(), R(), I(), N(), $(), U(), em();
      var nA = ["$connect", "$disconnect", "$on", "$transaction", "$use", "$extends"], nk = /^(\s*alter\s)/i, nx = e4("prisma:client");
      function nP(e10, t10, r10, n4) {
        if (!("postgresql" !== e10 && "cockroachdb" !== e10) && r10.length > 0 && nk.exec(t10)) throw Error(`Running ALTER using ${n4} is not supported
Using the example below you can still execute your query with Prisma, but please note that it is vulnerable to SQL injection attacks and requires you to take care of input sanitization.

Example:
  await prisma.$executeRawUnsafe(\`ALTER USER prisma WITH PASSWORD '\${password}'\`)

More Information: https://pris.ly/d/execute-raw
`);
      }
      var nT = ({ clientMethod: e10, activeProvider: t10 }) => (r10) => {
        let n4 = "", i2;
        if (function(e11) {
          return null != e11 && e11[rS] === rS;
        }(r10)) n4 = r10.sql, i2 = { values: n_(r10.values), __prismaRawParameters__: true };
        else if (Array.isArray(r10)) {
          let [e11, ...t11] = r10;
          n4 = e11, i2 = { values: n_(t11 || []), __prismaRawParameters__: true };
        } else switch (t10) {
          case "sqlite":
          case "mysql":
            n4 = r10.sql, i2 = { values: n_(r10.values), __prismaRawParameters__: true };
            break;
          case "cockroachdb":
          case "postgresql":
          case "postgres":
            n4 = r10.text, i2 = { values: n_(r10.values), __prismaRawParameters__: true };
            break;
          case "sqlserver":
            n4 = nb(r10), i2 = { values: n_(r10.values), __prismaRawParameters__: true };
            break;
          default:
            throw Error(`The ${t10} provider does not support ${e10}`);
        }
        return i2?.values ? nx(`prisma.${e10}(${n4}, ${i2.values})`) : nx(`prisma.${e10}(${n4})`), { query: n4, parameters: i2 };
      }, nC = { requestArgsToMiddlewareArgs: (e10) => [e10.strings, ...e10.values], middlewareArgsToRequestArgs(e10) {
        let [t10, ...r10] = e10;
        return new rI(t10, r10);
      } }, nO = { requestArgsToMiddlewareArgs: (e10) => [e10], middlewareArgsToRequestArgs: (e10) => e10[0] };
      function nR(e10) {
        return function(t10) {
          let r10, n4 = (n7 = e10) => {
            try {
              return void 0 === n7 || n7?.kind === "itx" ? r10 ??= nI(t10(n7)) : nI(t10(n7));
            } catch (e11) {
              return Promise.reject(e11);
            }
          };
          return { then: (e11, t11) => n4().then(e11, t11), catch: (e11) => n4().catch(e11), finally: (e11) => n4().finally(e11), requestTransaction(e11) {
            let t11 = n4(e11);
            return t11.requestTransaction ? t11.requestTransaction(e11) : t11;
          }, [Symbol.toStringTag]: "PrismaPromise" };
        };
      }
      function nI(e10) {
        return "function" == typeof e10.then ? e10 : Promise.resolve(e10);
      }
      R(), I(), N(), $(), U(), em(), R(), I(), N(), $(), U(), em();
      var nN = { isEnabled: () => false, getTraceParent: () => "00-10-10-00", async createEngineSpan() {
      }, getActiveContext() {
      }, runInChildSpan: (e10, t10) => t10() }, n$ = class {
        isEnabled() {
          return this.getGlobalTracingHelper().isEnabled();
        }
        getTraceParent(e10) {
          return this.getGlobalTracingHelper().getTraceParent(e10);
        }
        createEngineSpan(e10) {
          return this.getGlobalTracingHelper().createEngineSpan(e10);
        }
        getActiveContext() {
          return this.getGlobalTracingHelper().getActiveContext();
        }
        runInChildSpan(e10, t10) {
          return this.getGlobalTracingHelper().runInChildSpan(e10, t10);
        }
        getGlobalTracingHelper() {
          return globalThis.PRISMA_INSTRUMENTATION?.helper ?? nN;
        }
      };
      R(), I(), N(), $(), U(), em(), R(), I(), N(), $(), U(), em(), R(), I(), N(), $(), U(), em();
      var nU = class {
        constructor() {
          this._middlewares = [];
        }
        use(e10) {
          this._middlewares.push(e10);
        }
        get(e10) {
          return this._middlewares[e10];
        }
        has(e10) {
          return !!this._middlewares[e10];
        }
        length() {
          return this._middlewares.length;
        }
      };
      R(), I(), N(), $(), U(), em();
      var nD = d(eT());
      function nM(e10) {
        return "number" == typeof e10.batchRequestIdx;
      }
      function nj(e10) {
        return `(${Object.keys(e10).sort().map((t10) => {
          let r10 = e10[t10];
          return "object" == typeof r10 && null !== r10 ? `(${t10} ${nj(r10)})` : t10;
        }).join(" ")})`;
      }
      R(), I(), N(), $(), U(), em(), R(), I(), N(), $(), U(), em(), R(), I(), N(), $(), U(), em();
      var nL = { aggregate: false, aggregateRaw: false, createMany: true, createManyAndReturn: true, createOne: true, deleteMany: true, deleteOne: true, executeRaw: true, findFirst: false, findFirstOrThrow: false, findMany: false, findRaw: false, findUnique: false, findUniqueOrThrow: false, groupBy: false, queryRaw: false, runCommandRaw: true, updateMany: true, updateOne: true, upsertOne: true };
      R(), I(), N(), $(), U(), em();
      var nq = class {
        constructor(e10) {
          this.options = e10, this.tickActive = false, this.batches = {};
        }
        request(e10) {
          let t10 = this.options.batchBy(e10);
          return t10 ? (this.batches[t10] || (this.batches[t10] = [], this.tickActive || (this.tickActive = true, T.nextTick(() => {
            this.dispatchBatches(), this.tickActive = false;
          }))), new Promise((r10, n4) => {
            this.batches[t10].push({ request: e10, resolve: r10, reject: n4 });
          })) : this.options.singleLoader(e10);
        }
        dispatchBatches() {
          for (let e10 in this.batches) {
            let t10 = this.batches[e10];
            delete this.batches[e10], 1 === t10.length ? this.options.singleLoader(t10[0].request).then((e11) => {
              e11 instanceof Error ? t10[0].reject(e11) : t10[0].resolve(e11);
            }).catch((e11) => {
              t10[0].reject(e11);
            }) : (t10.sort((e11, t11) => this.options.batchOrder(e11.request, t11.request)), this.options.batchLoader(t10.map((e11) => e11.request)).then((e11) => {
              if (e11 instanceof Error) for (let r10 = 0; r10 < t10.length; r10++) t10[r10].reject(e11);
              else for (let r10 = 0; r10 < t10.length; r10++) {
                let n4 = e11[r10];
                n4 instanceof Error ? t10[r10].reject(n4) : t10[r10].resolve(n4);
              }
            }).catch((e11) => {
              for (let r10 = 0; r10 < t10.length; r10++) t10[r10].reject(e11);
            }));
          }
        }
        get [Symbol.toStringTag]() {
          return "DataLoader";
        }
      };
      R(), I(), N(), $(), U(), em(), em();
      var nH = e4("prisma:client:request_handler"), nV = class {
        constructor(e10, t10) {
          this.logEmitter = t10, this.client = e10, this.dataloader = new nq({ batchLoader: /* @__PURE__ */ function(e11) {
            return (t11) => {
              let r10 = { requests: t11 }, n4 = t11[0].extensions.getAllBatchQueryCallbacks();
              return n4.length ? function e12(t12, r11, n7, i2) {
                if (n7 === r11.length) return i2(t12);
                let a2 = t12.customDataProxyFetch, o2 = t12.requests[0].transaction;
                return r11[n7]({ args: { queries: t12.requests.map((e13) => ({ model: e13.modelName, operation: e13.action, args: e13.args })), transaction: o2 ? { isolationLevel: "batch" === o2.kind ? o2.isolationLevel : void 0 } : void 0 }, __internalParams: t12, query(o3, s2 = t12) {
                  let l2 = s2.customDataProxyFetch;
                  return s2.customDataProxyFetch = ni(a2, l2), e12(s2, r11, n7 + 1, i2);
                } });
              }(r10, n4, 0, e11) : e11(r10);
            };
          }(async ({ requests: e11, customDataProxyFetch: t11 }) => {
            let { transaction: r10, otelParentCtx: n4 } = e11[0], i2 = e11.map((e12) => e12.protocolQuery), a2 = this.client._tracingHelper.getTraceParent(n4), o2 = e11.some((e12) => nL[e12.protocolQuery.action]);
            return (await this.client._engine.requestBatch(i2, { traceparent: a2, transaction: function(e12) {
              if (e12) {
                if ("batch" === e12.kind) return { kind: "batch", options: { isolationLevel: e12.isolationLevel } };
                if ("itx" === e12.kind) return { kind: "itx", options: nF(e12) };
                ts(e12, "Unknown transaction kind");
              }
            }(r10), containsWrite: o2, customDataProxyFetch: t11 })).map((t12, r11) => {
              if (t12 instanceof Error) return t12;
              try {
                return this.mapQueryEngineResult(e11[r11], t12);
              } catch (e12) {
                return e12;
              }
            });
          }), singleLoader: async (e11) => {
            let t11 = e11.transaction?.kind === "itx" ? nF(e11.transaction) : void 0, r10 = await this.client._engine.request(e11.protocolQuery, { traceparent: this.client._tracingHelper.getTraceParent(), interactiveTransaction: t11, isWrite: nL[e11.protocolQuery.action], customDataProxyFetch: e11.customDataProxyFetch });
            return this.mapQueryEngineResult(e11, r10);
          }, batchBy: (e11) => e11.transaction?.id ? `transaction-${e11.transaction.id}` : function(e12) {
            if ("findUnique" !== e12.action && "findUniqueOrThrow" !== e12.action) return;
            let t11 = [];
            return e12.modelName && t11.push(e12.modelName), e12.query.arguments && t11.push(nj(e12.query.arguments)), t11.push(nj(e12.query.selection)), t11.join("");
          }(e11.protocolQuery), batchOrder: (e11, t11) => e11.transaction?.kind === "batch" && t11.transaction?.kind === "batch" ? e11.transaction.index - t11.transaction.index : 0 });
        }
        async request(e10) {
          try {
            return await this.dataloader.request(e10);
          } catch (o2) {
            let { clientMethod: t10, callsite: r10, transaction: n4, args: i2, modelName: a2 } = e10;
            this.handleAndLogRequestError({ error: o2, clientMethod: t10, callsite: r10, transaction: n4, args: i2, modelName: a2, globalOmit: e10.globalOmit });
          }
        }
        mapQueryEngineResult({ dataPath: e10, unpacker: t10 }, r10) {
          let n4 = r10?.data, i2 = r10?.elapsed, a2 = this.unpack(n4, e10, t10);
          return T.env.PRISMA_CLIENT_GET_TIME ? { data: a2, elapsed: i2 } : a2;
        }
        handleAndLogRequestError(e10) {
          try {
            this.handleRequestError(e10);
          } catch (t10) {
            throw this.logEmitter && this.logEmitter.emit("error", { message: t10.message, target: e10.clientMethod, timestamp: /* @__PURE__ */ new Date() }), t10;
          }
        }
        handleRequestError({ error: e10, clientMethod: t10, callsite: r10, transaction: n4, args: i2, modelName: a2, globalOmit: o2 }) {
          if (nH(e10), nM(e10) && n4?.kind === "batch" && e10.batchRequestIdx !== n4.index || e10 instanceof tf) throw e10;
          e10 instanceof th && ("P2009" === e10.code || "P2012" === e10.code) && rt({ args: i2, errors: [function e11(t11) {
            if ("Union" === t11.kind) return { kind: "Union", errors: t11.errors.map(e11) };
            if (Array.isArray(t11.selectionPath)) {
              let [, ...e12] = t11.selectionPath;
              return { ...t11, selectionPath: e12 };
            }
            return t11;
          }(e10.meta)], callsite: r10, errorFormat: this.client._errorFormat, originalMethod: t10, clientVersion: this.client._clientVersion, globalOmit: o2 });
          let s2 = e10.message;
          if (r10 && (s2 = tx({ callsite: r10, originalMethod: t10, isPanic: e10.isPanic, showColors: "pretty" === this.client._errorFormat, message: s2 })), s2 = this.sanitizeMessage(s2), e10.code) {
            let t11 = a2 ? { modelName: a2, ...e10.meta } : e10.meta;
            throw new th(s2, { code: e10.code, clientVersion: this.client._clientVersion, meta: t11, batchRequestIdx: e10.batchRequestIdx });
          }
          if (e10.isPanic) throw new tm(s2, this.client._clientVersion);
          if (e10 instanceof ty) throw new ty(s2, { clientVersion: this.client._clientVersion, batchRequestIdx: e10.batchRequestIdx });
          if (e10 instanceof tg) throw new tg(s2, this.client._clientVersion);
          if (e10 instanceof tm) throw new tm(s2, this.client._clientVersion);
          throw e10.clientVersion = this.client._clientVersion, e10;
        }
        sanitizeMessage(e10) {
          return this.client._errorFormat && "pretty" !== this.client._errorFormat ? (0, nD.default)(e10) : e10;
        }
        unpack(e10, t10, r10) {
          if (!e10 || (e10.data && (e10 = e10.data), !e10)) return e10;
          let n4 = Object.keys(e10)[0], i2 = r2(Object.values(e10)[0], t10.filter((e11) => "select" !== e11 && "include" !== e11)), a2 = "queryRaw" === n4 ? function(e11) {
            let t11 = [], r11 = function(e12) {
              let t12 = {};
              for (let r12 = 0; r12 < e12.columns.length; r12++) t12[e12.columns[r12]] = null;
              return t12;
            }(e11);
            for (let n7 = 0; n7 < e11.rows.length; n7++) {
              let i3 = e11.rows[n7], a3 = { ...r11 };
              for (let t12 = 0; t12 < i3.length; t12++) a3[e11.columns[t12]] = function e12(t13, r12) {
                if (null === r12) return r12;
                switch (t13) {
                  case "bigint":
                    return BigInt(r12);
                  case "bytes":
                    return x.from(r12, "base64");
                  case "decimal":
                    return new ef(r12);
                  case "datetime":
                  case "date":
                    return new Date(r12);
                  case "time":
                    return /* @__PURE__ */ new Date(`1970-01-01T${r12}Z`);
                  case "bigint-array":
                    return r12.map((t14) => e12("bigint", t14));
                  case "bytes-array":
                    return r12.map((t14) => e12("bytes", t14));
                  case "decimal-array":
                    return r12.map((t14) => e12("decimal", t14));
                  case "datetime-array":
                    return r12.map((t14) => e12("datetime", t14));
                  case "date-array":
                    return r12.map((t14) => e12("date", t14));
                  case "time-array":
                    return r12.map((t14) => e12("time", t14));
                  default:
                    return r12;
                }
              }(e11.types[t12], i3[t12]);
              t11.push(a3);
            }
            return t11;
          }(i2) : tb(i2);
          return r10 ? r10(a2) : a2;
        }
        get [Symbol.toStringTag]() {
          return "RequestHandler";
        }
      };
      function nF(e10) {
        return { id: e10.id, payload: e10.payload };
      }
      R(), I(), N(), $(), U(), em(), R(), I(), N(), $(), U(), em();
      var nW = d(eC());
      R(), I(), N(), $(), U(), em();
      var nB = class extends Error {
        constructor(e10) {
          super(e10 + `
Read more at https://pris.ly/d/client-constructor`), this.name = "PrismaClientConstructorValidationError";
        }
        get [Symbol.toStringTag]() {
          return "PrismaClientConstructorValidationError";
        }
      };
      tu(nB, "PrismaClientConstructorValidationError");
      var nK = ["datasources", "datasourceUrl", "errorFormat", "adapter", "log", "transactionOptions", "omit", "__internal"], nJ = ["pretty", "colorless", "minimal"], nG = ["info", "query", "warn", "error"], nz = { datasources: (e10, { datasourceNames: t10 }) => {
        if (e10) {
          if ("object" != typeof e10 || Array.isArray(e10)) throw new nB(`Invalid value ${JSON.stringify(e10)} for "datasources" provided to PrismaClient constructor`);
          for (let [r10, n4] of Object.entries(e10)) {
            if (!t10.includes(r10)) {
              let e11 = nQ(r10, t10) || ` Available datasources: ${t10.join(", ")}`;
              throw new nB(`Unknown datasource ${r10} provided to PrismaClient constructor.${e11}`);
            }
            if ("object" != typeof n4 || Array.isArray(n4)) throw new nB(`Invalid value ${JSON.stringify(e10)} for datasource "${r10}" provided to PrismaClient constructor.
It should have this form: { url: "CONNECTION_STRING" }`);
            if (n4 && "object" == typeof n4) for (let [t11, i2] of Object.entries(n4)) {
              if ("url" !== t11) throw new nB(`Invalid value ${JSON.stringify(e10)} for datasource "${r10}" provided to PrismaClient constructor.
It should have this form: { url: "CONNECTION_STRING" }`);
              if ("string" != typeof i2) throw new nB(`Invalid value ${JSON.stringify(i2)} for datasource "${r10}" provided to PrismaClient constructor.
It should have this form: { url: "CONNECTION_STRING" }`);
            }
          }
        }
      }, adapter: (e10, t10) => {
        if (null !== e10) {
          if (void 0 === e10) throw new nB('"adapter" property must not be undefined, use null to conditionally disable driver adapters.');
          if (!ny(t10).includes("driverAdapters")) throw new nB('"adapter" property can only be provided to PrismaClient constructor when "driverAdapters" preview feature is enabled.');
          if ("binary" === e8()) throw new nB('Cannot use a driver adapter with the "binary" Query Engine. Please use the "library" Query Engine.');
        }
      }, datasourceUrl: (e10) => {
        if ("u" > typeof e10 && "string" != typeof e10) throw new nB(`Invalid value ${JSON.stringify(e10)} for "datasourceUrl" provided to PrismaClient constructor.
Expected string or undefined.`);
      }, errorFormat: (e10) => {
        if (e10) {
          if ("string" != typeof e10) throw new nB(`Invalid value ${JSON.stringify(e10)} for "errorFormat" provided to PrismaClient constructor.`);
          if (!nJ.includes(e10)) {
            let t10 = nQ(e10, nJ);
            throw new nB(`Invalid errorFormat ${e10} provided to PrismaClient constructor.${t10}`);
          }
        }
      }, log: (e10) => {
        if (e10) {
          if (!Array.isArray(e10)) throw new nB(`Invalid value ${JSON.stringify(e10)} for "log" provided to PrismaClient constructor.`);
          for (let r10 of e10) {
            t10(r10);
            let e11 = { level: t10, emit: (e12) => {
              let t11 = ["stdout", "event"];
              if (!t11.includes(e12)) {
                let r11 = nQ(e12, t11);
                throw new nB(`Invalid value ${JSON.stringify(e12)} for "emit" in logLevel provided to PrismaClient constructor.${r11}`);
              }
            } };
            if (r10 && "object" == typeof r10) for (let [t11, n4] of Object.entries(r10)) if (e11[t11]) e11[t11](n4);
            else throw new nB(`Invalid property ${t11} for "log" provided to PrismaClient constructor`);
          }
        }
        function t10(e11) {
          if ("string" == typeof e11 && !nG.includes(e11)) {
            let t11 = nQ(e11, nG);
            throw new nB(`Invalid log level "${e11}" provided to PrismaClient constructor.${t11}`);
          }
        }
      }, transactionOptions: (e10) => {
        if (!e10) return;
        let t10 = e10.maxWait;
        if (null != t10 && t10 <= 0) throw new nB(`Invalid value ${t10} for maxWait in "transactionOptions" provided to PrismaClient constructor. maxWait needs to be greater than 0`);
        let r10 = e10.timeout;
        if (null != r10 && r10 <= 0) throw new nB(`Invalid value ${r10} for timeout in "transactionOptions" provided to PrismaClient constructor. timeout needs to be greater than 0`);
      }, omit: (e10, t10) => {
        if ("object" != typeof e10) throw new nB('"omit" option is expected to be an object.');
        if (null === e10) throw new nB('"omit" option can not be `null`');
        let r10 = [];
        for (let [n4, i2] of Object.entries(e10)) {
          let e11 = function(e12, t11) {
            return nX(t11.models, e12) ?? nX(t11.types, e12);
          }(n4, t10.runtimeDataModel);
          if (!e11) {
            r10.push({ kind: "UnknownModel", modelKey: n4 });
            continue;
          }
          for (let [t11, a2] of Object.entries(i2)) {
            let i3 = e11.fields.find((e12) => e12.name === t11);
            if (!i3) {
              r10.push({ kind: "UnknownField", modelKey: n4, fieldName: t11 });
              continue;
            }
            if (i3.relationName) {
              r10.push({ kind: "RelationInOmit", modelKey: n4, fieldName: t11 });
              continue;
            }
            "boolean" != typeof a2 && r10.push({ kind: "InvalidFieldValue", modelKey: n4, fieldName: t11 });
          }
        }
        if (r10.length > 0) throw new nB(function(e11, t11) {
          let r11 = t7(e11);
          for (let e12 of t11) switch (e12.kind) {
            case "UnknownModel":
              r11.arguments.getField(e12.modelKey)?.markAsError(), r11.addErrorMessage(() => `Unknown model name: ${e12.modelKey}.`);
              break;
            case "UnknownField":
              r11.arguments.getDeepField([e12.modelKey, e12.fieldName])?.markAsError(), r11.addErrorMessage(() => `Model "${e12.modelKey}" does not have a field named "${e12.fieldName}".`);
              break;
            case "RelationInOmit":
              r11.arguments.getDeepField([e12.modelKey, e12.fieldName])?.markAsError(), r11.addErrorMessage(() => 'Relations are already excluded by default and can not be specified in "omit".');
              break;
            case "InvalidFieldValue":
              r11.arguments.getDeepFieldValue([e12.modelKey, e12.fieldName])?.markAsError(), r11.addErrorMessage(() => "Omit field option value must be a boolean.");
          }
          let { message: n4, args: i2 } = re(r11, "colorless");
          return `Error validating "omit" option:

${i2}

${n4}`;
        }(e10, r10));
      }, __internal: (e10) => {
        if (!e10) return;
        let t10 = ["debug", "engine", "configOverride"];
        if ("object" != typeof e10) throw new nB(`Invalid value ${JSON.stringify(e10)} for "__internal" to PrismaClient constructor`);
        for (let [r10] of Object.entries(e10)) if (!t10.includes(r10)) {
          let e11 = nQ(r10, t10);
          throw new nB(`Invalid property ${JSON.stringify(r10)} for "__internal" provided to PrismaClient constructor.${e11}`);
        }
      } };
      function nQ(e10, t10) {
        if (0 === t10.length || "string" != typeof e10) return "";
        let r10 = function(e11, t11) {
          if (0 === t11.length) return null;
          let r11 = t11.map((t12) => ({ value: t12, distance: (0, nW.default)(e11, t12) }));
          r11.sort((e12, t12) => e12.distance < t12.distance ? -1 : 1);
          let n4 = r11[0];
          return n4.distance < 3 ? n4.value : null;
        }(e10, t10);
        return r10 ? ` Did you mean "${r10}"?` : "";
      }
      function nX(e10, t10) {
        let r10 = Object.keys(e10).find((e11) => t_(e11) === t10);
        if (r10) return e10[r10];
      }
      R(), I(), N(), $(), U(), em();
      var nY = e4("prisma:client");
      "object" == typeof globalThis && (globalThis.NODE_CLIENT = true);
      var nZ = { requestArgsToMiddlewareArgs: (e10) => e10, middlewareArgsToRequestArgs: (e10) => e10 }, n0 = Symbol.for("prisma.client.transaction.id"), n1 = { id: 0, nextId() {
        return ++this.id;
      } };
      function n2(e10) {
        class t10 {
          constructor(t11) {
            let r10;
            this._originalClient = this, this._middlewares = new nU(), this._createPrismaPromise = nR(), this.$extends = r7, function({ postinstall: e11, ciName: t12, clientVersion: r11 }) {
              if (na("checkPlatformCaching:postinstall", e11), na("checkPlatformCaching:ciName", t12), true === e11 && t12 && t12 in no) {
                let e12 = `Prisma has detected that this project was built on ${t12}, which caches dependencies. This leads to an outdated Prisma Client because Prisma's auto-generation isn't triggered. To fix this, make sure to run the \`prisma generate\` command during the build process.

Learn how: https://pris.ly/d/${no[t12]}-build`;
                throw console.error(e12), new tg(e12, r11);
              }
            }(e10 = t11?.__internal?.configOverride?.(e10) ?? e10), t11 && function(e11, t12) {
              for (let [r11, n7] of Object.entries(e11)) {
                if (!nK.includes(r11)) {
                  let e12 = nQ(r11, nK);
                  throw new nB(`Unknown property ${r11} provided to PrismaClient constructor.${e12}`);
                }
                nz[r11](n7, t12);
              }
              if (e11.datasourceUrl && e11.datasources) throw new nB('Can not use "datasourceUrl" and "datasources" options at the same time. Pick one of them');
            }(t11, e10);
            let n4 = new eE().on("error", () => {
            });
            if (this._extensions = rs.empty(), this._previewFeatures = ny(e10), this._clientVersion = e10.clientVersion ?? "5.22.0", this._activeProvider = e10.activeProvider, this._globalOmit = t11?.omit, this._tracingHelper = this._previewFeatures.includes("tracing") ? new n$() : nN, e10.relativeEnvPaths.rootEnvPath && eS.resolve(e10.dirname, e10.relativeEnvPaths.rootEnvPath), e10.relativeEnvPaths.schemaEnvPath && eS.resolve(e10.dirname, e10.relativeEnvPaths.schemaEnvPath), t11?.adapter) {
              r10 = rP(t11.adapter);
              let n7 = "postgresql" === e10.activeProvider ? "postgres" : e10.activeProvider;
              if (r10.provider !== n7) throw new tg(`The Driver Adapter \`${r10.adapterName}\`, based on \`${r10.provider}\`, is not compatible with the provider \`${n7}\` specified in the Prisma schema.`, this._clientVersion);
              if (t11.datasources || void 0 !== t11.datasourceUrl) throw new tg("Custom datasource configuration is not compatible with Prisma Driver Adapters. Please define the database connection string directly in the Driver Adapter configuration.", this._clientVersion);
            }
            let i2 = e10.injectableEdgeEnv?.();
            try {
              var a2, o2;
              let s2 = t11 ?? {}, l2 = s2.__internal ?? {}, c2 = true === l2.debug;
              c2 && e4.enable("prisma:client");
              let u2 = eS.resolve(e10.dirname, e10.relativePath);
              ew.existsSync(u2) || (u2 = e10.dirname), nY("dirname", e10.dirname), nY("relativePath", e10.relativePath), nY("cwd", u2);
              let d2 = l2.engine || {};
              if (s2.errorFormat ? this._errorFormat = s2.errorFormat : "production" === T.env.NODE_ENV ? this._errorFormat = "minimal" : (T.env.NO_COLOR, this._errorFormat = "colorless"), this._runtimeDataModel = e10.runtimeDataModel, this._engineConfig = { cwd: u2, dirname: e10.dirname, enableDebugLogs: c2, allowTriggerPanic: d2.allowTriggerPanic, datamodelPath: eS.join(e10.dirname, e10.filename ?? "schema.prisma"), prismaPath: d2.binaryPath ?? void 0, engineEndpoint: d2.endpoint, generator: e10.generator, showColors: "pretty" === this._errorFormat, logLevel: s2.log && (a2 = s2.log, "string" == typeof a2 ? a2 : a2.reduce((e11, t12) => {
                let r11 = "string" == typeof t12 ? t12 : t12.level;
                return "query" === r11 ? e11 : e11 && ("info" === t12 || "info" === e11) ? "info" : r11;
              }, void 0)), logQueries: s2.log && !!("string" == typeof s2.log ? "query" === s2.log : s2.log.find((e11) => "string" == typeof e11 ? "query" === e11 : "query" === e11.level)), env: i2?.parsed ?? {}, flags: [], engineWasm: e10.engineWasm, clientVersion: e10.clientVersion, engineVersion: e10.engineVersion, previewFeatures: this._previewFeatures, activeProvider: e10.activeProvider, inlineSchema: e10.inlineSchema, overrideDatasources: (o2 = e10.datasourceNames, s2 ? s2.datasources ? s2.datasources : s2.datasourceUrl ? { [o2[0]]: { url: s2.datasourceUrl } } : {} : {}), inlineDatasources: e10.inlineDatasources, inlineSchemaHash: e10.inlineSchemaHash, tracingHelper: this._tracingHelper, transactionOptions: { maxWait: s2.transactionOptions?.maxWait ?? 2e3, timeout: s2.transactionOptions?.timeout ?? 5e3, isolationLevel: s2.transactionOptions?.isolationLevel }, logEmitter: n4, isBundled: e10.isBundled, adapter: r10 }, this._accelerateEngineConfig = { ...this._engineConfig, accelerateUtils: { resolveDatasourceUrl: nc, getBatchRequestPayload: rK, prismaGraphQLToJSError: rJ, PrismaClientUnknownRequestError: ty, PrismaClientInitializationError: tg, PrismaClientKnownRequestError: th, debug: e4("prisma:client:accelerateEngine"), engineVersion: rR.version, clientVersion: e10.clientVersion } }, nY("clientVersion", e10.clientVersion), this._engine = function({ copyEngine: e11 = true }, t12) {
                let r11;
                try {
                  r11 = nc({ inlineDatasources: t12.inlineDatasources, overrideDatasources: t12.overrideDatasources, env: { ...t12.env, ...T.env }, clientVersion: t12.clientVersion });
                } catch {
                }
                let n7 = !!(r11?.startsWith("prisma://") || r11?.startsWith("prisma+postgres://"));
                e11 && n7 && tp("recommend--no-engine", "In production, we recommend using `prisma generate --no-engine` (See: `prisma generate --help`)"), e8(t12.generator);
                let i3 = n7 || !e11, a3 = !!t12.adapter;
                if (i3 && a3) throw new tw((e11 ? r11?.startsWith("prisma://") ? ["Prisma Client was configured to use the `adapter` option but the URL was a `prisma://` URL.", "Please either use the `prisma://` URL or remove the `adapter` from the Prisma Client constructor."] : ["Prisma Client was configured to use both the `adapter` and Accelerate, please chose one."] : ["Prisma Client was configured to use the `adapter` option but `prisma generate` was run with `--no-engine`.", "Please run `prisma generate` without `--no-engine` to be able to use Prisma Client with the adapter."]).join(`
`), { clientVersion: t12.clientVersion });
                if (a3) return new nf(t12);
                if (i3) return new nm(t12);
                throw new tw([`PrismaClient failed to initialize because it wasn't configured to run in this environment (${nl().prettyName}).`, "In order to run Prisma Client in an edge runtime, you will need to configure one of the following options:", "- Enable Driver Adapters: https://pris.ly/d/driver-adapters", "- Enable Accelerate: https://pris.ly/d/accelerate"].join(`
`), { clientVersion: t12.clientVersion });
              }(e10, this._engineConfig), this._requestHandler = new nV(this, n4), s2.log) for (let e11 of s2.log) {
                let t12 = "string" == typeof e11 ? e11 : "stdout" === e11.emit ? e11.level : null;
                t12 && this.$on(t12, (e12) => {
                  e9.log(`${e9.tags[t12] ?? ""}`, e12.message || e12.query);
                });
              }
              this._metrics = new ry(this._engine);
            } catch (e11) {
              throw e11.clientVersion = this._clientVersion, e11;
            }
            return this._appliedParent = r9(this);
          }
          get [Symbol.toStringTag]() {
            return "PrismaClient";
          }
          $use(e11) {
            this._middlewares.use(e11);
          }
          $on(e11, t11) {
            "beforeExit" === e11 ? this._engine.onBeforeExit(t11) : e11 && this._engineConfig.logEmitter.on(e11, t11);
          }
          $connect() {
            try {
              return this._engine.start();
            } catch (e11) {
              throw e11.clientVersion = this._clientVersion, e11;
            }
          }
          async $disconnect() {
            try {
              await this._engine.stop();
            } catch (e11) {
              throw e11.clientVersion = this._clientVersion, e11;
            } finally {
              e1.length = 0;
            }
          }
          $executeRawInternal(e11, t11, r10, n4) {
            let i2 = this._activeProvider;
            return this._request({ action: "executeRaw", args: r10, transaction: e11, clientMethod: t11, argsMapper: nT({ clientMethod: t11, activeProvider: i2 }), callsite: rz(this._errorFormat), dataPath: [], middlewareArgsMapper: n4 });
          }
          $executeRaw(e11, ...t11) {
            return this._createPrismaPromise((r10) => {
              if (void 0 !== e11.raw || void 0 !== e11.sql) {
                let [n4, i2] = n5(e11, t11);
                return nP(this._activeProvider, n4.text, n4.values, Array.isArray(e11) ? "prisma.$executeRaw`<SQL>`" : "prisma.$executeRaw(sql`<SQL>`)"), this.$executeRawInternal(r10, "$executeRaw", n4, i2);
              }
              throw new tw("`$executeRaw` is a tag function, please use it like the following:\n```\nconst result = await prisma.$executeRaw`UPDATE User SET cool = ${true} WHERE email = ${'user@email.com'};`\n```\n\nOr read our docs at https://www.prisma.io/docs/concepts/components/prisma-client/raw-database-access#executeraw\n", { clientVersion: this._clientVersion });
            });
          }
          $executeRawUnsafe(e11, ...t11) {
            return this._createPrismaPromise((r10) => (nP(this._activeProvider, e11, t11, "prisma.$executeRawUnsafe(<SQL>, [...values])"), this.$executeRawInternal(r10, "$executeRawUnsafe", [e11, ...t11])));
          }
          $runCommandRaw(t11) {
            if ("mongodb" !== e10.activeProvider) throw new tw(`The ${e10.activeProvider} provider does not support $runCommandRaw. Use the mongodb provider.`, { clientVersion: this._clientVersion });
            return this._createPrismaPromise((e11) => this._request({ args: t11, clientMethod: "$runCommandRaw", dataPath: [], action: "runCommandRaw", argsMapper: nw, callsite: rz(this._errorFormat), transaction: e11 }));
          }
          async $queryRawInternal(e11, t11, r10, n4) {
            let i2 = this._activeProvider;
            return this._request({ action: "queryRaw", args: r10, transaction: e11, clientMethod: t11, argsMapper: nT({ clientMethod: t11, activeProvider: i2 }), callsite: rz(this._errorFormat), dataPath: [], middlewareArgsMapper: n4 });
          }
          $queryRaw(e11, ...t11) {
            return this._createPrismaPromise((r10) => {
              if (void 0 !== e11.raw || void 0 !== e11.sql) return this.$queryRawInternal(r10, "$queryRaw", ...n5(e11, t11));
              throw new tw("`$queryRaw` is a tag function, please use it like the following:\n```\nconst result = await prisma.$queryRaw`SELECT * FROM User WHERE id = ${1} OR email = ${'user@email.com'};`\n```\n\nOr read our docs at https://www.prisma.io/docs/concepts/components/prisma-client/raw-database-access#queryraw\n", { clientVersion: this._clientVersion });
            });
          }
          $queryRawTyped(e11) {
            return this._createPrismaPromise((t11) => {
              if (!this._hasPreviewFlag("typedSql")) throw new tw("`typedSql` preview feature must be enabled in order to access $queryRawTyped API", { clientVersion: this._clientVersion });
              return this.$queryRawInternal(t11, "$queryRawTyped", e11);
            });
          }
          $queryRawUnsafe(e11, ...t11) {
            return this._createPrismaPromise((r10) => this.$queryRawInternal(r10, "$queryRawUnsafe", [e11, ...t11]));
          }
          _transactionWithArray({ promises: e11, options: t11 }) {
            var r10;
            let n4 = n1.nextId(), i2 = function(e12, t12 = () => {
            }) {
              let r11, n7 = new Promise((e13) => r11 = e13);
              return { then: (i3) => (0 == --e12 && r11(t12()), i3?.(n7)) };
            }(e11.length);
            return 0 === (r10 = e11.map((e12, r11) => {
              if (e12?.[Symbol.toStringTag] !== "PrismaPromise") throw Error("All elements of the array need to be Prisma Client promises. Hint: Please make sure you are not awaiting the Prisma client calls you intended to pass in the $transaction function.");
              let a2 = t11?.isolationLevel ?? this._engineConfig.transactionOptions.isolationLevel;
              return e12.requestTransaction?.({ kind: "batch", id: n4, index: r11, isolationLevel: a2, lock: i2 }) ?? e12;
            })).length ? Promise.resolve([]) : new Promise((e12, t12) => {
              let n7 = Array(r10.length), i3 = null, a2 = false, o2 = 0, s2 = () => {
                a2 || ++o2 === r10.length && (a2 = true, i3 ? t12(i3) : e12(n7));
              }, l2 = (e13) => {
                a2 || (a2 = true, t12(e13));
              };
              for (let e13 = 0; e13 < r10.length; e13++) r10[e13].then((t13) => {
                n7[e13] = t13, s2();
              }, (t13) => {
                if (!nM(t13)) {
                  l2(t13);
                  return;
                }
                t13.batchRequestIdx === e13 ? l2(t13) : (i3 || (i3 = t13), s2());
              });
            });
          }
          async _transactionWithCallback({ callback: e11, options: t11 }) {
            let r10 = { traceparent: this._tracingHelper.getTraceParent() }, n4 = { maxWait: t11?.maxWait ?? this._engineConfig.transactionOptions.maxWait, timeout: t11?.timeout ?? this._engineConfig.transactionOptions.timeout, isolationLevel: t11?.isolationLevel ?? this._engineConfig.transactionOptions.isolationLevel }, i2 = await this._engine.transaction("start", r10, n4), a2;
            try {
              let t12 = { kind: "itx", ...i2 };
              a2 = await e11(this._createItxClient(t12)), await this._engine.transaction("commit", r10, i2);
            } catch (e12) {
              throw await this._engine.transaction("rollback", r10, i2).catch(() => {
              }), e12;
            }
            return a2;
          }
          _createItxClient(e11) {
            return r9(rF(this[r8] ? this[r8] : this, [rj("_appliedParent", () => this._appliedParent._createItxClient(e11)), rj("_createPrismaPromise", () => nR(e11)), rj(n0, () => e11.id), rB(nA)]));
          }
          $transaction(e11, t11) {
            let r10;
            return r10 = "function" == typeof e11 ? this._engineConfig.adapter?.adapterName === "@prisma/adapter-d1" ? () => {
              throw Error("Cloudflare D1 does not support interactive transactions. We recommend you to refactor your queries with that limitation in mind, and use batch transactions with `prisma.$transactions([])` where applicable.");
            } : () => this._transactionWithCallback({ callback: e11, options: t11 }) : () => this._transactionWithArray({ promises: e11, options: t11 }), this._tracingHelper.runInChildSpan({ name: "transaction", attributes: { method: "$transaction" } }, r10);
          }
          _request(e11) {
            e11.otelParentCtx = this._tracingHelper.getActiveContext();
            let t11 = e11.middlewareArgsMapper ?? nZ, r10 = { args: t11.requestArgsToMiddlewareArgs(e11.args), dataPath: e11.dataPath, runInTransaction: !!e11.transaction, action: e11.action, model: e11.model }, n4 = { middleware: { name: "middleware", middleware: true, attributes: { method: "$use" }, active: false }, operation: { name: "operation", attributes: { method: r10.action, model: r10.model, name: r10.model ? `${r10.model}.${r10.action}` : r10.action } } }, i2 = -1, a2 = async (r11) => {
              let o2 = this._middlewares.get(++i2);
              if (o2) return this._tracingHelper.runInChildSpan(n4.middleware, (e12) => o2(r11, (t12) => (e12?.end(), a2(t12))));
              let { runInTransaction: s2, args: l2, ...c2 } = r11, u2 = { ...e11, ...c2 };
              l2 && (u2.args = t11.middlewareArgsToRequestArgs(l2)), void 0 !== e11.transaction && false === s2 && delete u2.transaction;
              let d2 = await function(e12, t12) {
                let { jsModelName: r12, action: n7, clientMethod: i3 } = t12;
                if (e12._extensions.isEmpty()) return e12._executeRequest(t12);
                let a3 = e12._extensions.getAllQueryCallbacks(r12 ?? "$none", r12 ? n7 : i3);
                return function e13(t13, r13, n8, i4 = 0) {
                  return t13._createPrismaPromise((a4) => {
                    let o3 = r13.customDataProxyFetch;
                    return "transaction" in r13 && void 0 !== a4 && (r13.transaction?.kind === "batch" && r13.transaction.lock.then(), r13.transaction = a4), i4 === n8.length ? t13._executeRequest(r13) : n8[i4]({ model: r13.model, operation: r13.model ? r13.action : r13.clientMethod, args: function(e14) {
                      if (e14 instanceof rI) return new rI(e14.strings, e14.values);
                      if (Array.isArray(e14)) {
                        let t15 = [e14[0]];
                        for (let r14 = 1; r14 < e14.length; r14++) t15[r14] = nr(e14[r14]);
                        return t15;
                      }
                      let t14 = {};
                      for (let r14 in e14) t14[r14] = nr(e14[r14]);
                      return t14;
                    }(r13.args ?? {}), __internalParams: r13, query: (a5, s3 = r13) => {
                      let l3 = s3.customDataProxyFetch;
                      return s3.customDataProxyFetch = ni(o3, l3), s3.args = a5, e13(t13, s3, n8, i4 + 1);
                    } });
                  });
                }(e12, t12, a3);
              }(this, u2);
              return u2.model ? function({ result: e12, modelName: t12, args: r12, extensions: n7, runtimeDataModel: i3, globalOmit: a3 }) {
                return n7.isEmpty() || null == e12 || "object" != typeof e12 || !i3.models[t12] ? e12 : ne({ result: e12, args: r12 ?? {}, modelName: t12, runtimeDataModel: i3, visitor: (e13, t13, r13) => {
                  let i4 = ri(t13);
                  return function({ result: e14, modelName: t14, select: r14, omit: n8, extensions: i5 }) {
                    let a4 = i5.getAllComputedFields(t14);
                    if (!a4) return e14;
                    let o3 = [], s3 = [];
                    for (let t15 of Object.values(a4)) {
                      if (n8) {
                        if (n8[t15.name]) continue;
                        let e15 = t15.needs.filter((e16) => n8[e16]);
                        e15.length > 0 && s3.push(rB(e15));
                      } else if (r14) {
                        if (!r14[t15.name]) continue;
                        let e15 = t15.needs.filter((e16) => !r14[e16]);
                        e15.length > 0 && s3.push(rB(e15));
                      }
                      (function(e15, t16) {
                        return t16.every((t17) => Object.prototype.hasOwnProperty.call(e15, t17));
                      })(e14, t15.needs) && o3.push(function(e15, t16) {
                        return rL(rj(e15.name, () => e15.compute(t16)));
                      }(t15, rF(e14, o3)));
                    }
                    return o3.length > 0 || s3.length > 0 ? rF(e14, [...o3, ...s3]) : e14;
                  }({ result: e13, modelName: i4, select: r13.select, omit: r13.select ? void 0 : { ...a3?.[i4], ...r13.omit }, extensions: n7 });
                } });
              }({ result: d2, modelName: u2.model, args: u2.args, extensions: this._extensions, runtimeDataModel: this._runtimeDataModel, globalOmit: this._globalOmit }) : d2;
            };
            return this._tracingHelper.runInChildSpan(n4.operation, () => a2(r10));
          }
          async _executeRequest({ args: e11, clientMethod: t11, dataPath: r10, callsite: n4, action: i2, model: a2, argsMapper: o2, transaction: s2, unpacker: l2, otelParentCtx: c2, customDataProxyFetch: u2 }) {
            try {
              e11 = o2 ? o2(e11) : e11;
              let d2 = this._tracingHelper.runInChildSpan({ name: "serialize" }, () => rf({ modelName: a2, runtimeDataModel: this._runtimeDataModel, action: i2, args: e11, clientMethod: t11, callsite: n4, extensions: this._extensions, errorFormat: this._errorFormat, clientVersion: this._clientVersion, previewFeatures: this._previewFeatures, globalOmit: this._globalOmit }));
              return e4.enabled("prisma:client") && (nY("Prisma Client call:"), nY(`prisma.${t11}(${function(e12) {
                if (void 0 === e12) return "";
                let t12 = t7(e12);
                return new tR(0, { colors: t$ }).write(t12).toString();
              }(e11)})`), nY("Generated request:"), nY(JSON.stringify(d2, null, 2) + `
`)), s2?.kind === "batch" && await s2.lock, this._requestHandler.request({ protocolQuery: d2, modelName: a2, action: i2, clientMethod: t11, dataPath: r10, callsite: n4, args: e11, extensions: this._extensions, transaction: s2, unpacker: l2, otelParentCtx: c2, otelChildCtx: this._tracingHelper.getActiveContext(), globalOmit: this._globalOmit, customDataProxyFetch: u2 });
            } catch (e12) {
              throw e12.clientVersion = this._clientVersion, e12;
            }
          }
          get $metrics() {
            if (!this._hasPreviewFlag("metrics")) throw new tw("`metrics` preview feature must be enabled in order to access metrics API", { clientVersion: this._clientVersion });
            return this._metrics;
          }
          _hasPreviewFlag(e11) {
            return !!this._engineConfig.previewFeatures?.includes(e11);
          }
          $applyPendingMigrations() {
            return this._engine.applyPendingMigrations();
          }
        }
        return t10;
      }
      function n5(e10, t10) {
        return Array.isArray(e10) && Array.isArray(e10.raw) ? [new rI(e10, t10), nC] : [e10, nO];
      }
      R(), I(), N(), $(), U(), em();
      var n3 = /* @__PURE__ */ new Set(["toJSON", "$$typeof", "asymmetricMatch", Symbol.iterator, Symbol.toStringTag, Symbol.isConcatSpreadable, Symbol.toPrimitive]);
      function n6(e10) {
        return new Proxy(e10, { get(e11, t10) {
          if (t10 in e11) return e11[t10];
          if (!n3.has(t10)) throw TypeError(`Invalid enum value: ${String(t10)}`);
        } });
      }
      R(), I(), N(), $(), U(), em(), em();
    }, 945: (e) => {
      "use strict";
      var t = Object.defineProperty, r = Object.getOwnPropertyDescriptor, n = Object.getOwnPropertyNames, i = Object.prototype.hasOwnProperty, a = {};
      function o(e2) {
        var t2;
        let r2 = ["path" in e2 && e2.path && `Path=${e2.path}`, "expires" in e2 && (e2.expires || 0 === e2.expires) && `Expires=${("number" == typeof e2.expires ? new Date(e2.expires) : e2.expires).toUTCString()}`, "maxAge" in e2 && "number" == typeof e2.maxAge && `Max-Age=${e2.maxAge}`, "domain" in e2 && e2.domain && `Domain=${e2.domain}`, "secure" in e2 && e2.secure && "Secure", "httpOnly" in e2 && e2.httpOnly && "HttpOnly", "sameSite" in e2 && e2.sameSite && `SameSite=${e2.sameSite}`, "partitioned" in e2 && e2.partitioned && "Partitioned", "priority" in e2 && e2.priority && `Priority=${e2.priority}`].filter(Boolean), n2 = `${e2.name}=${encodeURIComponent(null != (t2 = e2.value) ? t2 : "")}`;
        return 0 === r2.length ? n2 : `${n2}; ${r2.join("; ")}`;
      }
      function s(e2) {
        let t2 = /* @__PURE__ */ new Map();
        for (let r2 of e2.split(/; */)) {
          if (!r2) continue;
          let e3 = r2.indexOf("=");
          if (-1 === e3) {
            t2.set(r2, "true");
            continue;
          }
          let [n2, i2] = [r2.slice(0, e3), r2.slice(e3 + 1)];
          try {
            t2.set(n2, decodeURIComponent(null != i2 ? i2 : "true"));
          } catch {
          }
        }
        return t2;
      }
      function l(e2) {
        var t2, r2;
        if (!e2) return;
        let [[n2, i2], ...a2] = s(e2), { domain: o2, expires: l2, httponly: d2, maxage: p2, path: h, samesite: f, secure: g, partitioned: m, priority: y } = Object.fromEntries(a2.map(([e3, t3]) => [e3.toLowerCase(), t3]));
        return function(e3) {
          let t3 = {};
          for (let r3 in e3) e3[r3] && (t3[r3] = e3[r3]);
          return t3;
        }({ name: n2, value: decodeURIComponent(i2), domain: o2, ...l2 && { expires: new Date(l2) }, ...d2 && { httpOnly: true }, ..."string" == typeof p2 && { maxAge: Number(p2) }, path: h, ...f && { sameSite: c.includes(t2 = (t2 = f).toLowerCase()) ? t2 : void 0 }, ...g && { secure: true }, ...y && { priority: u.includes(r2 = (r2 = y).toLowerCase()) ? r2 : void 0 }, ...m && { partitioned: true } });
      }
      ((e2, r2) => {
        for (var n2 in r2) t(e2, n2, { get: r2[n2], enumerable: true });
      })(a, { RequestCookies: () => d, ResponseCookies: () => p, parseCookie: () => s, parseSetCookie: () => l, stringifyCookie: () => o }), e.exports = ((e2, a2, o2, s2) => {
        if (a2 && "object" == typeof a2 || "function" == typeof a2) for (let l2 of n(a2)) i.call(e2, l2) || l2 === o2 || t(e2, l2, { get: () => a2[l2], enumerable: !(s2 = r(a2, l2)) || s2.enumerable });
        return e2;
      })(t({}, "__esModule", { value: true }), a);
      var c = ["strict", "lax", "none"], u = ["low", "medium", "high"], d = class {
        constructor(e2) {
          this._parsed = /* @__PURE__ */ new Map(), this._headers = e2;
          let t2 = e2.get("cookie");
          if (t2) for (let [e3, r2] of s(t2)) this._parsed.set(e3, { name: e3, value: r2 });
        }
        [Symbol.iterator]() {
          return this._parsed[Symbol.iterator]();
        }
        get size() {
          return this._parsed.size;
        }
        get(...e2) {
          let t2 = "string" == typeof e2[0] ? e2[0] : e2[0].name;
          return this._parsed.get(t2);
        }
        getAll(...e2) {
          var t2;
          let r2 = Array.from(this._parsed);
          if (!e2.length) return r2.map(([e3, t3]) => t3);
          let n2 = "string" == typeof e2[0] ? e2[0] : null == (t2 = e2[0]) ? void 0 : t2.name;
          return r2.filter(([e3]) => e3 === n2).map(([e3, t3]) => t3);
        }
        has(e2) {
          return this._parsed.has(e2);
        }
        set(...e2) {
          let [t2, r2] = 1 === e2.length ? [e2[0].name, e2[0].value] : e2, n2 = this._parsed;
          return n2.set(t2, { name: t2, value: r2 }), this._headers.set("cookie", Array.from(n2).map(([e3, t3]) => o(t3)).join("; ")), this;
        }
        delete(e2) {
          let t2 = this._parsed, r2 = Array.isArray(e2) ? e2.map((e3) => t2.delete(e3)) : t2.delete(e2);
          return this._headers.set("cookie", Array.from(t2).map(([e3, t3]) => o(t3)).join("; ")), r2;
        }
        clear() {
          return this.delete(Array.from(this._parsed.keys())), this;
        }
        [Symbol.for("edge-runtime.inspect.custom")]() {
          return `RequestCookies ${JSON.stringify(Object.fromEntries(this._parsed))}`;
        }
        toString() {
          return [...this._parsed.values()].map((e2) => `${e2.name}=${encodeURIComponent(e2.value)}`).join("; ");
        }
      }, p = class {
        constructor(e2) {
          var t2, r2, n2;
          this._parsed = /* @__PURE__ */ new Map(), this._headers = e2;
          let i2 = null != (n2 = null != (r2 = null == (t2 = e2.getSetCookie) ? void 0 : t2.call(e2)) ? r2 : e2.get("set-cookie")) ? n2 : [];
          for (let e3 of Array.isArray(i2) ? i2 : function(e4) {
            if (!e4) return [];
            var t3, r3, n3, i3, a2, o2 = [], s2 = 0;
            function l2() {
              for (; s2 < e4.length && /\s/.test(e4.charAt(s2)); ) s2 += 1;
              return s2 < e4.length;
            }
            for (; s2 < e4.length; ) {
              for (t3 = s2, a2 = false; l2(); ) if ("," === (r3 = e4.charAt(s2))) {
                for (n3 = s2, s2 += 1, l2(), i3 = s2; s2 < e4.length && "=" !== (r3 = e4.charAt(s2)) && ";" !== r3 && "," !== r3; ) s2 += 1;
                s2 < e4.length && "=" === e4.charAt(s2) ? (a2 = true, s2 = i3, o2.push(e4.substring(t3, n3)), t3 = s2) : s2 = n3 + 1;
              } else s2 += 1;
              (!a2 || s2 >= e4.length) && o2.push(e4.substring(t3, e4.length));
            }
            return o2;
          }(i2)) {
            let t3 = l(e3);
            t3 && this._parsed.set(t3.name, t3);
          }
        }
        get(...e2) {
          let t2 = "string" == typeof e2[0] ? e2[0] : e2[0].name;
          return this._parsed.get(t2);
        }
        getAll(...e2) {
          var t2;
          let r2 = Array.from(this._parsed.values());
          if (!e2.length) return r2;
          let n2 = "string" == typeof e2[0] ? e2[0] : null == (t2 = e2[0]) ? void 0 : t2.name;
          return r2.filter((e3) => e3.name === n2);
        }
        has(e2) {
          return this._parsed.has(e2);
        }
        set(...e2) {
          let [t2, r2, n2] = 1 === e2.length ? [e2[0].name, e2[0].value, e2[0]] : e2, i2 = this._parsed;
          return i2.set(t2, function(e3 = { name: "", value: "" }) {
            return "number" == typeof e3.expires && (e3.expires = new Date(e3.expires)), e3.maxAge && (e3.expires = new Date(Date.now() + 1e3 * e3.maxAge)), (null === e3.path || void 0 === e3.path) && (e3.path = "/"), e3;
          }({ name: t2, value: r2, ...n2 })), function(e3, t3) {
            for (let [, r3] of (t3.delete("set-cookie"), e3)) {
              let e4 = o(r3);
              t3.append("set-cookie", e4);
            }
          }(i2, this._headers), this;
        }
        delete(...e2) {
          let [t2, r2, n2] = "string" == typeof e2[0] ? [e2[0]] : [e2[0].name, e2[0].path, e2[0].domain];
          return this.set({ name: t2, path: r2, domain: n2, value: "", expires: /* @__PURE__ */ new Date(0) });
        }
        [Symbol.for("edge-runtime.inspect.custom")]() {
          return `ResponseCookies ${JSON.stringify(Object.fromEntries(this._parsed))}`;
        }
        toString() {
          return [...this._parsed.values()].map(o).join("; ");
        }
      };
    }, 439: (e, t, r) => {
      (() => {
        "use strict";
        var t2 = { 491: (e2, t3, r2) => {
          Object.defineProperty(t3, "__esModule", { value: true }), t3.ContextAPI = void 0;
          let n2 = r2(223), i2 = r2(172), a2 = r2(930), o = "context", s = new n2.NoopContextManager();
          class l {
            constructor() {
            }
            static getInstance() {
              return this._instance || (this._instance = new l()), this._instance;
            }
            setGlobalContextManager(e3) {
              return (0, i2.registerGlobal)(o, e3, a2.DiagAPI.instance());
            }
            active() {
              return this._getContextManager().active();
            }
            with(e3, t4, r3, ...n3) {
              return this._getContextManager().with(e3, t4, r3, ...n3);
            }
            bind(e3, t4) {
              return this._getContextManager().bind(e3, t4);
            }
            _getContextManager() {
              return (0, i2.getGlobal)(o) || s;
            }
            disable() {
              this._getContextManager().disable(), (0, i2.unregisterGlobal)(o, a2.DiagAPI.instance());
            }
          }
          t3.ContextAPI = l;
        }, 930: (e2, t3, r2) => {
          Object.defineProperty(t3, "__esModule", { value: true }), t3.DiagAPI = void 0;
          let n2 = r2(56), i2 = r2(912), a2 = r2(957), o = r2(172);
          class s {
            constructor() {
              function e3(e4) {
                return function(...t5) {
                  let r3 = (0, o.getGlobal)("diag");
                  if (r3) return r3[e4](...t5);
                };
              }
              let t4 = this;
              t4.setLogger = (e4, r3 = { logLevel: a2.DiagLogLevel.INFO }) => {
                var n3, s2, l;
                if (e4 === t4) {
                  let e5 = Error("Cannot use diag as the logger for itself. Please use a DiagLogger implementation like ConsoleDiagLogger or a custom implementation");
                  return t4.error(null !== (n3 = e5.stack) && void 0 !== n3 ? n3 : e5.message), false;
                }
                "number" == typeof r3 && (r3 = { logLevel: r3 });
                let c = (0, o.getGlobal)("diag"), u = (0, i2.createLogLevelDiagLogger)(null !== (s2 = r3.logLevel) && void 0 !== s2 ? s2 : a2.DiagLogLevel.INFO, e4);
                if (c && !r3.suppressOverrideMessage) {
                  let e5 = null !== (l = Error().stack) && void 0 !== l ? l : "<failed to generate stacktrace>";
                  c.warn(`Current logger will be overwritten from ${e5}`), u.warn(`Current logger will overwrite one already registered from ${e5}`);
                }
                return (0, o.registerGlobal)("diag", u, t4, true);
              }, t4.disable = () => {
                (0, o.unregisterGlobal)("diag", t4);
              }, t4.createComponentLogger = (e4) => new n2.DiagComponentLogger(e4), t4.verbose = e3("verbose"), t4.debug = e3("debug"), t4.info = e3("info"), t4.warn = e3("warn"), t4.error = e3("error");
            }
            static instance() {
              return this._instance || (this._instance = new s()), this._instance;
            }
          }
          t3.DiagAPI = s;
        }, 653: (e2, t3, r2) => {
          Object.defineProperty(t3, "__esModule", { value: true }), t3.MetricsAPI = void 0;
          let n2 = r2(660), i2 = r2(172), a2 = r2(930), o = "metrics";
          class s {
            constructor() {
            }
            static getInstance() {
              return this._instance || (this._instance = new s()), this._instance;
            }
            setGlobalMeterProvider(e3) {
              return (0, i2.registerGlobal)(o, e3, a2.DiagAPI.instance());
            }
            getMeterProvider() {
              return (0, i2.getGlobal)(o) || n2.NOOP_METER_PROVIDER;
            }
            getMeter(e3, t4, r3) {
              return this.getMeterProvider().getMeter(e3, t4, r3);
            }
            disable() {
              (0, i2.unregisterGlobal)(o, a2.DiagAPI.instance());
            }
          }
          t3.MetricsAPI = s;
        }, 181: (e2, t3, r2) => {
          Object.defineProperty(t3, "__esModule", { value: true }), t3.PropagationAPI = void 0;
          let n2 = r2(172), i2 = r2(874), a2 = r2(194), o = r2(277), s = r2(369), l = r2(930), c = "propagation", u = new i2.NoopTextMapPropagator();
          class d {
            constructor() {
              this.createBaggage = s.createBaggage, this.getBaggage = o.getBaggage, this.getActiveBaggage = o.getActiveBaggage, this.setBaggage = o.setBaggage, this.deleteBaggage = o.deleteBaggage;
            }
            static getInstance() {
              return this._instance || (this._instance = new d()), this._instance;
            }
            setGlobalPropagator(e3) {
              return (0, n2.registerGlobal)(c, e3, l.DiagAPI.instance());
            }
            inject(e3, t4, r3 = a2.defaultTextMapSetter) {
              return this._getGlobalPropagator().inject(e3, t4, r3);
            }
            extract(e3, t4, r3 = a2.defaultTextMapGetter) {
              return this._getGlobalPropagator().extract(e3, t4, r3);
            }
            fields() {
              return this._getGlobalPropagator().fields();
            }
            disable() {
              (0, n2.unregisterGlobal)(c, l.DiagAPI.instance());
            }
            _getGlobalPropagator() {
              return (0, n2.getGlobal)(c) || u;
            }
          }
          t3.PropagationAPI = d;
        }, 997: (e2, t3, r2) => {
          Object.defineProperty(t3, "__esModule", { value: true }), t3.TraceAPI = void 0;
          let n2 = r2(172), i2 = r2(846), a2 = r2(139), o = r2(607), s = r2(930), l = "trace";
          class c {
            constructor() {
              this._proxyTracerProvider = new i2.ProxyTracerProvider(), this.wrapSpanContext = a2.wrapSpanContext, this.isSpanContextValid = a2.isSpanContextValid, this.deleteSpan = o.deleteSpan, this.getSpan = o.getSpan, this.getActiveSpan = o.getActiveSpan, this.getSpanContext = o.getSpanContext, this.setSpan = o.setSpan, this.setSpanContext = o.setSpanContext;
            }
            static getInstance() {
              return this._instance || (this._instance = new c()), this._instance;
            }
            setGlobalTracerProvider(e3) {
              let t4 = (0, n2.registerGlobal)(l, this._proxyTracerProvider, s.DiagAPI.instance());
              return t4 && this._proxyTracerProvider.setDelegate(e3), t4;
            }
            getTracerProvider() {
              return (0, n2.getGlobal)(l) || this._proxyTracerProvider;
            }
            getTracer(e3, t4) {
              return this.getTracerProvider().getTracer(e3, t4);
            }
            disable() {
              (0, n2.unregisterGlobal)(l, s.DiagAPI.instance()), this._proxyTracerProvider = new i2.ProxyTracerProvider();
            }
          }
          t3.TraceAPI = c;
        }, 277: (e2, t3, r2) => {
          Object.defineProperty(t3, "__esModule", { value: true }), t3.deleteBaggage = t3.setBaggage = t3.getActiveBaggage = t3.getBaggage = void 0;
          let n2 = r2(491), i2 = (0, r2(780).createContextKey)("OpenTelemetry Baggage Key");
          function a2(e3) {
            return e3.getValue(i2) || void 0;
          }
          t3.getBaggage = a2, t3.getActiveBaggage = function() {
            return a2(n2.ContextAPI.getInstance().active());
          }, t3.setBaggage = function(e3, t4) {
            return e3.setValue(i2, t4);
          }, t3.deleteBaggage = function(e3) {
            return e3.deleteValue(i2);
          };
        }, 993: (e2, t3) => {
          Object.defineProperty(t3, "__esModule", { value: true }), t3.BaggageImpl = void 0;
          class r2 {
            constructor(e3) {
              this._entries = e3 ? new Map(e3) : /* @__PURE__ */ new Map();
            }
            getEntry(e3) {
              let t4 = this._entries.get(e3);
              if (t4) return Object.assign({}, t4);
            }
            getAllEntries() {
              return Array.from(this._entries.entries()).map(([e3, t4]) => [e3, t4]);
            }
            setEntry(e3, t4) {
              let n2 = new r2(this._entries);
              return n2._entries.set(e3, t4), n2;
            }
            removeEntry(e3) {
              let t4 = new r2(this._entries);
              return t4._entries.delete(e3), t4;
            }
            removeEntries(...e3) {
              let t4 = new r2(this._entries);
              for (let r3 of e3) t4._entries.delete(r3);
              return t4;
            }
            clear() {
              return new r2();
            }
          }
          t3.BaggageImpl = r2;
        }, 830: (e2, t3) => {
          Object.defineProperty(t3, "__esModule", { value: true }), t3.baggageEntryMetadataSymbol = void 0, t3.baggageEntryMetadataSymbol = Symbol("BaggageEntryMetadata");
        }, 369: (e2, t3, r2) => {
          Object.defineProperty(t3, "__esModule", { value: true }), t3.baggageEntryMetadataFromString = t3.createBaggage = void 0;
          let n2 = r2(930), i2 = r2(993), a2 = r2(830), o = n2.DiagAPI.instance();
          t3.createBaggage = function(e3 = {}) {
            return new i2.BaggageImpl(new Map(Object.entries(e3)));
          }, t3.baggageEntryMetadataFromString = function(e3) {
            return "string" != typeof e3 && (o.error(`Cannot create baggage metadata from unknown type: ${typeof e3}`), e3 = ""), { __TYPE__: a2.baggageEntryMetadataSymbol, toString: () => e3 };
          };
        }, 67: (e2, t3, r2) => {
          Object.defineProperty(t3, "__esModule", { value: true }), t3.context = void 0;
          let n2 = r2(491);
          t3.context = n2.ContextAPI.getInstance();
        }, 223: (e2, t3, r2) => {
          Object.defineProperty(t3, "__esModule", { value: true }), t3.NoopContextManager = void 0;
          let n2 = r2(780);
          class i2 {
            active() {
              return n2.ROOT_CONTEXT;
            }
            with(e3, t4, r3, ...n3) {
              return t4.call(r3, ...n3);
            }
            bind(e3, t4) {
              return t4;
            }
            enable() {
              return this;
            }
            disable() {
              return this;
            }
          }
          t3.NoopContextManager = i2;
        }, 780: (e2, t3) => {
          Object.defineProperty(t3, "__esModule", { value: true }), t3.ROOT_CONTEXT = t3.createContextKey = void 0, t3.createContextKey = function(e3) {
            return Symbol.for(e3);
          };
          class r2 {
            constructor(e3) {
              let t4 = this;
              t4._currentContext = e3 ? new Map(e3) : /* @__PURE__ */ new Map(), t4.getValue = (e4) => t4._currentContext.get(e4), t4.setValue = (e4, n2) => {
                let i2 = new r2(t4._currentContext);
                return i2._currentContext.set(e4, n2), i2;
              }, t4.deleteValue = (e4) => {
                let n2 = new r2(t4._currentContext);
                return n2._currentContext.delete(e4), n2;
              };
            }
          }
          t3.ROOT_CONTEXT = new r2();
        }, 506: (e2, t3, r2) => {
          Object.defineProperty(t3, "__esModule", { value: true }), t3.diag = void 0;
          let n2 = r2(930);
          t3.diag = n2.DiagAPI.instance();
        }, 56: (e2, t3, r2) => {
          Object.defineProperty(t3, "__esModule", { value: true }), t3.DiagComponentLogger = void 0;
          let n2 = r2(172);
          class i2 {
            constructor(e3) {
              this._namespace = e3.namespace || "DiagComponentLogger";
            }
            debug(...e3) {
              return a2("debug", this._namespace, e3);
            }
            error(...e3) {
              return a2("error", this._namespace, e3);
            }
            info(...e3) {
              return a2("info", this._namespace, e3);
            }
            warn(...e3) {
              return a2("warn", this._namespace, e3);
            }
            verbose(...e3) {
              return a2("verbose", this._namespace, e3);
            }
          }
          function a2(e3, t4, r3) {
            let i3 = (0, n2.getGlobal)("diag");
            if (i3) return r3.unshift(t4), i3[e3](...r3);
          }
          t3.DiagComponentLogger = i2;
        }, 972: (e2, t3) => {
          Object.defineProperty(t3, "__esModule", { value: true }), t3.DiagConsoleLogger = void 0;
          let r2 = [{ n: "error", c: "error" }, { n: "warn", c: "warn" }, { n: "info", c: "info" }, { n: "debug", c: "debug" }, { n: "verbose", c: "trace" }];
          class n2 {
            constructor() {
              for (let e3 = 0; e3 < r2.length; e3++) this[r2[e3].n] = /* @__PURE__ */ function(e4) {
                return function(...t4) {
                  if (console) {
                    let r3 = console[e4];
                    if ("function" != typeof r3 && (r3 = console.log), "function" == typeof r3) return r3.apply(console, t4);
                  }
                };
              }(r2[e3].c);
            }
          }
          t3.DiagConsoleLogger = n2;
        }, 912: (e2, t3, r2) => {
          Object.defineProperty(t3, "__esModule", { value: true }), t3.createLogLevelDiagLogger = void 0;
          let n2 = r2(957);
          t3.createLogLevelDiagLogger = function(e3, t4) {
            function r3(r4, n3) {
              let i2 = t4[r4];
              return "function" == typeof i2 && e3 >= n3 ? i2.bind(t4) : function() {
              };
            }
            return e3 < n2.DiagLogLevel.NONE ? e3 = n2.DiagLogLevel.NONE : e3 > n2.DiagLogLevel.ALL && (e3 = n2.DiagLogLevel.ALL), t4 = t4 || {}, { error: r3("error", n2.DiagLogLevel.ERROR), warn: r3("warn", n2.DiagLogLevel.WARN), info: r3("info", n2.DiagLogLevel.INFO), debug: r3("debug", n2.DiagLogLevel.DEBUG), verbose: r3("verbose", n2.DiagLogLevel.VERBOSE) };
          };
        }, 957: (e2, t3) => {
          Object.defineProperty(t3, "__esModule", { value: true }), t3.DiagLogLevel = void 0, function(e3) {
            e3[e3.NONE = 0] = "NONE", e3[e3.ERROR = 30] = "ERROR", e3[e3.WARN = 50] = "WARN", e3[e3.INFO = 60] = "INFO", e3[e3.DEBUG = 70] = "DEBUG", e3[e3.VERBOSE = 80] = "VERBOSE", e3[e3.ALL = 9999] = "ALL";
          }(t3.DiagLogLevel || (t3.DiagLogLevel = {}));
        }, 172: (e2, t3, r2) => {
          Object.defineProperty(t3, "__esModule", { value: true }), t3.unregisterGlobal = t3.getGlobal = t3.registerGlobal = void 0;
          let n2 = r2(200), i2 = r2(521), a2 = r2(130), o = i2.VERSION.split(".")[0], s = Symbol.for(`opentelemetry.js.api.${o}`), l = n2._globalThis;
          t3.registerGlobal = function(e3, t4, r3, n3 = false) {
            var a3;
            let o2 = l[s] = null !== (a3 = l[s]) && void 0 !== a3 ? a3 : { version: i2.VERSION };
            if (!n3 && o2[e3]) {
              let t5 = Error(`@opentelemetry/api: Attempted duplicate registration of API: ${e3}`);
              return r3.error(t5.stack || t5.message), false;
            }
            if (o2.version !== i2.VERSION) {
              let t5 = Error(`@opentelemetry/api: Registration of version v${o2.version} for ${e3} does not match previously registered API v${i2.VERSION}`);
              return r3.error(t5.stack || t5.message), false;
            }
            return o2[e3] = t4, r3.debug(`@opentelemetry/api: Registered a global for ${e3} v${i2.VERSION}.`), true;
          }, t3.getGlobal = function(e3) {
            var t4, r3;
            let n3 = null === (t4 = l[s]) || void 0 === t4 ? void 0 : t4.version;
            if (n3 && (0, a2.isCompatible)(n3)) return null === (r3 = l[s]) || void 0 === r3 ? void 0 : r3[e3];
          }, t3.unregisterGlobal = function(e3, t4) {
            t4.debug(`@opentelemetry/api: Unregistering a global for ${e3} v${i2.VERSION}.`);
            let r3 = l[s];
            r3 && delete r3[e3];
          };
        }, 130: (e2, t3, r2) => {
          Object.defineProperty(t3, "__esModule", { value: true }), t3.isCompatible = t3._makeCompatibilityCheck = void 0;
          let n2 = r2(521), i2 = /^(\d+)\.(\d+)\.(\d+)(-(.+))?$/;
          function a2(e3) {
            let t4 = /* @__PURE__ */ new Set([e3]), r3 = /* @__PURE__ */ new Set(), n3 = e3.match(i2);
            if (!n3) return () => false;
            let a3 = { major: +n3[1], minor: +n3[2], patch: +n3[3], prerelease: n3[4] };
            if (null != a3.prerelease) return function(t5) {
              return t5 === e3;
            };
            function o(e4) {
              return r3.add(e4), false;
            }
            return function(e4) {
              if (t4.has(e4)) return true;
              if (r3.has(e4)) return false;
              let n4 = e4.match(i2);
              if (!n4) return o(e4);
              let s = { major: +n4[1], minor: +n4[2], patch: +n4[3], prerelease: n4[4] };
              return null != s.prerelease || a3.major !== s.major ? o(e4) : 0 === a3.major ? a3.minor === s.minor && a3.patch <= s.patch ? (t4.add(e4), true) : o(e4) : a3.minor <= s.minor ? (t4.add(e4), true) : o(e4);
            };
          }
          t3._makeCompatibilityCheck = a2, t3.isCompatible = a2(n2.VERSION);
        }, 886: (e2, t3, r2) => {
          Object.defineProperty(t3, "__esModule", { value: true }), t3.metrics = void 0;
          let n2 = r2(653);
          t3.metrics = n2.MetricsAPI.getInstance();
        }, 901: (e2, t3) => {
          Object.defineProperty(t3, "__esModule", { value: true }), t3.ValueType = void 0, function(e3) {
            e3[e3.INT = 0] = "INT", e3[e3.DOUBLE = 1] = "DOUBLE";
          }(t3.ValueType || (t3.ValueType = {}));
        }, 102: (e2, t3) => {
          Object.defineProperty(t3, "__esModule", { value: true }), t3.createNoopMeter = t3.NOOP_OBSERVABLE_UP_DOWN_COUNTER_METRIC = t3.NOOP_OBSERVABLE_GAUGE_METRIC = t3.NOOP_OBSERVABLE_COUNTER_METRIC = t3.NOOP_UP_DOWN_COUNTER_METRIC = t3.NOOP_HISTOGRAM_METRIC = t3.NOOP_COUNTER_METRIC = t3.NOOP_METER = t3.NoopObservableUpDownCounterMetric = t3.NoopObservableGaugeMetric = t3.NoopObservableCounterMetric = t3.NoopObservableMetric = t3.NoopHistogramMetric = t3.NoopUpDownCounterMetric = t3.NoopCounterMetric = t3.NoopMetric = t3.NoopMeter = void 0;
          class r2 {
            constructor() {
            }
            createHistogram(e3, r3) {
              return t3.NOOP_HISTOGRAM_METRIC;
            }
            createCounter(e3, r3) {
              return t3.NOOP_COUNTER_METRIC;
            }
            createUpDownCounter(e3, r3) {
              return t3.NOOP_UP_DOWN_COUNTER_METRIC;
            }
            createObservableGauge(e3, r3) {
              return t3.NOOP_OBSERVABLE_GAUGE_METRIC;
            }
            createObservableCounter(e3, r3) {
              return t3.NOOP_OBSERVABLE_COUNTER_METRIC;
            }
            createObservableUpDownCounter(e3, r3) {
              return t3.NOOP_OBSERVABLE_UP_DOWN_COUNTER_METRIC;
            }
            addBatchObservableCallback(e3, t4) {
            }
            removeBatchObservableCallback(e3) {
            }
          }
          t3.NoopMeter = r2;
          class n2 {
          }
          t3.NoopMetric = n2;
          class i2 extends n2 {
            add(e3, t4) {
            }
          }
          t3.NoopCounterMetric = i2;
          class a2 extends n2 {
            add(e3, t4) {
            }
          }
          t3.NoopUpDownCounterMetric = a2;
          class o extends n2 {
            record(e3, t4) {
            }
          }
          t3.NoopHistogramMetric = o;
          class s {
            addCallback(e3) {
            }
            removeCallback(e3) {
            }
          }
          t3.NoopObservableMetric = s;
          class l extends s {
          }
          t3.NoopObservableCounterMetric = l;
          class c extends s {
          }
          t3.NoopObservableGaugeMetric = c;
          class u extends s {
          }
          t3.NoopObservableUpDownCounterMetric = u, t3.NOOP_METER = new r2(), t3.NOOP_COUNTER_METRIC = new i2(), t3.NOOP_HISTOGRAM_METRIC = new o(), t3.NOOP_UP_DOWN_COUNTER_METRIC = new a2(), t3.NOOP_OBSERVABLE_COUNTER_METRIC = new l(), t3.NOOP_OBSERVABLE_GAUGE_METRIC = new c(), t3.NOOP_OBSERVABLE_UP_DOWN_COUNTER_METRIC = new u(), t3.createNoopMeter = function() {
            return t3.NOOP_METER;
          };
        }, 660: (e2, t3, r2) => {
          Object.defineProperty(t3, "__esModule", { value: true }), t3.NOOP_METER_PROVIDER = t3.NoopMeterProvider = void 0;
          let n2 = r2(102);
          class i2 {
            getMeter(e3, t4, r3) {
              return n2.NOOP_METER;
            }
          }
          t3.NoopMeterProvider = i2, t3.NOOP_METER_PROVIDER = new i2();
        }, 200: function(e2, t3, r2) {
          var n2 = this && this.__createBinding || (Object.create ? function(e3, t4, r3, n3) {
            void 0 === n3 && (n3 = r3), Object.defineProperty(e3, n3, { enumerable: true, get: function() {
              return t4[r3];
            } });
          } : function(e3, t4, r3, n3) {
            void 0 === n3 && (n3 = r3), e3[n3] = t4[r3];
          }), i2 = this && this.__exportStar || function(e3, t4) {
            for (var r3 in e3) "default" === r3 || Object.prototype.hasOwnProperty.call(t4, r3) || n2(t4, e3, r3);
          };
          Object.defineProperty(t3, "__esModule", { value: true }), i2(r2(46), t3);
        }, 651: (e2, t3) => {
          Object.defineProperty(t3, "__esModule", { value: true }), t3._globalThis = void 0, t3._globalThis = "object" == typeof globalThis ? globalThis : r.g;
        }, 46: function(e2, t3, r2) {
          var n2 = this && this.__createBinding || (Object.create ? function(e3, t4, r3, n3) {
            void 0 === n3 && (n3 = r3), Object.defineProperty(e3, n3, { enumerable: true, get: function() {
              return t4[r3];
            } });
          } : function(e3, t4, r3, n3) {
            void 0 === n3 && (n3 = r3), e3[n3] = t4[r3];
          }), i2 = this && this.__exportStar || function(e3, t4) {
            for (var r3 in e3) "default" === r3 || Object.prototype.hasOwnProperty.call(t4, r3) || n2(t4, e3, r3);
          };
          Object.defineProperty(t3, "__esModule", { value: true }), i2(r2(651), t3);
        }, 939: (e2, t3, r2) => {
          Object.defineProperty(t3, "__esModule", { value: true }), t3.propagation = void 0;
          let n2 = r2(181);
          t3.propagation = n2.PropagationAPI.getInstance();
        }, 874: (e2, t3) => {
          Object.defineProperty(t3, "__esModule", { value: true }), t3.NoopTextMapPropagator = void 0;
          class r2 {
            inject(e3, t4) {
            }
            extract(e3, t4) {
              return e3;
            }
            fields() {
              return [];
            }
          }
          t3.NoopTextMapPropagator = r2;
        }, 194: (e2, t3) => {
          Object.defineProperty(t3, "__esModule", { value: true }), t3.defaultTextMapSetter = t3.defaultTextMapGetter = void 0, t3.defaultTextMapGetter = { get(e3, t4) {
            if (null != e3) return e3[t4];
          }, keys: (e3) => null == e3 ? [] : Object.keys(e3) }, t3.defaultTextMapSetter = { set(e3, t4, r2) {
            null != e3 && (e3[t4] = r2);
          } };
        }, 845: (e2, t3, r2) => {
          Object.defineProperty(t3, "__esModule", { value: true }), t3.trace = void 0;
          let n2 = r2(997);
          t3.trace = n2.TraceAPI.getInstance();
        }, 403: (e2, t3, r2) => {
          Object.defineProperty(t3, "__esModule", { value: true }), t3.NonRecordingSpan = void 0;
          let n2 = r2(476);
          class i2 {
            constructor(e3 = n2.INVALID_SPAN_CONTEXT) {
              this._spanContext = e3;
            }
            spanContext() {
              return this._spanContext;
            }
            setAttribute(e3, t4) {
              return this;
            }
            setAttributes(e3) {
              return this;
            }
            addEvent(e3, t4) {
              return this;
            }
            setStatus(e3) {
              return this;
            }
            updateName(e3) {
              return this;
            }
            end(e3) {
            }
            isRecording() {
              return false;
            }
            recordException(e3, t4) {
            }
          }
          t3.NonRecordingSpan = i2;
        }, 614: (e2, t3, r2) => {
          Object.defineProperty(t3, "__esModule", { value: true }), t3.NoopTracer = void 0;
          let n2 = r2(491), i2 = r2(607), a2 = r2(403), o = r2(139), s = n2.ContextAPI.getInstance();
          class l {
            startSpan(e3, t4, r3 = s.active()) {
              if (null == t4 ? void 0 : t4.root) return new a2.NonRecordingSpan();
              let n3 = r3 && (0, i2.getSpanContext)(r3);
              return "object" == typeof n3 && "string" == typeof n3.spanId && "string" == typeof n3.traceId && "number" == typeof n3.traceFlags && (0, o.isSpanContextValid)(n3) ? new a2.NonRecordingSpan(n3) : new a2.NonRecordingSpan();
            }
            startActiveSpan(e3, t4, r3, n3) {
              let a3, o2, l2;
              if (arguments.length < 2) return;
              2 == arguments.length ? l2 = t4 : 3 == arguments.length ? (a3 = t4, l2 = r3) : (a3 = t4, o2 = r3, l2 = n3);
              let c = null != o2 ? o2 : s.active(), u = this.startSpan(e3, a3, c), d = (0, i2.setSpan)(c, u);
              return s.with(d, l2, void 0, u);
            }
          }
          t3.NoopTracer = l;
        }, 124: (e2, t3, r2) => {
          Object.defineProperty(t3, "__esModule", { value: true }), t3.NoopTracerProvider = void 0;
          let n2 = r2(614);
          class i2 {
            getTracer(e3, t4, r3) {
              return new n2.NoopTracer();
            }
          }
          t3.NoopTracerProvider = i2;
        }, 125: (e2, t3, r2) => {
          Object.defineProperty(t3, "__esModule", { value: true }), t3.ProxyTracer = void 0;
          let n2 = new (r2(614)).NoopTracer();
          class i2 {
            constructor(e3, t4, r3, n3) {
              this._provider = e3, this.name = t4, this.version = r3, this.options = n3;
            }
            startSpan(e3, t4, r3) {
              return this._getTracer().startSpan(e3, t4, r3);
            }
            startActiveSpan(e3, t4, r3, n3) {
              let i3 = this._getTracer();
              return Reflect.apply(i3.startActiveSpan, i3, arguments);
            }
            _getTracer() {
              if (this._delegate) return this._delegate;
              let e3 = this._provider.getDelegateTracer(this.name, this.version, this.options);
              return e3 ? (this._delegate = e3, this._delegate) : n2;
            }
          }
          t3.ProxyTracer = i2;
        }, 846: (e2, t3, r2) => {
          Object.defineProperty(t3, "__esModule", { value: true }), t3.ProxyTracerProvider = void 0;
          let n2 = r2(125), i2 = new (r2(124)).NoopTracerProvider();
          class a2 {
            getTracer(e3, t4, r3) {
              var i3;
              return null !== (i3 = this.getDelegateTracer(e3, t4, r3)) && void 0 !== i3 ? i3 : new n2.ProxyTracer(this, e3, t4, r3);
            }
            getDelegate() {
              var e3;
              return null !== (e3 = this._delegate) && void 0 !== e3 ? e3 : i2;
            }
            setDelegate(e3) {
              this._delegate = e3;
            }
            getDelegateTracer(e3, t4, r3) {
              var n3;
              return null === (n3 = this._delegate) || void 0 === n3 ? void 0 : n3.getTracer(e3, t4, r3);
            }
          }
          t3.ProxyTracerProvider = a2;
        }, 996: (e2, t3) => {
          Object.defineProperty(t3, "__esModule", { value: true }), t3.SamplingDecision = void 0, function(e3) {
            e3[e3.NOT_RECORD = 0] = "NOT_RECORD", e3[e3.RECORD = 1] = "RECORD", e3[e3.RECORD_AND_SAMPLED = 2] = "RECORD_AND_SAMPLED";
          }(t3.SamplingDecision || (t3.SamplingDecision = {}));
        }, 607: (e2, t3, r2) => {
          Object.defineProperty(t3, "__esModule", { value: true }), t3.getSpanContext = t3.setSpanContext = t3.deleteSpan = t3.setSpan = t3.getActiveSpan = t3.getSpan = void 0;
          let n2 = r2(780), i2 = r2(403), a2 = r2(491), o = (0, n2.createContextKey)("OpenTelemetry Context Key SPAN");
          function s(e3) {
            return e3.getValue(o) || void 0;
          }
          function l(e3, t4) {
            return e3.setValue(o, t4);
          }
          t3.getSpan = s, t3.getActiveSpan = function() {
            return s(a2.ContextAPI.getInstance().active());
          }, t3.setSpan = l, t3.deleteSpan = function(e3) {
            return e3.deleteValue(o);
          }, t3.setSpanContext = function(e3, t4) {
            return l(e3, new i2.NonRecordingSpan(t4));
          }, t3.getSpanContext = function(e3) {
            var t4;
            return null === (t4 = s(e3)) || void 0 === t4 ? void 0 : t4.spanContext();
          };
        }, 325: (e2, t3, r2) => {
          Object.defineProperty(t3, "__esModule", { value: true }), t3.TraceStateImpl = void 0;
          let n2 = r2(564);
          class i2 {
            constructor(e3) {
              this._internalState = /* @__PURE__ */ new Map(), e3 && this._parse(e3);
            }
            set(e3, t4) {
              let r3 = this._clone();
              return r3._internalState.has(e3) && r3._internalState.delete(e3), r3._internalState.set(e3, t4), r3;
            }
            unset(e3) {
              let t4 = this._clone();
              return t4._internalState.delete(e3), t4;
            }
            get(e3) {
              return this._internalState.get(e3);
            }
            serialize() {
              return this._keys().reduce((e3, t4) => (e3.push(t4 + "=" + this.get(t4)), e3), []).join(",");
            }
            _parse(e3) {
              !(e3.length > 512) && (this._internalState = e3.split(",").reverse().reduce((e4, t4) => {
                let r3 = t4.trim(), i3 = r3.indexOf("=");
                if (-1 !== i3) {
                  let a2 = r3.slice(0, i3), o = r3.slice(i3 + 1, t4.length);
                  (0, n2.validateKey)(a2) && (0, n2.validateValue)(o) && e4.set(a2, o);
                }
                return e4;
              }, /* @__PURE__ */ new Map()), this._internalState.size > 32 && (this._internalState = new Map(Array.from(this._internalState.entries()).reverse().slice(0, 32))));
            }
            _keys() {
              return Array.from(this._internalState.keys()).reverse();
            }
            _clone() {
              let e3 = new i2();
              return e3._internalState = new Map(this._internalState), e3;
            }
          }
          t3.TraceStateImpl = i2;
        }, 564: (e2, t3) => {
          Object.defineProperty(t3, "__esModule", { value: true }), t3.validateValue = t3.validateKey = void 0;
          let r2 = "[_0-9a-z-*/]", n2 = `[a-z]${r2}{0,255}`, i2 = `[a-z0-9]${r2}{0,240}@[a-z]${r2}{0,13}`, a2 = RegExp(`^(?:${n2}|${i2})$`), o = /^[ -~]{0,255}[!-~]$/, s = /,|=/;
          t3.validateKey = function(e3) {
            return a2.test(e3);
          }, t3.validateValue = function(e3) {
            return o.test(e3) && !s.test(e3);
          };
        }, 98: (e2, t3, r2) => {
          Object.defineProperty(t3, "__esModule", { value: true }), t3.createTraceState = void 0;
          let n2 = r2(325);
          t3.createTraceState = function(e3) {
            return new n2.TraceStateImpl(e3);
          };
        }, 476: (e2, t3, r2) => {
          Object.defineProperty(t3, "__esModule", { value: true }), t3.INVALID_SPAN_CONTEXT = t3.INVALID_TRACEID = t3.INVALID_SPANID = void 0;
          let n2 = r2(475);
          t3.INVALID_SPANID = "0000000000000000", t3.INVALID_TRACEID = "00000000000000000000000000000000", t3.INVALID_SPAN_CONTEXT = { traceId: t3.INVALID_TRACEID, spanId: t3.INVALID_SPANID, traceFlags: n2.TraceFlags.NONE };
        }, 357: (e2, t3) => {
          Object.defineProperty(t3, "__esModule", { value: true }), t3.SpanKind = void 0, function(e3) {
            e3[e3.INTERNAL = 0] = "INTERNAL", e3[e3.SERVER = 1] = "SERVER", e3[e3.CLIENT = 2] = "CLIENT", e3[e3.PRODUCER = 3] = "PRODUCER", e3[e3.CONSUMER = 4] = "CONSUMER";
          }(t3.SpanKind || (t3.SpanKind = {}));
        }, 139: (e2, t3, r2) => {
          Object.defineProperty(t3, "__esModule", { value: true }), t3.wrapSpanContext = t3.isSpanContextValid = t3.isValidSpanId = t3.isValidTraceId = void 0;
          let n2 = r2(476), i2 = r2(403), a2 = /^([0-9a-f]{32})$/i, o = /^[0-9a-f]{16}$/i;
          function s(e3) {
            return a2.test(e3) && e3 !== n2.INVALID_TRACEID;
          }
          function l(e3) {
            return o.test(e3) && e3 !== n2.INVALID_SPANID;
          }
          t3.isValidTraceId = s, t3.isValidSpanId = l, t3.isSpanContextValid = function(e3) {
            return s(e3.traceId) && l(e3.spanId);
          }, t3.wrapSpanContext = function(e3) {
            return new i2.NonRecordingSpan(e3);
          };
        }, 847: (e2, t3) => {
          Object.defineProperty(t3, "__esModule", { value: true }), t3.SpanStatusCode = void 0, function(e3) {
            e3[e3.UNSET = 0] = "UNSET", e3[e3.OK = 1] = "OK", e3[e3.ERROR = 2] = "ERROR";
          }(t3.SpanStatusCode || (t3.SpanStatusCode = {}));
        }, 475: (e2, t3) => {
          Object.defineProperty(t3, "__esModule", { value: true }), t3.TraceFlags = void 0, function(e3) {
            e3[e3.NONE = 0] = "NONE", e3[e3.SAMPLED = 1] = "SAMPLED";
          }(t3.TraceFlags || (t3.TraceFlags = {}));
        }, 521: (e2, t3) => {
          Object.defineProperty(t3, "__esModule", { value: true }), t3.VERSION = void 0, t3.VERSION = "1.6.0";
        } }, n = {};
        function i(e2) {
          var r2 = n[e2];
          if (void 0 !== r2) return r2.exports;
          var a2 = n[e2] = { exports: {} }, o = true;
          try {
            t2[e2].call(a2.exports, a2, a2.exports, i), o = false;
          } finally {
            o && delete n[e2];
          }
          return a2.exports;
        }
        i.ab = "//";
        var a = {};
        (() => {
          Object.defineProperty(a, "__esModule", { value: true }), a.trace = a.propagation = a.metrics = a.diag = a.context = a.INVALID_SPAN_CONTEXT = a.INVALID_TRACEID = a.INVALID_SPANID = a.isValidSpanId = a.isValidTraceId = a.isSpanContextValid = a.createTraceState = a.TraceFlags = a.SpanStatusCode = a.SpanKind = a.SamplingDecision = a.ProxyTracerProvider = a.ProxyTracer = a.defaultTextMapSetter = a.defaultTextMapGetter = a.ValueType = a.createNoopMeter = a.DiagLogLevel = a.DiagConsoleLogger = a.ROOT_CONTEXT = a.createContextKey = a.baggageEntryMetadataFromString = void 0;
          var e2 = i(369);
          Object.defineProperty(a, "baggageEntryMetadataFromString", { enumerable: true, get: function() {
            return e2.baggageEntryMetadataFromString;
          } });
          var t3 = i(780);
          Object.defineProperty(a, "createContextKey", { enumerable: true, get: function() {
            return t3.createContextKey;
          } }), Object.defineProperty(a, "ROOT_CONTEXT", { enumerable: true, get: function() {
            return t3.ROOT_CONTEXT;
          } });
          var r2 = i(972);
          Object.defineProperty(a, "DiagConsoleLogger", { enumerable: true, get: function() {
            return r2.DiagConsoleLogger;
          } });
          var n2 = i(957);
          Object.defineProperty(a, "DiagLogLevel", { enumerable: true, get: function() {
            return n2.DiagLogLevel;
          } });
          var o = i(102);
          Object.defineProperty(a, "createNoopMeter", { enumerable: true, get: function() {
            return o.createNoopMeter;
          } });
          var s = i(901);
          Object.defineProperty(a, "ValueType", { enumerable: true, get: function() {
            return s.ValueType;
          } });
          var l = i(194);
          Object.defineProperty(a, "defaultTextMapGetter", { enumerable: true, get: function() {
            return l.defaultTextMapGetter;
          } }), Object.defineProperty(a, "defaultTextMapSetter", { enumerable: true, get: function() {
            return l.defaultTextMapSetter;
          } });
          var c = i(125);
          Object.defineProperty(a, "ProxyTracer", { enumerable: true, get: function() {
            return c.ProxyTracer;
          } });
          var u = i(846);
          Object.defineProperty(a, "ProxyTracerProvider", { enumerable: true, get: function() {
            return u.ProxyTracerProvider;
          } });
          var d = i(996);
          Object.defineProperty(a, "SamplingDecision", { enumerable: true, get: function() {
            return d.SamplingDecision;
          } });
          var p = i(357);
          Object.defineProperty(a, "SpanKind", { enumerable: true, get: function() {
            return p.SpanKind;
          } });
          var h = i(847);
          Object.defineProperty(a, "SpanStatusCode", { enumerable: true, get: function() {
            return h.SpanStatusCode;
          } });
          var f = i(475);
          Object.defineProperty(a, "TraceFlags", { enumerable: true, get: function() {
            return f.TraceFlags;
          } });
          var g = i(98);
          Object.defineProperty(a, "createTraceState", { enumerable: true, get: function() {
            return g.createTraceState;
          } });
          var m = i(139);
          Object.defineProperty(a, "isSpanContextValid", { enumerable: true, get: function() {
            return m.isSpanContextValid;
          } }), Object.defineProperty(a, "isValidTraceId", { enumerable: true, get: function() {
            return m.isValidTraceId;
          } }), Object.defineProperty(a, "isValidSpanId", { enumerable: true, get: function() {
            return m.isValidSpanId;
          } });
          var y = i(476);
          Object.defineProperty(a, "INVALID_SPANID", { enumerable: true, get: function() {
            return y.INVALID_SPANID;
          } }), Object.defineProperty(a, "INVALID_TRACEID", { enumerable: true, get: function() {
            return y.INVALID_TRACEID;
          } }), Object.defineProperty(a, "INVALID_SPAN_CONTEXT", { enumerable: true, get: function() {
            return y.INVALID_SPAN_CONTEXT;
          } });
          let w = i(67);
          Object.defineProperty(a, "context", { enumerable: true, get: function() {
            return w.context;
          } });
          let b = i(506);
          Object.defineProperty(a, "diag", { enumerable: true, get: function() {
            return b.diag;
          } });
          let _ = i(886);
          Object.defineProperty(a, "metrics", { enumerable: true, get: function() {
            return _.metrics;
          } });
          let v = i(939);
          Object.defineProperty(a, "propagation", { enumerable: true, get: function() {
            return v.propagation;
          } });
          let S = i(845);
          Object.defineProperty(a, "trace", { enumerable: true, get: function() {
            return S.trace;
          } }), a.default = { context: w.context, diag: b.diag, metrics: _.metrics, propagation: v.propagation, trace: S.trace };
        })(), e.exports = a;
      })();
    }, 133: (e) => {
      (() => {
        "use strict";
        "undefined" != typeof __nccwpck_require__ && (__nccwpck_require__.ab = "//");
        var t = {};
        (() => {
          t.parse = function(t2, r2) {
            if ("string" != typeof t2) throw TypeError("argument str must be a string");
            for (var i2 = {}, a = t2.split(n), o = (r2 || {}).decode || e2, s = 0; s < a.length; s++) {
              var l = a[s], c = l.indexOf("=");
              if (!(c < 0)) {
                var u = l.substr(0, c).trim(), d = l.substr(++c, l.length).trim();
                '"' == d[0] && (d = d.slice(1, -1)), void 0 == i2[u] && (i2[u] = function(e3, t3) {
                  try {
                    return t3(e3);
                  } catch (t4) {
                    return e3;
                  }
                }(d, o));
              }
            }
            return i2;
          }, t.serialize = function(e3, t2, n2) {
            var a = n2 || {}, o = a.encode || r;
            if ("function" != typeof o) throw TypeError("option encode is invalid");
            if (!i.test(e3)) throw TypeError("argument name is invalid");
            var s = o(t2);
            if (s && !i.test(s)) throw TypeError("argument val is invalid");
            var l = e3 + "=" + s;
            if (null != a.maxAge) {
              var c = a.maxAge - 0;
              if (isNaN(c) || !isFinite(c)) throw TypeError("option maxAge is invalid");
              l += "; Max-Age=" + Math.floor(c);
            }
            if (a.domain) {
              if (!i.test(a.domain)) throw TypeError("option domain is invalid");
              l += "; Domain=" + a.domain;
            }
            if (a.path) {
              if (!i.test(a.path)) throw TypeError("option path is invalid");
              l += "; Path=" + a.path;
            }
            if (a.expires) {
              if ("function" != typeof a.expires.toUTCString) throw TypeError("option expires is invalid");
              l += "; Expires=" + a.expires.toUTCString();
            }
            if (a.httpOnly && (l += "; HttpOnly"), a.secure && (l += "; Secure"), a.sameSite) switch ("string" == typeof a.sameSite ? a.sameSite.toLowerCase() : a.sameSite) {
              case true:
              case "strict":
                l += "; SameSite=Strict";
                break;
              case "lax":
                l += "; SameSite=Lax";
                break;
              case "none":
                l += "; SameSite=None";
                break;
              default:
                throw TypeError("option sameSite is invalid");
            }
            return l;
          };
          var e2 = decodeURIComponent, r = encodeURIComponent, n = /; */, i = /^[\u0009\u0020-\u007e\u0080-\u00ff]+$/;
        })(), e.exports = t;
      })();
    }, 340: (e, t, r) => {
      var n;
      (() => {
        var i = { 226: function(i2, a2) {
          !function(o2, s2) {
            "use strict";
            var l = "function", c = "undefined", u = "object", d = "string", p = "major", h = "model", f = "name", g = "type", m = "vendor", y = "version", w = "architecture", b = "console", _ = "mobile", v = "tablet", S = "smarttv", E = "wearable", A = "embedded", k = "Amazon", x = "Apple", P = "ASUS", T = "BlackBerry", C = "Browser", O = "Chrome", R = "Firefox", I = "Google", N = "Huawei", $ = "Microsoft", U = "Motorola", D = "Opera", M = "Samsung", j = "Sharp", L = "Sony", q = "Xiaomi", H = "Zebra", V = "Facebook", F = "Chromium OS", W = "Mac OS", B = function(e2, t2) {
              var r2 = {};
              for (var n2 in e2) t2[n2] && t2[n2].length % 2 == 0 ? r2[n2] = t2[n2].concat(e2[n2]) : r2[n2] = e2[n2];
              return r2;
            }, K = function(e2) {
              for (var t2 = {}, r2 = 0; r2 < e2.length; r2++) t2[e2[r2].toUpperCase()] = e2[r2];
              return t2;
            }, J = function(e2, t2) {
              return typeof e2 === d && -1 !== G(t2).indexOf(G(e2));
            }, G = function(e2) {
              return e2.toLowerCase();
            }, z = function(e2, t2) {
              if (typeof e2 === d) return e2 = e2.replace(/^\s\s*/, ""), typeof t2 === c ? e2 : e2.substring(0, 350);
            }, Q = function(e2, t2) {
              for (var r2, n2, i3, a3, o3, c2, d2 = 0; d2 < t2.length && !o3; ) {
                var p2 = t2[d2], h2 = t2[d2 + 1];
                for (r2 = n2 = 0; r2 < p2.length && !o3 && p2[r2]; ) if (o3 = p2[r2++].exec(e2)) for (i3 = 0; i3 < h2.length; i3++) c2 = o3[++n2], typeof (a3 = h2[i3]) === u && a3.length > 0 ? 2 === a3.length ? typeof a3[1] == l ? this[a3[0]] = a3[1].call(this, c2) : this[a3[0]] = a3[1] : 3 === a3.length ? typeof a3[1] !== l || a3[1].exec && a3[1].test ? this[a3[0]] = c2 ? c2.replace(a3[1], a3[2]) : void 0 : this[a3[0]] = c2 ? a3[1].call(this, c2, a3[2]) : void 0 : 4 === a3.length && (this[a3[0]] = c2 ? a3[3].call(this, c2.replace(a3[1], a3[2])) : void 0) : this[a3] = c2 || s2;
                d2 += 2;
              }
            }, X = function(e2, t2) {
              for (var r2 in t2) if (typeof t2[r2] === u && t2[r2].length > 0) {
                for (var n2 = 0; n2 < t2[r2].length; n2++) if (J(t2[r2][n2], e2)) return "?" === r2 ? s2 : r2;
              } else if (J(t2[r2], e2)) return "?" === r2 ? s2 : r2;
              return e2;
            }, Y = { ME: "4.90", "NT 3.11": "NT3.51", "NT 4.0": "NT4.0", 2e3: "NT 5.0", XP: ["NT 5.1", "NT 5.2"], Vista: "NT 6.0", 7: "NT 6.1", 8: "NT 6.2", 8.1: "NT 6.3", 10: ["NT 6.4", "NT 10.0"], RT: "ARM" }, Z = { browser: [[/\b(?:crmo|crios)\/([\w\.]+)/i], [y, [f, "Chrome"]], [/edg(?:e|ios|a)?\/([\w\.]+)/i], [y, [f, "Edge"]], [/(opera mini)\/([-\w\.]+)/i, /(opera [mobiletab]{3,6})\b.+version\/([-\w\.]+)/i, /(opera)(?:.+version\/|[\/ ]+)([\w\.]+)/i], [f, y], [/opios[\/ ]+([\w\.]+)/i], [y, [f, D + " Mini"]], [/\bopr\/([\w\.]+)/i], [y, [f, D]], [/(kindle)\/([\w\.]+)/i, /(lunascape|maxthon|netfront|jasmine|blazer)[\/ ]?([\w\.]*)/i, /(avant |iemobile|slim)(?:browser)?[\/ ]?([\w\.]*)/i, /(ba?idubrowser)[\/ ]?([\w\.]+)/i, /(?:ms|\()(ie) ([\w\.]+)/i, /(flock|rockmelt|midori|epiphany|silk|skyfire|bolt|iron|vivaldi|iridium|phantomjs|bowser|quark|qupzilla|falkon|rekonq|puffin|brave|whale(?!.+naver)|qqbrowserlite|qq|duckduckgo)\/([-\w\.]+)/i, /(heytap|ovi)browser\/([\d\.]+)/i, /(weibo)__([\d\.]+)/i], [f, y], [/(?:\buc? ?browser|(?:juc.+)ucweb)[\/ ]?([\w\.]+)/i], [y, [f, "UC" + C]], [/microm.+\bqbcore\/([\w\.]+)/i, /\bqbcore\/([\w\.]+).+microm/i], [y, [f, "WeChat(Win) Desktop"]], [/micromessenger\/([\w\.]+)/i], [y, [f, "WeChat"]], [/konqueror\/([\w\.]+)/i], [y, [f, "Konqueror"]], [/trident.+rv[: ]([\w\.]{1,9})\b.+like gecko/i], [y, [f, "IE"]], [/ya(?:search)?browser\/([\w\.]+)/i], [y, [f, "Yandex"]], [/(avast|avg)\/([\w\.]+)/i], [[f, /(.+)/, "$1 Secure " + C], y], [/\bfocus\/([\w\.]+)/i], [y, [f, R + " Focus"]], [/\bopt\/([\w\.]+)/i], [y, [f, D + " Touch"]], [/coc_coc\w+\/([\w\.]+)/i], [y, [f, "Coc Coc"]], [/dolfin\/([\w\.]+)/i], [y, [f, "Dolphin"]], [/coast\/([\w\.]+)/i], [y, [f, D + " Coast"]], [/miuibrowser\/([\w\.]+)/i], [y, [f, "MIUI " + C]], [/fxios\/([-\w\.]+)/i], [y, [f, R]], [/\bqihu|(qi?ho?o?|360)browser/i], [[f, "360 " + C]], [/(oculus|samsung|sailfish|huawei)browser\/([\w\.]+)/i], [[f, /(.+)/, "$1 " + C], y], [/(comodo_dragon)\/([\w\.]+)/i], [[f, /_/g, " "], y], [/(electron)\/([\w\.]+) safari/i, /(tesla)(?: qtcarbrowser|\/(20\d\d\.[-\w\.]+))/i, /m?(qqbrowser|baiduboxapp|2345Explorer)[\/ ]?([\w\.]+)/i], [f, y], [/(metasr)[\/ ]?([\w\.]+)/i, /(lbbrowser)/i, /\[(linkedin)app\]/i], [f], [/((?:fban\/fbios|fb_iab\/fb4a)(?!.+fbav)|;fbav\/([\w\.]+);)/i], [[f, V], y], [/(kakao(?:talk|story))[\/ ]([\w\.]+)/i, /(naver)\(.*?(\d+\.[\w\.]+).*\)/i, /safari (line)\/([\w\.]+)/i, /\b(line)\/([\w\.]+)\/iab/i, /(chromium|instagram)[\/ ]([-\w\.]+)/i], [f, y], [/\bgsa\/([\w\.]+) .*safari\//i], [y, [f, "GSA"]], [/musical_ly(?:.+app_?version\/|_)([\w\.]+)/i], [y, [f, "TikTok"]], [/headlesschrome(?:\/([\w\.]+)| )/i], [y, [f, O + " Headless"]], [/ wv\).+(chrome)\/([\w\.]+)/i], [[f, O + " WebView"], y], [/droid.+ version\/([\w\.]+)\b.+(?:mobile safari|safari)/i], [y, [f, "Android " + C]], [/(chrome|omniweb|arora|[tizenoka]{5} ?browser)\/v?([\w\.]+)/i], [f, y], [/version\/([\w\.\,]+) .*mobile\/\w+ (safari)/i], [y, [f, "Mobile Safari"]], [/version\/([\w(\.|\,)]+) .*(mobile ?safari|safari)/i], [y, f], [/webkit.+?(mobile ?safari|safari)(\/[\w\.]+)/i], [f, [y, X, { "1.0": "/8", 1.2: "/1", 1.3: "/3", "2.0": "/412", "2.0.2": "/416", "2.0.3": "/417", "2.0.4": "/419", "?": "/" }]], [/(webkit|khtml)\/([\w\.]+)/i], [f, y], [/(navigator|netscape\d?)\/([-\w\.]+)/i], [[f, "Netscape"], y], [/mobile vr; rv:([\w\.]+)\).+firefox/i], [y, [f, R + " Reality"]], [/ekiohf.+(flow)\/([\w\.]+)/i, /(swiftfox)/i, /(icedragon|iceweasel|camino|chimera|fennec|maemo browser|minimo|conkeror|klar)[\/ ]?([\w\.\+]+)/i, /(seamonkey|k-meleon|icecat|iceape|firebird|phoenix|palemoon|basilisk|waterfox)\/([-\w\.]+)$/i, /(firefox)\/([\w\.]+)/i, /(mozilla)\/([\w\.]+) .+rv\:.+gecko\/\d+/i, /(polaris|lynx|dillo|icab|doris|amaya|w3m|netsurf|sleipnir|obigo|mosaic|(?:go|ice|up)[\. ]?browser)[-\/ ]?v?([\w\.]+)/i, /(links) \(([\w\.]+)/i, /panasonic;(viera)/i], [f, y], [/(cobalt)\/([\w\.]+)/i], [f, [y, /master.|lts./, ""]]], cpu: [[/(?:(amd|x(?:(?:86|64)[-_])?|wow|win)64)[;\)]/i], [[w, "amd64"]], [/(ia32(?=;))/i], [[w, G]], [/((?:i[346]|x)86)[;\)]/i], [[w, "ia32"]], [/\b(aarch64|arm(v?8e?l?|_?64))\b/i], [[w, "arm64"]], [/\b(arm(?:v[67])?ht?n?[fl]p?)\b/i], [[w, "armhf"]], [/windows (ce|mobile); ppc;/i], [[w, "arm"]], [/((?:ppc|powerpc)(?:64)?)(?: mac|;|\))/i], [[w, /ower/, "", G]], [/(sun4\w)[;\)]/i], [[w, "sparc"]], [/((?:avr32|ia64(?=;))|68k(?=\))|\barm(?=v(?:[1-7]|[5-7]1)l?|;|eabi)|(?=atmel )avr|(?:irix|mips|sparc)(?:64)?\b|pa-risc)/i], [[w, G]]], device: [[/\b(sch-i[89]0\d|shw-m380s|sm-[ptx]\w{2,4}|gt-[pn]\d{2,4}|sgh-t8[56]9|nexus 10)/i], [h, [m, M], [g, v]], [/\b((?:s[cgp]h|gt|sm)-\w+|sc[g-]?[\d]+a?|galaxy nexus)/i, /samsung[- ]([-\w]+)/i, /sec-(sgh\w+)/i], [h, [m, M], [g, _]], [/(?:\/|\()(ip(?:hone|od)[\w, ]*)(?:\/|;)/i], [h, [m, x], [g, _]], [/\((ipad);[-\w\),; ]+apple/i, /applecoremedia\/[\w\.]+ \((ipad)/i, /\b(ipad)\d\d?,\d\d?[;\]].+ios/i], [h, [m, x], [g, v]], [/(macintosh);/i], [h, [m, x]], [/\b(sh-?[altvz]?\d\d[a-ekm]?)/i], [h, [m, j], [g, _]], [/\b((?:ag[rs][23]?|bah2?|sht?|btv)-a?[lw]\d{2})\b(?!.+d\/s)/i], [h, [m, N], [g, v]], [/(?:huawei|honor)([-\w ]+)[;\)]/i, /\b(nexus 6p|\w{2,4}e?-[atu]?[ln][\dx][012359c][adn]?)\b(?!.+d\/s)/i], [h, [m, N], [g, _]], [/\b(poco[\w ]+)(?: bui|\))/i, /\b; (\w+) build\/hm\1/i, /\b(hm[-_ ]?note?[_ ]?(?:\d\w)?) bui/i, /\b(redmi[\-_ ]?(?:note|k)?[\w_ ]+)(?: bui|\))/i, /\b(mi[-_ ]?(?:a\d|one|one[_ ]plus|note lte|max|cc)?[_ ]?(?:\d?\w?)[_ ]?(?:plus|se|lite)?)(?: bui|\))/i], [[h, /_/g, " "], [m, q], [g, _]], [/\b(mi[-_ ]?(?:pad)(?:[\w_ ]+))(?: bui|\))/i], [[h, /_/g, " "], [m, q], [g, v]], [/; (\w+) bui.+ oppo/i, /\b(cph[12]\d{3}|p(?:af|c[al]|d\w|e[ar])[mt]\d0|x9007|a101op)\b/i], [h, [m, "OPPO"], [g, _]], [/vivo (\w+)(?: bui|\))/i, /\b(v[12]\d{3}\w?[at])(?: bui|;)/i], [h, [m, "Vivo"], [g, _]], [/\b(rmx[12]\d{3})(?: bui|;|\))/i], [h, [m, "Realme"], [g, _]], [/\b(milestone|droid(?:[2-4x]| (?:bionic|x2|pro|razr))?:?( 4g)?)\b[\w ]+build\//i, /\bmot(?:orola)?[- ](\w*)/i, /((?:moto[\w\(\) ]+|xt\d{3,4}|nexus 6)(?= bui|\)))/i], [h, [m, U], [g, _]], [/\b(mz60\d|xoom[2 ]{0,2}) build\//i], [h, [m, U], [g, v]], [/((?=lg)?[vl]k\-?\d{3}) bui| 3\.[-\w; ]{10}lg?-([06cv9]{3,4})/i], [h, [m, "LG"], [g, v]], [/(lm(?:-?f100[nv]?|-[\w\.]+)(?= bui|\))|nexus [45])/i, /\blg[-e;\/ ]+((?!browser|netcast|android tv)\w+)/i, /\blg-?([\d\w]+) bui/i], [h, [m, "LG"], [g, _]], [/(ideatab[-\w ]+)/i, /lenovo ?(s[56]000[-\w]+|tab(?:[\w ]+)|yt[-\d\w]{6}|tb[-\d\w]{6})/i], [h, [m, "Lenovo"], [g, v]], [/(?:maemo|nokia).*(n900|lumia \d+)/i, /nokia[-_ ]?([-\w\.]*)/i], [[h, /_/g, " "], [m, "Nokia"], [g, _]], [/(pixel c)\b/i], [h, [m, I], [g, v]], [/droid.+; (pixel[\daxl ]{0,6})(?: bui|\))/i], [h, [m, I], [g, _]], [/droid.+ (a?\d[0-2]{2}so|[c-g]\d{4}|so[-gl]\w+|xq-a\w[4-7][12])(?= bui|\).+chrome\/(?![1-6]{0,1}\d\.))/i], [h, [m, L], [g, _]], [/sony tablet [ps]/i, /\b(?:sony)?sgp\w+(?: bui|\))/i], [[h, "Xperia Tablet"], [m, L], [g, v]], [/ (kb2005|in20[12]5|be20[12][59])\b/i, /(?:one)?(?:plus)? (a\d0\d\d)(?: b|\))/i], [h, [m, "OnePlus"], [g, _]], [/(alexa)webm/i, /(kf[a-z]{2}wi|aeo[c-r]{2})( bui|\))/i, /(kf[a-z]+)( bui|\)).+silk\//i], [h, [m, k], [g, v]], [/((?:sd|kf)[0349hijorstuw]+)( bui|\)).+silk\//i], [[h, /(.+)/g, "Fire Phone $1"], [m, k], [g, _]], [/(playbook);[-\w\),; ]+(rim)/i], [h, m, [g, v]], [/\b((?:bb[a-f]|st[hv])100-\d)/i, /\(bb10; (\w+)/i], [h, [m, T], [g, _]], [/(?:\b|asus_)(transfo[prime ]{4,10} \w+|eeepc|slider \w+|nexus 7|padfone|p00[cj])/i], [h, [m, P], [g, v]], [/ (z[bes]6[027][012][km][ls]|zenfone \d\w?)\b/i], [h, [m, P], [g, _]], [/(nexus 9)/i], [h, [m, "HTC"], [g, v]], [/(htc)[-;_ ]{1,2}([\w ]+(?=\)| bui)|\w+)/i, /(zte)[- ]([\w ]+?)(?: bui|\/|\))/i, /(alcatel|geeksphone|nexian|panasonic(?!(?:;|\.))|sony(?!-bra))[-_ ]?([-\w]*)/i], [m, [h, /_/g, " "], [g, _]], [/droid.+; ([ab][1-7]-?[0178a]\d\d?)/i], [h, [m, "Acer"], [g, v]], [/droid.+; (m[1-5] note) bui/i, /\bmz-([-\w]{2,})/i], [h, [m, "Meizu"], [g, _]], [/(blackberry|benq|palm(?=\-)|sonyericsson|acer|asus|dell|meizu|motorola|polytron)[-_ ]?([-\w]*)/i, /(hp) ([\w ]+\w)/i, /(asus)-?(\w+)/i, /(microsoft); (lumia[\w ]+)/i, /(lenovo)[-_ ]?([-\w]+)/i, /(jolla)/i, /(oppo) ?([\w ]+) bui/i], [m, h, [g, _]], [/(kobo)\s(ereader|touch)/i, /(archos) (gamepad2?)/i, /(hp).+(touchpad(?!.+tablet)|tablet)/i, /(kindle)\/([\w\.]+)/i, /(nook)[\w ]+build\/(\w+)/i, /(dell) (strea[kpr\d ]*[\dko])/i, /(le[- ]+pan)[- ]+(\w{1,9}) bui/i, /(trinity)[- ]*(t\d{3}) bui/i, /(gigaset)[- ]+(q\w{1,9}) bui/i, /(vodafone) ([\w ]+)(?:\)| bui)/i], [m, h, [g, v]], [/(surface duo)/i], [h, [m, $], [g, v]], [/droid [\d\.]+; (fp\du?)(?: b|\))/i], [h, [m, "Fairphone"], [g, _]], [/(u304aa)/i], [h, [m, "AT&T"], [g, _]], [/\bsie-(\w*)/i], [h, [m, "Siemens"], [g, _]], [/\b(rct\w+) b/i], [h, [m, "RCA"], [g, v]], [/\b(venue[\d ]{2,7}) b/i], [h, [m, "Dell"], [g, v]], [/\b(q(?:mv|ta)\w+) b/i], [h, [m, "Verizon"], [g, v]], [/\b(?:barnes[& ]+noble |bn[rt])([\w\+ ]*) b/i], [h, [m, "Barnes & Noble"], [g, v]], [/\b(tm\d{3}\w+) b/i], [h, [m, "NuVision"], [g, v]], [/\b(k88) b/i], [h, [m, "ZTE"], [g, v]], [/\b(nx\d{3}j) b/i], [h, [m, "ZTE"], [g, _]], [/\b(gen\d{3}) b.+49h/i], [h, [m, "Swiss"], [g, _]], [/\b(zur\d{3}) b/i], [h, [m, "Swiss"], [g, v]], [/\b((zeki)?tb.*\b) b/i], [h, [m, "Zeki"], [g, v]], [/\b([yr]\d{2}) b/i, /\b(dragon[- ]+touch |dt)(\w{5}) b/i], [[m, "Dragon Touch"], h, [g, v]], [/\b(ns-?\w{0,9}) b/i], [h, [m, "Insignia"], [g, v]], [/\b((nxa|next)-?\w{0,9}) b/i], [h, [m, "NextBook"], [g, v]], [/\b(xtreme\_)?(v(1[045]|2[015]|[3469]0|7[05])) b/i], [[m, "Voice"], h, [g, _]], [/\b(lvtel\-)?(v1[12]) b/i], [[m, "LvTel"], h, [g, _]], [/\b(ph-1) /i], [h, [m, "Essential"], [g, _]], [/\b(v(100md|700na|7011|917g).*\b) b/i], [h, [m, "Envizen"], [g, v]], [/\b(trio[-\w\. ]+) b/i], [h, [m, "MachSpeed"], [g, v]], [/\btu_(1491) b/i], [h, [m, "Rotor"], [g, v]], [/(shield[\w ]+) b/i], [h, [m, "Nvidia"], [g, v]], [/(sprint) (\w+)/i], [m, h, [g, _]], [/(kin\.[onetw]{3})/i], [[h, /\./g, " "], [m, $], [g, _]], [/droid.+; (cc6666?|et5[16]|mc[239][23]x?|vc8[03]x?)\)/i], [h, [m, H], [g, v]], [/droid.+; (ec30|ps20|tc[2-8]\d[kx])\)/i], [h, [m, H], [g, _]], [/smart-tv.+(samsung)/i], [m, [g, S]], [/hbbtv.+maple;(\d+)/i], [[h, /^/, "SmartTV"], [m, M], [g, S]], [/(nux; netcast.+smarttv|lg (netcast\.tv-201\d|android tv))/i], [[m, "LG"], [g, S]], [/(apple) ?tv/i], [m, [h, x + " TV"], [g, S]], [/crkey/i], [[h, O + "cast"], [m, I], [g, S]], [/droid.+aft(\w)( bui|\))/i], [h, [m, k], [g, S]], [/\(dtv[\);].+(aquos)/i, /(aquos-tv[\w ]+)\)/i], [h, [m, j], [g, S]], [/(bravia[\w ]+)( bui|\))/i], [h, [m, L], [g, S]], [/(mitv-\w{5}) bui/i], [h, [m, q], [g, S]], [/Hbbtv.*(technisat) (.*);/i], [m, h, [g, S]], [/\b(roku)[\dx]*[\)\/]((?:dvp-)?[\d\.]*)/i, /hbbtv\/\d+\.\d+\.\d+ +\([\w\+ ]*; *([\w\d][^;]*);([^;]*)/i], [[m, z], [h, z], [g, S]], [/\b(android tv|smart[- ]?tv|opera tv|tv; rv:)\b/i], [[g, S]], [/(ouya)/i, /(nintendo) ([wids3utch]+)/i], [m, h, [g, b]], [/droid.+; (shield) bui/i], [h, [m, "Nvidia"], [g, b]], [/(playstation [345portablevi]+)/i], [h, [m, L], [g, b]], [/\b(xbox(?: one)?(?!; xbox))[\); ]/i], [h, [m, $], [g, b]], [/((pebble))app/i], [m, h, [g, E]], [/(watch)(?: ?os[,\/]|\d,\d\/)[\d\.]+/i], [h, [m, x], [g, E]], [/droid.+; (glass) \d/i], [h, [m, I], [g, E]], [/droid.+; (wt63?0{2,3})\)/i], [h, [m, H], [g, E]], [/(quest( 2| pro)?)/i], [h, [m, V], [g, E]], [/(tesla)(?: qtcarbrowser|\/[-\w\.]+)/i], [m, [g, A]], [/(aeobc)\b/i], [h, [m, k], [g, A]], [/droid .+?; ([^;]+?)(?: bui|\) applew).+? mobile safari/i], [h, [g, _]], [/droid .+?; ([^;]+?)(?: bui|\) applew).+?(?! mobile) safari/i], [h, [g, v]], [/\b((tablet|tab)[;\/]|focus\/\d(?!.+mobile))/i], [[g, v]], [/(phone|mobile(?:[;\/]| [ \w\/\.]*safari)|pda(?=.+windows ce))/i], [[g, _]], [/(android[-\w\. ]{0,9});.+buil/i], [h, [m, "Generic"]]], engine: [[/windows.+ edge\/([\w\.]+)/i], [y, [f, "EdgeHTML"]], [/webkit\/537\.36.+chrome\/(?!27)([\w\.]+)/i], [y, [f, "Blink"]], [/(presto)\/([\w\.]+)/i, /(webkit|trident|netfront|netsurf|amaya|lynx|w3m|goanna)\/([\w\.]+)/i, /ekioh(flow)\/([\w\.]+)/i, /(khtml|tasman|links)[\/ ]\(?([\w\.]+)/i, /(icab)[\/ ]([23]\.[\d\.]+)/i, /\b(libweb)/i], [f, y], [/rv\:([\w\.]{1,9})\b.+(gecko)/i], [y, f]], os: [[/microsoft (windows) (vista|xp)/i], [f, y], [/(windows) nt 6\.2; (arm)/i, /(windows (?:phone(?: os)?|mobile))[\/ ]?([\d\.\w ]*)/i, /(windows)[\/ ]?([ntce\d\. ]+\w)(?!.+xbox)/i], [f, [y, X, Y]], [/(win(?=3|9|n)|win 9x )([nt\d\.]+)/i], [[f, "Windows"], [y, X, Y]], [/ip[honead]{2,4}\b(?:.*os ([\w]+) like mac|; opera)/i, /ios;fbsv\/([\d\.]+)/i, /cfnetwork\/.+darwin/i], [[y, /_/g, "."], [f, "iOS"]], [/(mac os x) ?([\w\. ]*)/i, /(macintosh|mac_powerpc\b)(?!.+haiku)/i], [[f, W], [y, /_/g, "."]], [/droid ([\w\.]+)\b.+(android[- ]x86|harmonyos)/i], [y, f], [/(android|webos|qnx|bada|rim tablet os|maemo|meego|sailfish)[-\/ ]?([\w\.]*)/i, /(blackberry)\w*\/([\w\.]*)/i, /(tizen|kaios)[\/ ]([\w\.]+)/i, /\((series40);/i], [f, y], [/\(bb(10);/i], [y, [f, T]], [/(?:symbian ?os|symbos|s60(?=;)|series60)[-\/ ]?([\w\.]*)/i], [y, [f, "Symbian"]], [/mozilla\/[\d\.]+ \((?:mobile|tablet|tv|mobile; [\w ]+); rv:.+ gecko\/([\w\.]+)/i], [y, [f, R + " OS"]], [/web0s;.+rt(tv)/i, /\b(?:hp)?wos(?:browser)?\/([\w\.]+)/i], [y, [f, "webOS"]], [/watch(?: ?os[,\/]|\d,\d\/)([\d\.]+)/i], [y, [f, "watchOS"]], [/crkey\/([\d\.]+)/i], [y, [f, O + "cast"]], [/(cros) [\w]+(?:\)| ([\w\.]+)\b)/i], [[f, F], y], [/panasonic;(viera)/i, /(netrange)mmh/i, /(nettv)\/(\d+\.[\w\.]+)/i, /(nintendo|playstation) ([wids345portablevuch]+)/i, /(xbox); +xbox ([^\);]+)/i, /\b(joli|palm)\b ?(?:os)?\/?([\w\.]*)/i, /(mint)[\/\(\) ]?(\w*)/i, /(mageia|vectorlinux)[; ]/i, /([kxln]?ubuntu|debian|suse|opensuse|gentoo|arch(?= linux)|slackware|fedora|mandriva|centos|pclinuxos|red ?hat|zenwalk|linpus|raspbian|plan 9|minix|risc os|contiki|deepin|manjaro|elementary os|sabayon|linspire)(?: gnu\/linux)?(?: enterprise)?(?:[- ]linux)?(?:-gnu)?[-\/ ]?(?!chrom|package)([-\w\.]*)/i, /(hurd|linux) ?([\w\.]*)/i, /(gnu) ?([\w\.]*)/i, /\b([-frentopcghs]{0,5}bsd|dragonfly)[\/ ]?(?!amd|[ix346]{1,2}86)([\w\.]*)/i, /(haiku) (\w+)/i], [f, y], [/(sunos) ?([\w\.\d]*)/i], [[f, "Solaris"], y], [/((?:open)?solaris)[-\/ ]?([\w\.]*)/i, /(aix) ((\d)(?=\.|\)| )[\w\.])*/i, /\b(beos|os\/2|amigaos|morphos|openvms|fuchsia|hp-ux|serenityos)/i, /(unix) ?([\w\.]*)/i], [f, y]] }, ee = function(e2, t2) {
              if (typeof e2 === u && (t2 = e2, e2 = s2), !(this instanceof ee)) return new ee(e2, t2).getResult();
              var r2 = typeof o2 !== c && o2.navigator ? o2.navigator : s2, n2 = e2 || (r2 && r2.userAgent ? r2.userAgent : ""), i3 = r2 && r2.userAgentData ? r2.userAgentData : s2, a3 = t2 ? B(Z, t2) : Z, b2 = r2 && r2.userAgent == n2;
              return this.getBrowser = function() {
                var e3, t3 = {};
                return t3[f] = s2, t3[y] = s2, Q.call(t3, n2, a3.browser), t3[p] = typeof (e3 = t3[y]) === d ? e3.replace(/[^\d\.]/g, "").split(".")[0] : s2, b2 && r2 && r2.brave && typeof r2.brave.isBrave == l && (t3[f] = "Brave"), t3;
              }, this.getCPU = function() {
                var e3 = {};
                return e3[w] = s2, Q.call(e3, n2, a3.cpu), e3;
              }, this.getDevice = function() {
                var e3 = {};
                return e3[m] = s2, e3[h] = s2, e3[g] = s2, Q.call(e3, n2, a3.device), b2 && !e3[g] && i3 && i3.mobile && (e3[g] = _), b2 && "Macintosh" == e3[h] && r2 && typeof r2.standalone !== c && r2.maxTouchPoints && r2.maxTouchPoints > 2 && (e3[h] = "iPad", e3[g] = v), e3;
              }, this.getEngine = function() {
                var e3 = {};
                return e3[f] = s2, e3[y] = s2, Q.call(e3, n2, a3.engine), e3;
              }, this.getOS = function() {
                var e3 = {};
                return e3[f] = s2, e3[y] = s2, Q.call(e3, n2, a3.os), b2 && !e3[f] && i3 && "Unknown" != i3.platform && (e3[f] = i3.platform.replace(/chrome os/i, F).replace(/macos/i, W)), e3;
              }, this.getResult = function() {
                return { ua: this.getUA(), browser: this.getBrowser(), engine: this.getEngine(), os: this.getOS(), device: this.getDevice(), cpu: this.getCPU() };
              }, this.getUA = function() {
                return n2;
              }, this.setUA = function(e3) {
                return n2 = typeof e3 === d && e3.length > 350 ? z(e3, 350) : e3, this;
              }, this.setUA(n2), this;
            };
            ee.VERSION = "1.0.35", ee.BROWSER = K([f, y, p]), ee.CPU = K([w]), ee.DEVICE = K([h, m, g, b, _, S, v, E, A]), ee.ENGINE = ee.OS = K([f, y]), typeof a2 !== c ? (i2.exports && (a2 = i2.exports = ee), a2.UAParser = ee) : r.amdO ? void 0 !== (n = function() {
              return ee;
            }.call(t, r, t, e)) && (e.exports = n) : typeof o2 !== c && (o2.UAParser = ee);
            var et = typeof o2 !== c && (o2.jQuery || o2.Zepto);
            if (et && !et.ua) {
              var er = new ee();
              et.ua = er.getResult(), et.ua.get = function() {
                return er.getUA();
              }, et.ua.set = function(e2) {
                er.setUA(e2);
                var t2 = er.getResult();
                for (var r2 in t2) et.ua[r2] = t2[r2];
              };
            }
          }("object" == typeof window ? window : this);
        } }, a = {};
        function o(e2) {
          var t2 = a[e2];
          if (void 0 !== t2) return t2.exports;
          var r2 = a[e2] = { exports: {} }, n2 = true;
          try {
            i[e2].call(r2.exports, r2, r2.exports, o), n2 = false;
          } finally {
            n2 && delete a[e2];
          }
          return r2.exports;
        }
        o.ab = "//";
        var s = o(226);
        e.exports = s;
      })();
    }, 912: (e, t, r) => {
      "use strict";
      r.r(t), r.d(t, { bailoutToClientRendering: () => a });
      class n extends Error {
        constructor(e2) {
          super("Bail out to client-side rendering: " + e2), this.reason = e2, this.digest = "BAILOUT_TO_CLIENT_SIDE_RENDERING";
        }
      }
      var i = r(452);
      function a(e2) {
        let t2 = i.A.getStore();
        if ((null == t2 || !t2.forceStatic) && (null == t2 ? void 0 : t2.isStaticGeneration)) throw new n(e2);
      }
    }, 452: (e, t, r) => {
      "use strict";
      r.d(t, { A: () => n });
      let n = (0, r(228).P)();
    }, 488: (e, t, r) => {
      "use strict";
      Object.defineProperty(t, "__esModule", { value: true }), function(e2, t2) {
        for (var r2 in t2) Object.defineProperty(e2, r2, { enumerable: true, get: t2[r2] });
      }(t, { getTestReqInfo: function() {
        return o;
      }, withRequest: function() {
        return a;
      } });
      let n = new (r(67)).AsyncLocalStorage();
      function i(e2, t2) {
        let r2 = t2.header(e2, "next-test-proxy-port");
        if (r2) return { url: t2.url(e2), proxyPort: Number(r2), testData: t2.header(e2, "next-test-data") || "" };
      }
      function a(e2, t2, r2) {
        let a2 = i(e2, t2);
        return a2 ? n.run(a2, r2) : r2();
      }
      function o(e2, t2) {
        return n.getStore() || (e2 && t2 ? i(e2, t2) : void 0);
      }
    }, 375: (e, t, r) => {
      "use strict";
      var n = r(195).Buffer;
      Object.defineProperty(t, "__esModule", { value: true }), function(e2, t2) {
        for (var r2 in t2) Object.defineProperty(e2, r2, { enumerable: true, get: t2[r2] });
      }(t, { handleFetch: function() {
        return s;
      }, interceptFetch: function() {
        return l;
      }, reader: function() {
        return a;
      } });
      let i = r(488), a = { url: (e2) => e2.url, header: (e2, t2) => e2.headers.get(t2) };
      async function o(e2, t2) {
        let { url: r2, method: i2, headers: a2, body: o2, cache: s2, credentials: l2, integrity: c, mode: u, redirect: d, referrer: p, referrerPolicy: h } = t2;
        return { testData: e2, api: "fetch", request: { url: r2, method: i2, headers: [...Array.from(a2), ["next-test-stack", function() {
          let e3 = (Error().stack ?? "").split("\n");
          for (let t3 = 1; t3 < e3.length; t3++) if (e3[t3].length > 0) {
            e3 = e3.slice(t3);
            break;
          }
          return (e3 = (e3 = (e3 = e3.filter((e4) => !e4.includes("/next/dist/"))).slice(0, 5)).map((e4) => e4.replace("webpack-internal:///(rsc)/", "").trim())).join("    ");
        }()]], body: o2 ? n.from(await t2.arrayBuffer()).toString("base64") : null, cache: s2, credentials: l2, integrity: c, mode: u, redirect: d, referrer: p, referrerPolicy: h } };
      }
      async function s(e2, t2) {
        let r2 = (0, i.getTestReqInfo)(t2, a);
        if (!r2) return e2(t2);
        let { testData: s2, proxyPort: l2 } = r2, c = await o(s2, t2), u = await e2(`http://localhost:${l2}`, { method: "POST", body: JSON.stringify(c), next: { internal: true } });
        if (!u.ok) throw Error(`Proxy request failed: ${u.status}`);
        let d = await u.json(), { api: p } = d;
        switch (p) {
          case "continue":
            return e2(t2);
          case "abort":
          case "unhandled":
            throw Error(`Proxy request aborted [${t2.method} ${t2.url}]`);
        }
        return function(e3) {
          let { status: t3, headers: r3, body: i2 } = e3.response;
          return new Response(i2 ? n.from(i2, "base64") : null, { status: t3, headers: new Headers(r3) });
        }(d);
      }
      function l(e2) {
        return r.g.fetch = function(t2, r2) {
          var n2;
          return (null == r2 ? void 0 : null == (n2 = r2.next) ? void 0 : n2.internal) ? e2(t2, r2) : s(e2, new Request(t2, r2));
        }, () => {
          r.g.fetch = e2;
        };
      }
    }, 177: (e, t, r) => {
      "use strict";
      Object.defineProperty(t, "__esModule", { value: true }), function(e2, t2) {
        for (var r2 in t2) Object.defineProperty(e2, r2, { enumerable: true, get: t2[r2] });
      }(t, { interceptTestApis: function() {
        return a;
      }, wrapRequestHandler: function() {
        return o;
      } });
      let n = r(488), i = r(375);
      function a() {
        return (0, i.interceptFetch)(r.g.fetch);
      }
      function o(e2) {
        return (t2, r2) => (0, n.withRequest)(t2, i.reader, () => e2(t2, r2));
      }
    }, 835: (e, t) => {
      "use strict";
      var r = Symbol.for("react.element"), n = Symbol.for("react.portal"), i = Symbol.for("react.fragment"), a = Symbol.for("react.strict_mode"), o = Symbol.for("react.profiler"), s = Symbol.for("react.provider"), l = Symbol.for("react.context"), c = Symbol.for("react.forward_ref"), u = Symbol.for("react.suspense"), d = Symbol.for("react.memo"), p = Symbol.for("react.lazy"), h = Symbol.iterator, f = { isMounted: function() {
        return false;
      }, enqueueForceUpdate: function() {
      }, enqueueReplaceState: function() {
      }, enqueueSetState: function() {
      } }, g = Object.assign, m = {};
      function y(e2, t2, r2) {
        this.props = e2, this.context = t2, this.refs = m, this.updater = r2 || f;
      }
      function w() {
      }
      function b(e2, t2, r2) {
        this.props = e2, this.context = t2, this.refs = m, this.updater = r2 || f;
      }
      y.prototype.isReactComponent = {}, y.prototype.setState = function(e2, t2) {
        if ("object" != typeof e2 && "function" != typeof e2 && null != e2) throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");
        this.updater.enqueueSetState(this, e2, t2, "setState");
      }, y.prototype.forceUpdate = function(e2) {
        this.updater.enqueueForceUpdate(this, e2, "forceUpdate");
      }, w.prototype = y.prototype;
      var _ = b.prototype = new w();
      _.constructor = b, g(_, y.prototype), _.isPureReactComponent = true;
      var v = Array.isArray, S = Object.prototype.hasOwnProperty, E = { current: null }, A = { key: true, ref: true, __self: true, __source: true };
      function k(e2, t2, n2) {
        var i2, a2 = {}, o2 = null, s2 = null;
        if (null != t2) for (i2 in void 0 !== t2.ref && (s2 = t2.ref), void 0 !== t2.key && (o2 = "" + t2.key), t2) S.call(t2, i2) && !A.hasOwnProperty(i2) && (a2[i2] = t2[i2]);
        var l2 = arguments.length - 2;
        if (1 === l2) a2.children = n2;
        else if (1 < l2) {
          for (var c2 = Array(l2), u2 = 0; u2 < l2; u2++) c2[u2] = arguments[u2 + 2];
          a2.children = c2;
        }
        if (e2 && e2.defaultProps) for (i2 in l2 = e2.defaultProps) void 0 === a2[i2] && (a2[i2] = l2[i2]);
        return { $$typeof: r, type: e2, key: o2, ref: s2, props: a2, _owner: E.current };
      }
      function x(e2) {
        return "object" == typeof e2 && null !== e2 && e2.$$typeof === r;
      }
      var P = /\/+/g;
      function T(e2, t2) {
        var r2, n2;
        return "object" == typeof e2 && null !== e2 && null != e2.key ? (r2 = "" + e2.key, n2 = { "=": "=0", ":": "=2" }, "$" + r2.replace(/[=:]/g, function(e3) {
          return n2[e3];
        })) : t2.toString(36);
      }
      function C(e2, t2, i2) {
        if (null == e2) return e2;
        var a2 = [], o2 = 0;
        return !function e3(t3, i3, a3, o3, s2) {
          var l2, c2, u2, d2 = typeof t3;
          ("undefined" === d2 || "boolean" === d2) && (t3 = null);
          var p2 = false;
          if (null === t3) p2 = true;
          else switch (d2) {
            case "string":
            case "number":
              p2 = true;
              break;
            case "object":
              switch (t3.$$typeof) {
                case r:
                case n:
                  p2 = true;
              }
          }
          if (p2) return s2 = s2(p2 = t3), t3 = "" === o3 ? "." + T(p2, 0) : o3, v(s2) ? (a3 = "", null != t3 && (a3 = t3.replace(P, "$&/") + "/"), e3(s2, i3, a3, "", function(e4) {
            return e4;
          })) : null != s2 && (x(s2) && (l2 = s2, c2 = a3 + (!s2.key || p2 && p2.key === s2.key ? "" : ("" + s2.key).replace(P, "$&/") + "/") + t3, s2 = { $$typeof: r, type: l2.type, key: c2, ref: l2.ref, props: l2.props, _owner: l2._owner }), i3.push(s2)), 1;
          if (p2 = 0, o3 = "" === o3 ? "." : o3 + ":", v(t3)) for (var f2 = 0; f2 < t3.length; f2++) {
            var g2 = o3 + T(d2 = t3[f2], f2);
            p2 += e3(d2, i3, a3, g2, s2);
          }
          else if ("function" == typeof (g2 = null === (u2 = t3) || "object" != typeof u2 ? null : "function" == typeof (u2 = h && u2[h] || u2["@@iterator"]) ? u2 : null)) for (t3 = g2.call(t3), f2 = 0; !(d2 = t3.next()).done; ) g2 = o3 + T(d2 = d2.value, f2++), p2 += e3(d2, i3, a3, g2, s2);
          else if ("object" === d2) throw Error("Objects are not valid as a React child (found: " + ("[object Object]" === (i3 = String(t3)) ? "object with keys {" + Object.keys(t3).join(", ") + "}" : i3) + "). If you meant to render a collection of children, use an array instead.");
          return p2;
        }(e2, a2, "", "", function(e3) {
          return t2.call(i2, e3, o2++);
        }), a2;
      }
      function O(e2) {
        if (-1 === e2._status) {
          var t2 = e2._result;
          (t2 = t2()).then(function(t3) {
            (0 === e2._status || -1 === e2._status) && (e2._status = 1, e2._result = t3);
          }, function(t3) {
            (0 === e2._status || -1 === e2._status) && (e2._status = 2, e2._result = t3);
          }), -1 === e2._status && (e2._status = 0, e2._result = t2);
        }
        if (1 === e2._status) return e2._result.default;
        throw e2._result;
      }
      var R = { current: null }, I = { transition: null };
      function N() {
        throw Error("act(...) is not supported in production builds of React.");
      }
      t.Children = { map: C, forEach: function(e2, t2, r2) {
        C(e2, function() {
          t2.apply(this, arguments);
        }, r2);
      }, count: function(e2) {
        var t2 = 0;
        return C(e2, function() {
          t2++;
        }), t2;
      }, toArray: function(e2) {
        return C(e2, function(e3) {
          return e3;
        }) || [];
      }, only: function(e2) {
        if (!x(e2)) throw Error("React.Children.only expected to receive a single React element child.");
        return e2;
      } }, t.Component = y, t.Fragment = i, t.Profiler = o, t.PureComponent = b, t.StrictMode = a, t.Suspense = u, t.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = { ReactCurrentDispatcher: R, ReactCurrentBatchConfig: I, ReactCurrentOwner: E }, t.act = N, t.cloneElement = function(e2, t2, n2) {
        if (null == e2) throw Error("React.cloneElement(...): The argument must be a React element, but you passed " + e2 + ".");
        var i2 = g({}, e2.props), a2 = e2.key, o2 = e2.ref, s2 = e2._owner;
        if (null != t2) {
          if (void 0 !== t2.ref && (o2 = t2.ref, s2 = E.current), void 0 !== t2.key && (a2 = "" + t2.key), e2.type && e2.type.defaultProps) var l2 = e2.type.defaultProps;
          for (c2 in t2) S.call(t2, c2) && !A.hasOwnProperty(c2) && (i2[c2] = void 0 === t2[c2] && void 0 !== l2 ? l2[c2] : t2[c2]);
        }
        var c2 = arguments.length - 2;
        if (1 === c2) i2.children = n2;
        else if (1 < c2) {
          l2 = Array(c2);
          for (var u2 = 0; u2 < c2; u2++) l2[u2] = arguments[u2 + 2];
          i2.children = l2;
        }
        return { $$typeof: r, type: e2.type, key: a2, ref: o2, props: i2, _owner: s2 };
      }, t.createContext = function(e2) {
        return (e2 = { $$typeof: l, _currentValue: e2, _currentValue2: e2, _threadCount: 0, Provider: null, Consumer: null, _defaultValue: null, _globalName: null }).Provider = { $$typeof: s, _context: e2 }, e2.Consumer = e2;
      }, t.createElement = k, t.createFactory = function(e2) {
        var t2 = k.bind(null, e2);
        return t2.type = e2, t2;
      }, t.createRef = function() {
        return { current: null };
      }, t.forwardRef = function(e2) {
        return { $$typeof: c, render: e2 };
      }, t.isValidElement = x, t.lazy = function(e2) {
        return { $$typeof: p, _payload: { _status: -1, _result: e2 }, _init: O };
      }, t.memo = function(e2, t2) {
        return { $$typeof: d, type: e2, compare: void 0 === t2 ? null : t2 };
      }, t.startTransition = function(e2) {
        var t2 = I.transition;
        I.transition = {};
        try {
          e2();
        } finally {
          I.transition = t2;
        }
      }, t.unstable_act = N, t.useCallback = function(e2, t2) {
        return R.current.useCallback(e2, t2);
      }, t.useContext = function(e2) {
        return R.current.useContext(e2);
      }, t.useDebugValue = function() {
      }, t.useDeferredValue = function(e2) {
        return R.current.useDeferredValue(e2);
      }, t.useEffect = function(e2, t2) {
        return R.current.useEffect(e2, t2);
      }, t.useId = function() {
        return R.current.useId();
      }, t.useImperativeHandle = function(e2, t2, r2) {
        return R.current.useImperativeHandle(e2, t2, r2);
      }, t.useInsertionEffect = function(e2, t2) {
        return R.current.useInsertionEffect(e2, t2);
      }, t.useLayoutEffect = function(e2, t2) {
        return R.current.useLayoutEffect(e2, t2);
      }, t.useMemo = function(e2, t2) {
        return R.current.useMemo(e2, t2);
      }, t.useReducer = function(e2, t2, r2) {
        return R.current.useReducer(e2, t2, r2);
      }, t.useRef = function(e2) {
        return R.current.useRef(e2);
      }, t.useState = function(e2) {
        return R.current.useState(e2);
      }, t.useSyncExternalStore = function(e2, t2, r2) {
        return R.current.useSyncExternalStore(e2, t2, r2);
      }, t.useTransition = function() {
        return R.current.useTransition();
      }, t.version = "18.3.1";
    }, 23: (e, t, r) => {
      "use strict";
      e.exports = r(835);
    }, 228: (e, t, r) => {
      "use strict";
      r.d(t, { P: () => o });
      let n = Error("Invariant: AsyncLocalStorage accessed in runtime where it is not available");
      class i {
        disable() {
          throw n;
        }
        getStore() {
        }
        run() {
          throw n;
        }
        exit() {
          throw n;
        }
        enterWith() {
          throw n;
        }
      }
      let a = globalThis.AsyncLocalStorage;
      function o() {
        return a ? new a() : new i();
      }
    }, 379: (e, t, r) => {
      "use strict";
      r.r(t), r.d(t, { default: () => n });
      let n = Promise.resolve().then(r.t.bind(r, 938, 19));
    } }, (e) => {
      var t = e(e.s = 785);
      (_ENTRIES = "undefined" == typeof _ENTRIES ? {} : _ENTRIES)["middleware_src/middleware"] = t;
    }]);
  }
});

// node_modules/@opennextjs/aws/dist/core/edgeFunctionHandler.js
var edgeFunctionHandler_exports = {};
__export(edgeFunctionHandler_exports, {
  default: () => edgeFunctionHandler
});
import __onw_wasm_8ced8cceb8eccc002dffe42c7b6658c446f622f0__ from "./wasm/wasm_8ced8cceb8eccc002dffe42c7b6658c446f622f0.wasm";
async function edgeFunctionHandler(request) {
  const path3 = new URL(request.url).pathname;
  const routes = globalThis._ROUTES;
  const correspondingRoute = routes.find((route) => route.regex.some((r) => new RegExp(r).test(path3)));
  if (!correspondingRoute) {
    throw new Error(`No route found for ${request.url}`);
  }
  const entry = await self._ENTRIES[`middleware_${correspondingRoute.name}`];
  const result = await entry.default({
    page: correspondingRoute.page,
    request: {
      ...request,
      page: {
        name: correspondingRoute.name
      }
    }
  });
  globalThis.__openNextAls.getStore()?.pendingPromiseRunner.add(result.waitUntil);
  const response = result.response;
  return response;
}
var init_edgeFunctionHandler = __esm({
  "node_modules/@opennextjs/aws/dist/core/edgeFunctionHandler.js"() {
    globalThis._ENTRIES = {};
    globalThis.self = globalThis;
    globalThis._ROUTES = [{ "name": "src/middleware", "page": "/", "regex": ["^(?:\\/(_next\\/data\\/[^/]{1,}))?(?:\\/((?!_next\\/static|_next\\/image|favicon.ico).*))(.json)?[\\/#\\?]?$"] }];
    globalThis.wasm_8ced8cceb8eccc002dffe42c7b6658c446f622f0 = __onw_wasm_8ced8cceb8eccc002dffe42c7b6658c446f622f0__;
    require_edge_runtime_webpack();
    require_middleware();
  }
});

// node_modules/@opennextjs/aws/dist/utils/promise.js
init_logger();
var DetachedPromise = class {
  resolve;
  reject;
  promise;
  constructor() {
    let resolve;
    let reject;
    this.promise = new Promise((res, rej) => {
      resolve = res;
      reject = rej;
    });
    this.resolve = resolve;
    this.reject = reject;
  }
};
var DetachedPromiseRunner = class {
  promises = [];
  withResolvers() {
    const detachedPromise = new DetachedPromise();
    this.promises.push(detachedPromise);
    return detachedPromise;
  }
  add(promise) {
    const detachedPromise = new DetachedPromise();
    this.promises.push(detachedPromise);
    promise.then(detachedPromise.resolve, detachedPromise.reject);
  }
  async await() {
    debug(`Awaiting ${this.promises.length} detached promises`);
    const results = await Promise.allSettled(this.promises.map((p) => p.promise));
    const rejectedPromises = results.filter((r) => r.status === "rejected");
    rejectedPromises.forEach((r) => {
      error(r.reason);
    });
  }
};
async function awaitAllDetachedPromise() {
  const store = globalThis.__openNextAls.getStore();
  const promisesToAwait = store?.pendingPromiseRunner.await() ?? Promise.resolve();
  if (store?.waitUntil) {
    store.waitUntil(promisesToAwait);
    return;
  }
  await promisesToAwait;
}
function provideNextAfterProvider() {
  const NEXT_REQUEST_CONTEXT_SYMBOL = Symbol.for("@next/request-context");
  const VERCEL_REQUEST_CONTEXT_SYMBOL = Symbol.for("@vercel/request-context");
  const store = globalThis.__openNextAls.getStore();
  const waitUntil = store?.waitUntil ?? ((promise) => store?.pendingPromiseRunner.add(promise));
  const nextAfterContext = {
    get: () => ({
      waitUntil
    })
  };
  globalThis[NEXT_REQUEST_CONTEXT_SYMBOL] = nextAfterContext;
  if (process.env.EMULATE_VERCEL_REQUEST_CONTEXT) {
    globalThis[VERCEL_REQUEST_CONTEXT_SYMBOL] = nextAfterContext;
  }
}
function runWithOpenNextRequestContext({ isISRRevalidation, waitUntil, requestId = Math.random().toString(36) }, fn) {
  return globalThis.__openNextAls.run({
    requestId,
    pendingPromiseRunner: new DetachedPromiseRunner(),
    isISRRevalidation,
    waitUntil,
    writtenTags: /* @__PURE__ */ new Set()
  }, async () => {
    provideNextAfterProvider();
    let result;
    try {
      result = await fn();
    } finally {
      await awaitAllDetachedPromise();
    }
    return result;
  });
}

// node_modules/@opennextjs/aws/dist/adapters/middleware.js
init_logger();

// node_modules/@opennextjs/aws/dist/core/createGenericHandler.js
init_logger();

// node_modules/@opennextjs/aws/dist/core/resolve.js
async function resolveConverter(converter2) {
  if (typeof converter2 === "function") {
    return converter2();
  }
  const m_1 = await Promise.resolve().then(() => (init_edge(), edge_exports));
  return m_1.default;
}
async function resolveWrapper(wrapper) {
  if (typeof wrapper === "function") {
    return wrapper();
  }
  const m_1 = await Promise.resolve().then(() => (init_cloudflare_edge(), cloudflare_edge_exports));
  return m_1.default;
}
async function resolveOriginResolver(originResolver) {
  if (typeof originResolver === "function") {
    return originResolver();
  }
  const m_1 = await Promise.resolve().then(() => (init_pattern_env(), pattern_env_exports));
  return m_1.default;
}
async function resolveAssetResolver(assetResolver) {
  if (typeof assetResolver === "function") {
    return assetResolver();
  }
  const m_1 = await Promise.resolve().then(() => (init_dummy(), dummy_exports));
  return m_1.default;
}
async function resolveProxyRequest(proxyRequest) {
  if (typeof proxyRequest === "function") {
    return proxyRequest();
  }
  const m_1 = await Promise.resolve().then(() => (init_fetch(), fetch_exports));
  return m_1.default;
}

// node_modules/@opennextjs/aws/dist/core/createGenericHandler.js
async function createGenericHandler(handler3) {
  const config = await import("./open-next.config.mjs").then((m) => m.default);
  globalThis.openNextConfig = config;
  const handlerConfig = config[handler3.type];
  const override = handlerConfig && "override" in handlerConfig ? handlerConfig.override : void 0;
  const converter2 = await resolveConverter(override?.converter);
  const { name, wrapper } = await resolveWrapper(override?.wrapper);
  debug("Using wrapper", name);
  return wrapper(handler3.handler, converter2);
}

// node_modules/@opennextjs/aws/dist/core/routing/util.js
import crypto2 from "node:crypto";
import { parse as parseQs, stringify as stringifyQs } from "node:querystring";

// node_modules/@opennextjs/aws/dist/adapters/config/index.js
init_logger();
import path from "node:path";
globalThis.__dirname ??= "";
var NEXT_DIR = path.join(__dirname, ".next");
var OPEN_NEXT_DIR = path.join(__dirname, ".open-next");
debug({ NEXT_DIR, OPEN_NEXT_DIR });
var NextConfig = { "env": {}, "webpack": null, "eslint": { "ignoreDuringBuilds": false }, "typescript": { "ignoreBuildErrors": false, "tsconfigPath": "tsconfig.json" }, "distDir": ".next", "cleanDistDir": true, "assetPrefix": "", "cacheMaxMemorySize": 52428800, "configOrigin": "next.config.mjs", "useFileSystemPublicRoutes": true, "generateEtags": true, "pageExtensions": ["tsx", "ts", "jsx", "js"], "poweredByHeader": true, "compress": true, "analyticsId": "", "images": { "deviceSizes": [640, 750, 828, 1080, 1200, 1920, 2048, 3840], "imageSizes": [16, 32, 48, 64, 96, 128, 256, 384], "path": "/_next/image", "loader": "default", "loaderFile": "", "domains": [], "disableStaticImages": false, "minimumCacheTTL": 60, "formats": ["image/webp"], "dangerouslyAllowSVG": false, "contentSecurityPolicy": "script-src 'none'; frame-src 'none'; sandbox;", "contentDispositionType": "inline", "remotePatterns": [], "unoptimized": false }, "devIndicators": { "buildActivity": true, "buildActivityPosition": "bottom-right" }, "onDemandEntries": { "maxInactiveAge": 6e4, "pagesBufferLength": 5 }, "amp": { "canonicalBase": "" }, "basePath": "", "sassOptions": {}, "trailingSlash": false, "i18n": null, "productionBrowserSourceMaps": false, "optimizeFonts": true, "excludeDefaultMomentLocales": true, "serverRuntimeConfig": {}, "publicRuntimeConfig": {}, "reactProductionProfiling": false, "reactStrictMode": null, "httpAgentOptions": { "keepAlive": true }, "outputFileTracing": true, "staticPageGenerationTimeout": 60, "swcMinify": true, "output": "standalone", "modularizeImports": { "@mui/icons-material": { "transform": "@mui/icons-material/{{member}}" }, "lodash": { "transform": "lodash/{{member}}" } }, "experimental": { "multiZoneDraftMode": false, "prerenderEarlyExit": false, "serverMinification": true, "serverSourceMaps": false, "linkNoTouchStart": false, "caseSensitiveRoutes": false, "clientRouterFilter": true, "clientRouterFilterRedirects": false, "fetchCacheKeyPrefix": "", "middlewarePrefetch": "flexible", "optimisticClientCache": true, "manualClientBasePath": false, "cpus": 7, "memoryBasedWorkersCount": false, "isrFlushToDisk": true, "workerThreads": false, "optimizeCss": false, "nextScriptWorkers": false, "scrollRestoration": false, "externalDir": false, "disableOptimizedLoading": false, "gzipSize": true, "craCompat": false, "esmExternals": true, "fullySpecified": false, "outputFileTracingRoot": "/Users/yuseong/Desktop/hologram-pet", "swcTraceProfiling": false, "forceSwcTransforms": false, "largePageDataBytes": 128e3, "adjustFontFallbacks": false, "adjustFontFallbacksWithSizeAdjust": false, "typedRoutes": false, "instrumentationHook": false, "bundlePagesExternals": false, "parallelServerCompiles": false, "parallelServerBuildTraces": false, "ppr": false, "missingSuspenseWithCSRBailout": true, "optimizeServerReact": true, "useEarlyImport": false, "staleTimes": { "dynamic": 30, "static": 300 }, "optimizePackageImports": ["lucide-react", "date-fns", "lodash-es", "ramda", "antd", "react-bootstrap", "ahooks", "@ant-design/icons", "@headlessui/react", "@headlessui-float/react", "@heroicons/react/20/solid", "@heroicons/react/24/solid", "@heroicons/react/24/outline", "@visx/visx", "@tremor/react", "rxjs", "@mui/material", "@mui/icons-material", "recharts", "react-use", "@material-ui/core", "@material-ui/icons", "@tabler/icons-react", "mui-core", "react-icons/ai", "react-icons/bi", "react-icons/bs", "react-icons/cg", "react-icons/ci", "react-icons/di", "react-icons/fa", "react-icons/fa6", "react-icons/fc", "react-icons/fi", "react-icons/gi", "react-icons/go", "react-icons/gr", "react-icons/hi", "react-icons/hi2", "react-icons/im", "react-icons/io", "react-icons/io5", "react-icons/lia", "react-icons/lib", "react-icons/lu", "react-icons/md", "react-icons/pi", "react-icons/ri", "react-icons/rx", "react-icons/si", "react-icons/sl", "react-icons/tb", "react-icons/tfi", "react-icons/ti", "react-icons/vsc", "react-icons/wi"], "trustHostHeader": false, "isExperimentalCompile": false }, "configFileName": "next.config.mjs" };
var BuildId = "wb7M5Lm9HDKrfaRW8OaOo";
var RoutesManifest = { "basePath": "", "rewrites": { "beforeFiles": [], "afterFiles": [], "fallback": [] }, "redirects": [{ "source": "/:path+/", "destination": "/:path+", "internal": true, "statusCode": 308, "regex": "^(?:/((?:[^/]+?)(?:/(?:[^/]+?))*))/$" }], "routes": { "static": [{ "page": "/", "regex": "^/(?:/)?$", "routeKeys": {}, "namedRegex": "^/(?:/)?$" }, { "page": "/_not-found", "regex": "^/_not\\-found(?:/)?$", "routeKeys": {}, "namedRegex": "^/_not\\-found(?:/)?$" }, { "page": "/expert", "regex": "^/expert(?:/)?$", "routeKeys": {}, "namedRegex": "^/expert(?:/)?$" }, { "page": "/favicon.ico", "regex": "^/favicon\\.ico(?:/)?$", "routeKeys": {}, "namedRegex": "^/favicon\\.ico(?:/)?$" }, { "page": "/home", "regex": "^/home(?:/)?$", "routeKeys": {}, "namedRegex": "^/home(?:/)?$" }, { "page": "/login", "regex": "^/login(?:/)?$", "routeKeys": {}, "namedRegex": "^/login(?:/)?$" }, { "page": "/manifest.webmanifest", "regex": "^/manifest\\.webmanifest(?:/)?$", "routeKeys": {}, "namedRegex": "^/manifest\\.webmanifest(?:/)?$" }, { "page": "/pet/register", "regex": "^/pet/register(?:/)?$", "routeKeys": {}, "namedRegex": "^/pet/register(?:/)?$" }, { "page": "/settings", "regex": "^/settings(?:/)?$", "routeKeys": {}, "namedRegex": "^/settings(?:/)?$" }, { "page": "/wallet", "regex": "^/wallet(?:/)?$", "routeKeys": {}, "namedRegex": "^/wallet(?:/)?$" }], "dynamic": [{ "page": "/api/auth/[...nextauth]", "regex": "^/api/auth/(.+?)(?:/)?$", "routeKeys": { "nxtPnextauth": "nxtPnextauth" }, "namedRegex": "^/api/auth/(?<nxtPnextauth>.+?)(?:/)?$" }, { "page": "/api/pets/[petId]", "regex": "^/api/pets/([^/]+?)(?:/)?$", "routeKeys": { "nxtPpetId": "nxtPpetId" }, "namedRegex": "^/api/pets/(?<nxtPpetId>[^/]+?)(?:/)?$" }, { "page": "/expert/[chatId]", "regex": "^/expert/([^/]+?)(?:/)?$", "routeKeys": { "nxtPchatId": "nxtPchatId" }, "namedRegex": "^/expert/(?<nxtPchatId>[^/]+?)(?:/)?$" }, { "page": "/hologram/[petId]", "regex": "^/hologram/([^/]+?)(?:/)?$", "routeKeys": { "nxtPpetId": "nxtPpetId" }, "namedRegex": "^/hologram/(?<nxtPpetId>[^/]+?)(?:/)?$" }, { "page": "/messenger/[petId]", "regex": "^/messenger/([^/]+?)(?:/)?$", "routeKeys": { "nxtPpetId": "nxtPpetId" }, "namedRegex": "^/messenger/(?<nxtPpetId>[^/]+?)(?:/)?$" }, { "page": "/pet/[petId]", "regex": "^/pet/([^/]+?)(?:/)?$", "routeKeys": { "nxtPpetId": "nxtPpetId" }, "namedRegex": "^/pet/(?<nxtPpetId>[^/]+?)(?:/)?$" }], "data": { "static": [], "dynamic": [] } }, "locales": [] };
var ConfigHeaders = [];
var PrerenderManifest = { "version": 4, "routes": { "/expert": { "experimentalBypassFor": [{ "type": "header", "key": "Next-Action" }, { "type": "header", "key": "content-type", "value": "multipart/form-data;.*" }], "initialRevalidateSeconds": false, "srcRoute": "/expert", "dataRoute": "/expert.rsc" }, "/favicon.ico": { "initialHeaders": { "cache-control": "public, max-age=0, must-revalidate", "content-type": "image/x-icon", "x-next-cache-tags": "_N_T_/layout,_N_T_/favicon.ico/layout,_N_T_/favicon.ico/route,_N_T_/favicon.ico" }, "experimentalBypassFor": [{ "type": "header", "key": "Next-Action" }, { "type": "header", "key": "content-type", "value": "multipart/form-data;.*" }], "initialRevalidateSeconds": false, "srcRoute": "/favicon.ico", "dataRoute": null }, "/manifest.webmanifest": { "initialHeaders": { "cache-control": "public, max-age=0, must-revalidate", "content-type": "application/manifest+json", "x-next-cache-tags": "_N_T_/layout,_N_T_/manifest.webmanifest/layout,_N_T_/manifest.webmanifest/route,_N_T_/manifest.webmanifest" }, "experimentalBypassFor": [{ "type": "header", "key": "Next-Action" }, { "type": "header", "key": "content-type", "value": "multipart/form-data;.*" }], "initialRevalidateSeconds": false, "srcRoute": "/manifest.webmanifest", "dataRoute": null }, "/pet/register": { "experimentalBypassFor": [{ "type": "header", "key": "Next-Action" }, { "type": "header", "key": "content-type", "value": "multipart/form-data;.*" }], "initialRevalidateSeconds": false, "srcRoute": "/pet/register", "dataRoute": "/pet/register.rsc" }, "/": { "experimentalBypassFor": [{ "type": "header", "key": "Next-Action" }, { "type": "header", "key": "content-type", "value": "multipart/form-data;.*" }], "initialRevalidateSeconds": false, "srcRoute": "/", "dataRoute": "/index.rsc" }, "/settings": { "experimentalBypassFor": [{ "type": "header", "key": "Next-Action" }, { "type": "header", "key": "content-type", "value": "multipart/form-data;.*" }], "initialRevalidateSeconds": false, "srcRoute": "/settings", "dataRoute": "/settings.rsc" }, "/wallet": { "experimentalBypassFor": [{ "type": "header", "key": "Next-Action" }, { "type": "header", "key": "content-type", "value": "multipart/form-data;.*" }], "initialRevalidateSeconds": false, "srcRoute": "/wallet", "dataRoute": "/wallet.rsc" }, "/login": { "experimentalBypassFor": [{ "type": "header", "key": "Next-Action" }, { "type": "header", "key": "content-type", "value": "multipart/form-data;.*" }], "initialRevalidateSeconds": false, "srcRoute": "/login", "dataRoute": "/login.rsc" } }, "dynamicRoutes": {}, "notFoundRoutes": [], "preview": { "previewModeId": "91dcf6c4f80cbfe9fdf31d3f4fddce78", "previewModeSigningKey": "76ae68bbd1f8bcadbad56c09ce8fe85f97385cc1756a3077e950508c913b1b82", "previewModeEncryptionKey": "a57e3cfbdb138fb85881d6f860cd9c384df38b24a05c66632646a3df04ba7cb1" } };
var MiddlewareManifest = { "version": 3, "middleware": { "/": { "files": ["server/edge-runtime-webpack.js", "server/src/middleware.js"], "name": "src/middleware", "page": "/", "matchers": [{ "regexp": "^(?:\\/(_next\\/data\\/[^/]{1,}))?(?:\\/((?!_next\\/static|_next\\/image|favicon.ico).*))(.json)?[\\/#\\?]?$", "originalSource": "/((?!_next/static|_next/image|favicon.ico).*)" }], "wasm": [{ "name": "wasm_8ced8cceb8eccc002dffe42c7b6658c446f622f0", "filePath": "server/edge-chunks/wasm_8ced8cceb8eccc002dffe42c7b6658c446f622f0.wasm" }], "assets": [], "env": { "__NEXT_BUILD_ID": "wb7M5Lm9HDKrfaRW8OaOo", "NEXT_SERVER_ACTIONS_ENCRYPTION_KEY": "CZJvmVYr51dJcAdg7FsD0VZgyTaX1P9hErdTJeR4gH0=", "__NEXT_PREVIEW_MODE_ID": "91dcf6c4f80cbfe9fdf31d3f4fddce78", "__NEXT_PREVIEW_MODE_ENCRYPTION_KEY": "a57e3cfbdb138fb85881d6f860cd9c384df38b24a05c66632646a3df04ba7cb1", "__NEXT_PREVIEW_MODE_SIGNING_KEY": "76ae68bbd1f8bcadbad56c09ce8fe85f97385cc1756a3077e950508c913b1b82" } } }, "functions": {}, "sortedMiddleware": ["/"] };
var AppPathRoutesManifest = { "/_not-found/page": "/_not-found", "/api/pets/[petId]/route": "/api/pets/[petId]", "/api/pets/route": "/api/pets", "/manifest.webmanifest/route": "/manifest.webmanifest", "/favicon.ico/route": "/favicon.ico", "/page": "/", "/login/page": "/login", "/api/auth/[...nextauth]/route": "/api/auth/[...nextauth]", "/(protected)/expert/[chatId]/page": "/expert/[chatId]", "/(fullscreen)/hologram/[petId]/page": "/hologram/[petId]", "/(protected)/pet/[petId]/page": "/pet/[petId]", "/(protected)/home/page": "/home", "/(protected)/expert/page": "/expert", "/(protected)/settings/page": "/settings", "/(protected)/pet/register/page": "/pet/register", "/(protected)/messenger/[petId]/page": "/messenger/[petId]", "/(protected)/wallet/page": "/wallet" };
var FunctionsConfigManifest = { "version": 1, "functions": { "/api/auth/[...nextauth]": {} } };
var PagesManifest = { "/_app": "pages/_app.js", "/_error": "pages/_error.js", "/_document": "pages/_document.js", "/404": "pages/404.html" };
process.env.NEXT_BUILD_ID = BuildId;
process.env.NEXT_PREVIEW_MODE_ID = PrerenderManifest?.preview?.previewModeId;

// node_modules/@opennextjs/aws/dist/http/openNextResponse.js
init_logger();
init_util();
import { Transform } from "node:stream";

// node_modules/@opennextjs/aws/dist/core/routing/util.js
init_util();
init_logger();
import { ReadableStream as ReadableStream3 } from "node:stream/web";

// node_modules/@opennextjs/aws/dist/utils/binary.js
var commonBinaryMimeTypes = /* @__PURE__ */ new Set([
  "application/octet-stream",
  // Docs
  "application/epub+zip",
  "application/msword",
  "application/pdf",
  "application/rtf",
  "application/vnd.amazon.ebook",
  "application/vnd.ms-excel",
  "application/vnd.ms-powerpoint",
  "application/vnd.openxmlformats-officedocument.presentationml.presentation",
  "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  // Fonts
  "font/otf",
  "font/woff",
  "font/woff2",
  // Images
  "image/bmp",
  "image/gif",
  "image/jpeg",
  "image/png",
  "image/tiff",
  "image/vnd.microsoft.icon",
  "image/webp",
  // Audio
  "audio/3gpp",
  "audio/aac",
  "audio/basic",
  "audio/flac",
  "audio/mpeg",
  "audio/ogg",
  "audio/wavaudio/webm",
  "audio/x-aiff",
  "audio/x-midi",
  "audio/x-wav",
  // Video
  "video/3gpp",
  "video/mp2t",
  "video/mpeg",
  "video/ogg",
  "video/quicktime",
  "video/webm",
  "video/x-msvideo",
  // Archives
  "application/java-archive",
  "application/vnd.apple.installer+xml",
  "application/x-7z-compressed",
  "application/x-apple-diskimage",
  "application/x-bzip",
  "application/x-bzip2",
  "application/x-gzip",
  "application/x-java-archive",
  "application/x-rar-compressed",
  "application/x-tar",
  "application/x-zip",
  "application/zip",
  // Serialized data
  "application/x-protobuf"
]);
function isBinaryContentType(contentType) {
  if (!contentType)
    return false;
  const value = contentType.split(";")[0];
  return commonBinaryMimeTypes.has(value);
}

// node_modules/@opennextjs/aws/dist/core/routing/i18n/index.js
init_stream();
init_logger();

// node_modules/@opennextjs/aws/dist/core/routing/i18n/accept-header.js
function parse(raw, preferences, options) {
  const lowers = /* @__PURE__ */ new Map();
  const header = raw.replace(/[ \t]/g, "");
  if (preferences) {
    let pos = 0;
    for (const preference of preferences) {
      const lower = preference.toLowerCase();
      lowers.set(lower, { orig: preference, pos: pos++ });
      if (options.prefixMatch) {
        const parts2 = lower.split("-");
        while (parts2.pop(), parts2.length > 0) {
          const joined = parts2.join("-");
          if (!lowers.has(joined)) {
            lowers.set(joined, { orig: preference, pos: pos++ });
          }
        }
      }
    }
  }
  const parts = header.split(",");
  const selections = [];
  const map = /* @__PURE__ */ new Set();
  for (let i = 0; i < parts.length; ++i) {
    const part = parts[i];
    if (!part) {
      continue;
    }
    const params = part.split(";");
    if (params.length > 2) {
      throw new Error(`Invalid ${options.type} header`);
    }
    const token = params[0].toLowerCase();
    if (!token) {
      throw new Error(`Invalid ${options.type} header`);
    }
    const selection = { token, pos: i, q: 1 };
    if (preferences && lowers.has(token)) {
      selection.pref = lowers.get(token).pos;
    }
    map.add(selection.token);
    if (params.length === 2) {
      const q = params[1];
      const [key, value] = q.split("=");
      if (!value || key !== "q" && key !== "Q") {
        throw new Error(`Invalid ${options.type} header`);
      }
      const score = Number.parseFloat(value);
      if (score === 0) {
        continue;
      }
      if (Number.isFinite(score) && score <= 1 && score >= 1e-3) {
        selection.q = score;
      }
    }
    selections.push(selection);
  }
  selections.sort((a, b) => {
    if (b.q !== a.q) {
      return b.q - a.q;
    }
    if (b.pref !== a.pref) {
      if (a.pref === void 0) {
        return 1;
      }
      if (b.pref === void 0) {
        return -1;
      }
      return a.pref - b.pref;
    }
    return a.pos - b.pos;
  });
  const values = selections.map((selection) => selection.token);
  if (!preferences || !preferences.length) {
    return values;
  }
  const preferred = [];
  for (const selection of values) {
    if (selection === "*") {
      for (const [preference, value] of lowers) {
        if (!map.has(preference)) {
          preferred.push(value.orig);
        }
      }
    } else {
      const lower = selection.toLowerCase();
      if (lowers.has(lower)) {
        preferred.push(lowers.get(lower).orig);
      }
    }
  }
  return preferred;
}
function acceptLanguage(header = "", preferences) {
  return parse(header, preferences, {
    type: "accept-language",
    prefixMatch: true
  })[0] || void 0;
}

// node_modules/@opennextjs/aws/dist/core/routing/i18n/index.js
function isLocalizedPath(path3) {
  return NextConfig.i18n?.locales.includes(path3.split("/")[1].toLowerCase()) ?? false;
}
function getLocaleFromCookie(cookies) {
  const i18n = NextConfig.i18n;
  const nextLocale = cookies.NEXT_LOCALE?.toLowerCase();
  return nextLocale ? i18n?.locales.find((locale) => nextLocale === locale.toLowerCase()) : void 0;
}
function detectDomainLocale({ hostname, detectedLocale }) {
  const i18n = NextConfig.i18n;
  const domains = i18n?.domains;
  if (!domains) {
    return;
  }
  const lowercasedLocale = detectedLocale?.toLowerCase();
  for (const domain of domains) {
    const domainHostname = domain.domain.split(":", 1)[0].toLowerCase();
    if (hostname === domainHostname || lowercasedLocale === domain.defaultLocale.toLowerCase() || domain.locales?.some((locale) => lowercasedLocale === locale.toLowerCase())) {
      return domain;
    }
  }
}
function detectLocale(internalEvent, i18n) {
  const domainLocale = detectDomainLocale({
    hostname: internalEvent.headers.host
  });
  if (i18n.localeDetection === false) {
    return domainLocale?.defaultLocale ?? i18n.defaultLocale;
  }
  const cookiesLocale = getLocaleFromCookie(internalEvent.cookies);
  const preferredLocale = acceptLanguage(internalEvent.headers["accept-language"], i18n?.locales);
  debug({
    cookiesLocale,
    preferredLocale,
    defaultLocale: i18n.defaultLocale,
    domainLocale
  });
  return domainLocale?.defaultLocale ?? cookiesLocale ?? preferredLocale ?? i18n.defaultLocale;
}
function localizePath(internalEvent) {
  const i18n = NextConfig.i18n;
  if (!i18n) {
    return internalEvent.rawPath;
  }
  if (isLocalizedPath(internalEvent.rawPath)) {
    return internalEvent.rawPath;
  }
  const detectedLocale = detectLocale(internalEvent, i18n);
  return `/${detectedLocale}${internalEvent.rawPath}`;
}
function handleLocaleRedirect(internalEvent) {
  const i18n = NextConfig.i18n;
  if (!i18n || i18n.localeDetection === false || internalEvent.rawPath !== "/") {
    return false;
  }
  const preferredLocale = acceptLanguage(internalEvent.headers["accept-language"], i18n?.locales);
  const detectedLocale = detectLocale(internalEvent, i18n);
  const domainLocale = detectDomainLocale({
    hostname: internalEvent.headers.host
  });
  const preferredDomain = detectDomainLocale({
    detectedLocale: preferredLocale
  });
  if (domainLocale && preferredDomain) {
    const isPDomain = preferredDomain.domain === domainLocale.domain;
    const isPLocale = preferredDomain.defaultLocale === preferredLocale;
    if (!isPDomain || !isPLocale) {
      const scheme = `http${preferredDomain.http ? "" : "s"}`;
      const rlocale = isPLocale ? "" : preferredLocale;
      return {
        type: "core",
        statusCode: 307,
        headers: {
          Location: `${scheme}://${preferredDomain.domain}/${rlocale}`
        },
        body: emptyReadableStream(),
        isBase64Encoded: false
      };
    }
  }
  const defaultLocale = domainLocale?.defaultLocale ?? i18n.defaultLocale;
  if (detectedLocale.toLowerCase() !== defaultLocale.toLowerCase()) {
    return {
      type: "core",
      statusCode: 307,
      headers: {
        Location: constructNextUrl(internalEvent.url, `/${detectedLocale}`)
      },
      body: emptyReadableStream(),
      isBase64Encoded: false
    };
  }
  return false;
}

// node_modules/@opennextjs/aws/dist/core/routing/queue.js
function generateShardId(rawPath, maxConcurrency, prefix) {
  let a = cyrb128(rawPath);
  let t = a += 1831565813;
  t = Math.imul(t ^ t >>> 15, t | 1);
  t ^= t + Math.imul(t ^ t >>> 7, t | 61);
  const randomFloat = ((t ^ t >>> 14) >>> 0) / 4294967296;
  const randomInt = Math.floor(randomFloat * maxConcurrency);
  return `${prefix}-${randomInt}`;
}
function generateMessageGroupId(rawPath) {
  const maxConcurrency = Number.parseInt(process.env.MAX_REVALIDATE_CONCURRENCY ?? "10");
  return generateShardId(rawPath, maxConcurrency, "revalidate");
}
function cyrb128(str) {
  let h1 = 1779033703;
  let h2 = 3144134277;
  let h3 = 1013904242;
  let h4 = 2773480762;
  for (let i = 0, k; i < str.length; i++) {
    k = str.charCodeAt(i);
    h1 = h2 ^ Math.imul(h1 ^ k, 597399067);
    h2 = h3 ^ Math.imul(h2 ^ k, 2869860233);
    h3 = h4 ^ Math.imul(h3 ^ k, 951274213);
    h4 = h1 ^ Math.imul(h4 ^ k, 2716044179);
  }
  h1 = Math.imul(h3 ^ h1 >>> 18, 597399067);
  h2 = Math.imul(h4 ^ h2 >>> 22, 2869860233);
  h3 = Math.imul(h1 ^ h3 >>> 17, 951274213);
  h4 = Math.imul(h2 ^ h4 >>> 19, 2716044179);
  h1 ^= h2 ^ h3 ^ h4, h2 ^= h1, h3 ^= h1, h4 ^= h1;
  return h1 >>> 0;
}

// node_modules/@opennextjs/aws/dist/core/routing/util.js
function isExternal(url, host) {
  if (!url)
    return false;
  const pattern = /^https?:\/\//;
  if (!pattern.test(url))
    return false;
  if (host) {
    try {
      const parsedUrl = new URL(url);
      return parsedUrl.host !== host;
    } catch {
      return !url.includes(host);
    }
  }
  return true;
}
function convertFromQueryString(query) {
  if (query === "")
    return {};
  const queryParts = query.split("&");
  return getQueryFromIterator(queryParts.map((p) => {
    const [key, value] = p.split("=");
    return [key, value];
  }));
}
function getUrlParts(url, isExternal2) {
  if (!isExternal2) {
    const regex2 = /\/([^?]*)\??(.*)/;
    const match3 = url.match(regex2);
    return {
      hostname: "",
      pathname: match3?.[1] ? `/${match3[1]}` : url,
      protocol: "",
      queryString: match3?.[2] ?? ""
    };
  }
  const regex = /^(https?:)\/\/?([^\/\s]+)(\/[^?]*)?(\?.*)?/;
  const match2 = url.match(regex);
  if (!match2) {
    throw new Error(`Invalid external URL: ${url}`);
  }
  return {
    protocol: match2[1] ?? "https:",
    hostname: match2[2],
    pathname: match2[3] ?? "",
    queryString: match2[4]?.slice(1) ?? ""
  };
}
function constructNextUrl(baseUrl, path3) {
  const nextBasePath = NextConfig.basePath ?? "";
  const url = new URL(`${nextBasePath}${path3}`, baseUrl);
  return url.href;
}
function convertToQueryString(query) {
  const queryStrings = [];
  Object.entries(query).forEach(([key, value]) => {
    if (Array.isArray(value)) {
      value.forEach((entry) => queryStrings.push(`${key}=${entry}`));
    } else {
      queryStrings.push(`${key}=${value}`);
    }
  });
  return queryStrings.length > 0 ? `?${queryStrings.join("&")}` : "";
}
function getMiddlewareMatch(middlewareManifest2, functionsManifest) {
  if (functionsManifest?.functions?.["/_middleware"]) {
    return functionsManifest.functions["/_middleware"].matchers?.map(({ regexp }) => new RegExp(regexp)) ?? [/.*/];
  }
  const rootMiddleware = middlewareManifest2.middleware["/"];
  if (!rootMiddleware?.matchers)
    return [];
  return rootMiddleware.matchers.map(({ regexp }) => new RegExp(regexp));
}
function escapeRegex(str, { isPath } = {}) {
  const result = str.replaceAll("(.)", "_\xB51_").replaceAll("(..)", "_\xB52_").replaceAll("(...)", "_\xB53_");
  return isPath ? result : result.replaceAll("+", "_\xB54_");
}
function unescapeRegex(str) {
  return str.replaceAll("_\xB51_", "(.)").replaceAll("_\xB52_", "(..)").replaceAll("_\xB53_", "(...)").replaceAll("_\xB54_", "+");
}
function convertBodyToReadableStream(method, body) {
  if (method === "GET" || method === "HEAD")
    return void 0;
  if (!body)
    return void 0;
  return new ReadableStream3({
    start(controller) {
      controller.enqueue(body);
      controller.close();
    }
  });
}
var CommonHeaders;
(function(CommonHeaders2) {
  CommonHeaders2["CACHE_CONTROL"] = "cache-control";
  CommonHeaders2["NEXT_CACHE"] = "x-nextjs-cache";
})(CommonHeaders || (CommonHeaders = {}));
function normalizeLocationHeader(location, baseUrl, encodeQuery = false) {
  if (!URL.canParse(location)) {
    return location;
  }
  const locationURL = new URL(location);
  const origin = new URL(baseUrl).origin;
  let search = locationURL.search;
  if (encodeQuery && search) {
    search = `?${stringifyQs(parseQs(search.slice(1)))}`;
  }
  const href = `${locationURL.origin}${locationURL.pathname}${search}${locationURL.hash}`;
  if (locationURL.origin === origin) {
    return href.slice(origin.length);
  }
  return href;
}

// node_modules/@opennextjs/aws/dist/core/routingHandler.js
init_logger();

// node_modules/@opennextjs/aws/dist/core/routing/cacheInterceptor.js
import { createHash } from "node:crypto";
init_stream();

// node_modules/@opennextjs/aws/dist/utils/cache.js
init_logger();
async function hasBeenRevalidated(key, tags, cacheEntry) {
  if (globalThis.openNextConfig.dangerous?.disableTagCache) {
    return false;
  }
  const value = cacheEntry.value;
  if (!value) {
    return true;
  }
  if ("type" in cacheEntry && cacheEntry.type === "page") {
    return false;
  }
  const lastModified = cacheEntry.lastModified ?? Date.now();
  if (globalThis.tagCache.mode === "nextMode") {
    return tags.length === 0 ? false : await globalThis.tagCache.hasBeenRevalidated(tags, lastModified);
  }
  const _lastModified = await globalThis.tagCache.getLastModified(key, lastModified);
  return _lastModified === -1;
}
function getTagsFromValue(value) {
  if (!value) {
    return [];
  }
  try {
    const cacheTags = value.meta?.headers?.["x-next-cache-tags"]?.split(",") ?? [];
    delete value.meta?.headers?.["x-next-cache-tags"];
    return cacheTags;
  } catch (e) {
    return [];
  }
}

// node_modules/@opennextjs/aws/dist/core/routing/cacheInterceptor.js
init_logger();
var CACHE_ONE_YEAR = 60 * 60 * 24 * 365;
var CACHE_ONE_MONTH = 60 * 60 * 24 * 30;
var VARY_HEADER = "RSC, Next-Router-State-Tree, Next-Router-Prefetch, Next-Router-Segment-Prefetch, Next-Url";
var NEXT_SEGMENT_PREFETCH_HEADER = "next-router-segment-prefetch";
var NEXT_PRERENDER_HEADER = "x-nextjs-prerender";
var NEXT_POSTPONED_HEADER = "x-nextjs-postponed";
async function computeCacheControl(path3, body, host, revalidate, lastModified) {
  let finalRevalidate = CACHE_ONE_YEAR;
  const existingRoute = Object.entries(PrerenderManifest?.routes ?? {}).find((p) => p[0] === path3)?.[1];
  if (revalidate === void 0 && existingRoute) {
    finalRevalidate = existingRoute.initialRevalidateSeconds === false ? CACHE_ONE_YEAR : existingRoute.initialRevalidateSeconds;
  } else if (revalidate !== void 0) {
    finalRevalidate = revalidate === false ? CACHE_ONE_YEAR : revalidate;
  }
  const age = Math.round((Date.now() - (lastModified ?? 0)) / 1e3);
  const hash = (str) => createHash("md5").update(str).digest("hex");
  const etag = hash(body);
  if (revalidate === 0) {
    return {
      "cache-control": "private, no-cache, no-store, max-age=0, must-revalidate",
      "x-opennext-cache": "ERROR",
      etag
    };
  }
  if (finalRevalidate !== CACHE_ONE_YEAR) {
    const sMaxAge = Math.max(finalRevalidate - age, 1);
    debug("sMaxAge", {
      finalRevalidate,
      age,
      lastModified,
      revalidate
    });
    const isStale = sMaxAge === 1;
    if (isStale) {
      let url = NextConfig.trailingSlash ? `${path3}/` : path3;
      if (NextConfig.basePath) {
        url = `${NextConfig.basePath}${url}`;
      }
      await globalThis.queue.send({
        MessageBody: {
          host,
          url,
          eTag: etag,
          lastModified: lastModified ?? Date.now()
        },
        MessageDeduplicationId: hash(`${path3}-${lastModified}-${etag}`),
        MessageGroupId: generateMessageGroupId(path3)
      });
    }
    return {
      "cache-control": `s-maxage=${sMaxAge}, stale-while-revalidate=${CACHE_ONE_MONTH}`,
      "x-opennext-cache": isStale ? "STALE" : "HIT",
      etag
    };
  }
  return {
    "cache-control": `s-maxage=${CACHE_ONE_YEAR}, stale-while-revalidate=${CACHE_ONE_MONTH}`,
    "x-opennext-cache": "HIT",
    etag
  };
}
function getBodyForAppRouter(event, cachedValue) {
  if (cachedValue.type !== "app") {
    throw new Error("getBodyForAppRouter called with non-app cache value");
  }
  try {
    const segmentHeader = `${event.headers[NEXT_SEGMENT_PREFETCH_HEADER]}`;
    const isSegmentResponse = Boolean(segmentHeader) && segmentHeader in (cachedValue.segmentData || {});
    const body = isSegmentResponse ? cachedValue.segmentData[segmentHeader] : cachedValue.rsc;
    return {
      body,
      additionalHeaders: isSegmentResponse ? { [NEXT_PRERENDER_HEADER]: "1", [NEXT_POSTPONED_HEADER]: "2" } : {}
    };
  } catch (e) {
    error("Error while getting body for app router from cache:", e);
    return { body: cachedValue.rsc, additionalHeaders: {} };
  }
}
async function generateResult(event, localizedPath, cachedValue, lastModified) {
  debug("Returning result from experimental cache");
  let body = "";
  let type = "application/octet-stream";
  let isDataRequest = false;
  let additionalHeaders = {};
  if (cachedValue.type === "app") {
    isDataRequest = Boolean(event.headers.rsc);
    if (isDataRequest) {
      const { body: appRouterBody, additionalHeaders: appHeaders } = getBodyForAppRouter(event, cachedValue);
      body = appRouterBody;
      additionalHeaders = appHeaders;
    } else {
      body = cachedValue.html;
    }
    type = isDataRequest ? "text/x-component" : "text/html; charset=utf-8";
  } else if (cachedValue.type === "page") {
    isDataRequest = Boolean(event.query.__nextDataReq);
    body = isDataRequest ? JSON.stringify(cachedValue.json) : cachedValue.html;
    type = isDataRequest ? "application/json" : "text/html; charset=utf-8";
  } else {
    throw new Error("generateResult called with unsupported cache value type, only 'app' and 'page' are supported");
  }
  const cacheControl = await computeCacheControl(localizedPath, body, event.headers.host, cachedValue.revalidate, lastModified);
  return {
    type: "core",
    // Sometimes other status codes can be cached, like 404. For these cases, we should return the correct status code
    // Also set the status code to the rewriteStatusCode if defined
    // This can happen in handleMiddleware in routingHandler.
    // `NextResponse.rewrite(url, { status: xxx})
    // The rewrite status code should take precedence over the cached one
    statusCode: event.rewriteStatusCode ?? cachedValue.meta?.status ?? 200,
    body: toReadableStream(body, false),
    isBase64Encoded: false,
    headers: {
      ...cacheControl,
      "content-type": type,
      ...cachedValue.meta?.headers,
      vary: VARY_HEADER,
      ...additionalHeaders
    }
  };
}
function escapePathDelimiters(segment, escapeEncoded) {
  return segment.replace(new RegExp(`([/#?]${escapeEncoded ? "|%(2f|23|3f|5c)" : ""})`, "gi"), (char) => encodeURIComponent(char));
}
function decodePathParams(pathname) {
  return pathname.split("/").map((segment) => {
    try {
      return escapePathDelimiters(decodeURIComponent(segment), true);
    } catch (e) {
      return segment;
    }
  }).join("/");
}
async function cacheInterceptor(event) {
  if (Boolean(event.headers["next-action"]) || Boolean(event.headers["x-prerender-revalidate"]))
    return event;
  const cookies = event.headers.cookie || "";
  const hasPreviewData = cookies.includes("__prerender_bypass") || cookies.includes("__next_preview_data");
  if (hasPreviewData) {
    debug("Preview mode detected, passing through to handler");
    return event;
  }
  let localizedPath = localizePath(event);
  if (NextConfig.basePath) {
    localizedPath = localizedPath.replace(NextConfig.basePath, "");
  }
  localizedPath = localizedPath.replace(/\/$/, "");
  localizedPath = decodePathParams(localizedPath);
  debug("Checking cache for", localizedPath, PrerenderManifest);
  const isISR = Object.keys(PrerenderManifest?.routes ?? {}).includes(localizedPath ?? "/") || Object.values(PrerenderManifest?.dynamicRoutes ?? {}).some((dr) => new RegExp(dr.routeRegex).test(localizedPath));
  debug("isISR", isISR);
  if (isISR) {
    try {
      const cachedData = await globalThis.incrementalCache.get(localizedPath ?? "/index");
      debug("cached data in interceptor", cachedData);
      if (!cachedData?.value) {
        return event;
      }
      if (cachedData.value?.type === "app" || cachedData.value?.type === "route") {
        const tags = getTagsFromValue(cachedData.value);
        const _hasBeenRevalidated = cachedData.shouldBypassTagCache ? false : await hasBeenRevalidated(localizedPath, tags, cachedData);
        if (_hasBeenRevalidated) {
          return event;
        }
      }
      const host = event.headers.host;
      switch (cachedData?.value?.type) {
        case "app":
        case "page":
          return generateResult(event, localizedPath, cachedData.value, cachedData.lastModified);
        case "redirect": {
          const cacheControl = await computeCacheControl(localizedPath, "", host, cachedData.value.revalidate, cachedData.lastModified);
          return {
            type: "core",
            statusCode: cachedData.value.meta?.status ?? 307,
            body: emptyReadableStream(),
            headers: {
              ...cachedData.value.meta?.headers ?? {},
              ...cacheControl
            },
            isBase64Encoded: false
          };
        }
        case "route": {
          const cacheControl = await computeCacheControl(localizedPath, cachedData.value.body, host, cachedData.value.revalidate, cachedData.lastModified);
          const isBinary = isBinaryContentType(String(cachedData.value.meta?.headers?.["content-type"]));
          return {
            type: "core",
            statusCode: event.rewriteStatusCode ?? cachedData.value.meta?.status ?? 200,
            body: toReadableStream(cachedData.value.body, isBinary),
            headers: {
              ...cacheControl,
              ...cachedData.value.meta?.headers,
              vary: VARY_HEADER
            },
            isBase64Encoded: isBinary
          };
        }
        default:
          return event;
      }
    } catch (e) {
      debug("Error while fetching cache", e);
      return event;
    }
  }
  return event;
}

// node_modules/path-to-regexp/dist.es2015/index.js
function lexer(str) {
  var tokens = [];
  var i = 0;
  while (i < str.length) {
    var char = str[i];
    if (char === "*" || char === "+" || char === "?") {
      tokens.push({ type: "MODIFIER", index: i, value: str[i++] });
      continue;
    }
    if (char === "\\") {
      tokens.push({ type: "ESCAPED_CHAR", index: i++, value: str[i++] });
      continue;
    }
    if (char === "{") {
      tokens.push({ type: "OPEN", index: i, value: str[i++] });
      continue;
    }
    if (char === "}") {
      tokens.push({ type: "CLOSE", index: i, value: str[i++] });
      continue;
    }
    if (char === ":") {
      var name = "";
      var j = i + 1;
      while (j < str.length) {
        var code = str.charCodeAt(j);
        if (
          // `0-9`
          code >= 48 && code <= 57 || // `A-Z`
          code >= 65 && code <= 90 || // `a-z`
          code >= 97 && code <= 122 || // `_`
          code === 95
        ) {
          name += str[j++];
          continue;
        }
        break;
      }
      if (!name)
        throw new TypeError("Missing parameter name at ".concat(i));
      tokens.push({ type: "NAME", index: i, value: name });
      i = j;
      continue;
    }
    if (char === "(") {
      var count = 1;
      var pattern = "";
      var j = i + 1;
      if (str[j] === "?") {
        throw new TypeError('Pattern cannot start with "?" at '.concat(j));
      }
      while (j < str.length) {
        if (str[j] === "\\") {
          pattern += str[j++] + str[j++];
          continue;
        }
        if (str[j] === ")") {
          count--;
          if (count === 0) {
            j++;
            break;
          }
        } else if (str[j] === "(") {
          count++;
          if (str[j + 1] !== "?") {
            throw new TypeError("Capturing groups are not allowed at ".concat(j));
          }
        }
        pattern += str[j++];
      }
      if (count)
        throw new TypeError("Unbalanced pattern at ".concat(i));
      if (!pattern)
        throw new TypeError("Missing pattern at ".concat(i));
      tokens.push({ type: "PATTERN", index: i, value: pattern });
      i = j;
      continue;
    }
    tokens.push({ type: "CHAR", index: i, value: str[i++] });
  }
  tokens.push({ type: "END", index: i, value: "" });
  return tokens;
}
function parse2(str, options) {
  if (options === void 0) {
    options = {};
  }
  var tokens = lexer(str);
  var _a = options.prefixes, prefixes = _a === void 0 ? "./" : _a, _b = options.delimiter, delimiter = _b === void 0 ? "/#?" : _b;
  var result = [];
  var key = 0;
  var i = 0;
  var path3 = "";
  var tryConsume = function(type) {
    if (i < tokens.length && tokens[i].type === type)
      return tokens[i++].value;
  };
  var mustConsume = function(type) {
    var value2 = tryConsume(type);
    if (value2 !== void 0)
      return value2;
    var _a2 = tokens[i], nextType = _a2.type, index = _a2.index;
    throw new TypeError("Unexpected ".concat(nextType, " at ").concat(index, ", expected ").concat(type));
  };
  var consumeText = function() {
    var result2 = "";
    var value2;
    while (value2 = tryConsume("CHAR") || tryConsume("ESCAPED_CHAR")) {
      result2 += value2;
    }
    return result2;
  };
  var isSafe = function(value2) {
    for (var _i = 0, delimiter_1 = delimiter; _i < delimiter_1.length; _i++) {
      var char2 = delimiter_1[_i];
      if (value2.indexOf(char2) > -1)
        return true;
    }
    return false;
  };
  var safePattern = function(prefix2) {
    var prev = result[result.length - 1];
    var prevText = prefix2 || (prev && typeof prev === "string" ? prev : "");
    if (prev && !prevText) {
      throw new TypeError('Must have text between two parameters, missing text after "'.concat(prev.name, '"'));
    }
    if (!prevText || isSafe(prevText))
      return "[^".concat(escapeString(delimiter), "]+?");
    return "(?:(?!".concat(escapeString(prevText), ")[^").concat(escapeString(delimiter), "])+?");
  };
  while (i < tokens.length) {
    var char = tryConsume("CHAR");
    var name = tryConsume("NAME");
    var pattern = tryConsume("PATTERN");
    if (name || pattern) {
      var prefix = char || "";
      if (prefixes.indexOf(prefix) === -1) {
        path3 += prefix;
        prefix = "";
      }
      if (path3) {
        result.push(path3);
        path3 = "";
      }
      result.push({
        name: name || key++,
        prefix,
        suffix: "",
        pattern: pattern || safePattern(prefix),
        modifier: tryConsume("MODIFIER") || ""
      });
      continue;
    }
    var value = char || tryConsume("ESCAPED_CHAR");
    if (value) {
      path3 += value;
      continue;
    }
    if (path3) {
      result.push(path3);
      path3 = "";
    }
    var open = tryConsume("OPEN");
    if (open) {
      var prefix = consumeText();
      var name_1 = tryConsume("NAME") || "";
      var pattern_1 = tryConsume("PATTERN") || "";
      var suffix = consumeText();
      mustConsume("CLOSE");
      result.push({
        name: name_1 || (pattern_1 ? key++ : ""),
        pattern: name_1 && !pattern_1 ? safePattern(prefix) : pattern_1,
        prefix,
        suffix,
        modifier: tryConsume("MODIFIER") || ""
      });
      continue;
    }
    mustConsume("END");
  }
  return result;
}
function compile(str, options) {
  return tokensToFunction(parse2(str, options), options);
}
function tokensToFunction(tokens, options) {
  if (options === void 0) {
    options = {};
  }
  var reFlags = flags(options);
  var _a = options.encode, encode = _a === void 0 ? function(x) {
    return x;
  } : _a, _b = options.validate, validate = _b === void 0 ? true : _b;
  var matches = tokens.map(function(token) {
    if (typeof token === "object") {
      return new RegExp("^(?:".concat(token.pattern, ")$"), reFlags);
    }
  });
  return function(data) {
    var path3 = "";
    for (var i = 0; i < tokens.length; i++) {
      var token = tokens[i];
      if (typeof token === "string") {
        path3 += token;
        continue;
      }
      var value = data ? data[token.name] : void 0;
      var optional = token.modifier === "?" || token.modifier === "*";
      var repeat = token.modifier === "*" || token.modifier === "+";
      if (Array.isArray(value)) {
        if (!repeat) {
          throw new TypeError('Expected "'.concat(token.name, '" to not repeat, but got an array'));
        }
        if (value.length === 0) {
          if (optional)
            continue;
          throw new TypeError('Expected "'.concat(token.name, '" to not be empty'));
        }
        for (var j = 0; j < value.length; j++) {
          var segment = encode(value[j], token);
          if (validate && !matches[i].test(segment)) {
            throw new TypeError('Expected all "'.concat(token.name, '" to match "').concat(token.pattern, '", but got "').concat(segment, '"'));
          }
          path3 += token.prefix + segment + token.suffix;
        }
        continue;
      }
      if (typeof value === "string" || typeof value === "number") {
        var segment = encode(String(value), token);
        if (validate && !matches[i].test(segment)) {
          throw new TypeError('Expected "'.concat(token.name, '" to match "').concat(token.pattern, '", but got "').concat(segment, '"'));
        }
        path3 += token.prefix + segment + token.suffix;
        continue;
      }
      if (optional)
        continue;
      var typeOfMessage = repeat ? "an array" : "a string";
      throw new TypeError('Expected "'.concat(token.name, '" to be ').concat(typeOfMessage));
    }
    return path3;
  };
}
function match(str, options) {
  var keys = [];
  var re = pathToRegexp(str, keys, options);
  return regexpToFunction(re, keys, options);
}
function regexpToFunction(re, keys, options) {
  if (options === void 0) {
    options = {};
  }
  var _a = options.decode, decode = _a === void 0 ? function(x) {
    return x;
  } : _a;
  return function(pathname) {
    var m = re.exec(pathname);
    if (!m)
      return false;
    var path3 = m[0], index = m.index;
    var params = /* @__PURE__ */ Object.create(null);
    var _loop_1 = function(i2) {
      if (m[i2] === void 0)
        return "continue";
      var key = keys[i2 - 1];
      if (key.modifier === "*" || key.modifier === "+") {
        params[key.name] = m[i2].split(key.prefix + key.suffix).map(function(value) {
          return decode(value, key);
        });
      } else {
        params[key.name] = decode(m[i2], key);
      }
    };
    for (var i = 1; i < m.length; i++) {
      _loop_1(i);
    }
    return { path: path3, index, params };
  };
}
function escapeString(str) {
  return str.replace(/([.+*?=^!:${}()[\]|/\\])/g, "\\$1");
}
function flags(options) {
  return options && options.sensitive ? "" : "i";
}
function regexpToRegexp(path3, keys) {
  if (!keys)
    return path3;
  var groupsRegex = /\((?:\?<(.*?)>)?(?!\?)/g;
  var index = 0;
  var execResult = groupsRegex.exec(path3.source);
  while (execResult) {
    keys.push({
      // Use parenthesized substring match if available, index otherwise
      name: execResult[1] || index++,
      prefix: "",
      suffix: "",
      modifier: "",
      pattern: ""
    });
    execResult = groupsRegex.exec(path3.source);
  }
  return path3;
}
function arrayToRegexp(paths, keys, options) {
  var parts = paths.map(function(path3) {
    return pathToRegexp(path3, keys, options).source;
  });
  return new RegExp("(?:".concat(parts.join("|"), ")"), flags(options));
}
function stringToRegexp(path3, keys, options) {
  return tokensToRegexp(parse2(path3, options), keys, options);
}
function tokensToRegexp(tokens, keys, options) {
  if (options === void 0) {
    options = {};
  }
  var _a = options.strict, strict = _a === void 0 ? false : _a, _b = options.start, start = _b === void 0 ? true : _b, _c = options.end, end = _c === void 0 ? true : _c, _d = options.encode, encode = _d === void 0 ? function(x) {
    return x;
  } : _d, _e = options.delimiter, delimiter = _e === void 0 ? "/#?" : _e, _f = options.endsWith, endsWith = _f === void 0 ? "" : _f;
  var endsWithRe = "[".concat(escapeString(endsWith), "]|$");
  var delimiterRe = "[".concat(escapeString(delimiter), "]");
  var route = start ? "^" : "";
  for (var _i = 0, tokens_1 = tokens; _i < tokens_1.length; _i++) {
    var token = tokens_1[_i];
    if (typeof token === "string") {
      route += escapeString(encode(token));
    } else {
      var prefix = escapeString(encode(token.prefix));
      var suffix = escapeString(encode(token.suffix));
      if (token.pattern) {
        if (keys)
          keys.push(token);
        if (prefix || suffix) {
          if (token.modifier === "+" || token.modifier === "*") {
            var mod = token.modifier === "*" ? "?" : "";
            route += "(?:".concat(prefix, "((?:").concat(token.pattern, ")(?:").concat(suffix).concat(prefix, "(?:").concat(token.pattern, "))*)").concat(suffix, ")").concat(mod);
          } else {
            route += "(?:".concat(prefix, "(").concat(token.pattern, ")").concat(suffix, ")").concat(token.modifier);
          }
        } else {
          if (token.modifier === "+" || token.modifier === "*") {
            throw new TypeError('Can not repeat "'.concat(token.name, '" without a prefix and suffix'));
          }
          route += "(".concat(token.pattern, ")").concat(token.modifier);
        }
      } else {
        route += "(?:".concat(prefix).concat(suffix, ")").concat(token.modifier);
      }
    }
  }
  if (end) {
    if (!strict)
      route += "".concat(delimiterRe, "?");
    route += !options.endsWith ? "$" : "(?=".concat(endsWithRe, ")");
  } else {
    var endToken = tokens[tokens.length - 1];
    var isEndDelimited = typeof endToken === "string" ? delimiterRe.indexOf(endToken[endToken.length - 1]) > -1 : endToken === void 0;
    if (!strict) {
      route += "(?:".concat(delimiterRe, "(?=").concat(endsWithRe, "))?");
    }
    if (!isEndDelimited) {
      route += "(?=".concat(delimiterRe, "|").concat(endsWithRe, ")");
    }
  }
  return new RegExp(route, flags(options));
}
function pathToRegexp(path3, keys, options) {
  if (path3 instanceof RegExp)
    return regexpToRegexp(path3, keys);
  if (Array.isArray(path3))
    return arrayToRegexp(path3, keys, options);
  return stringToRegexp(path3, keys, options);
}

// node_modules/@opennextjs/aws/dist/utils/normalize-path.js
import path2 from "node:path";
function normalizeRepeatedSlashes(url) {
  const urlNoQuery = url.host + url.pathname;
  return `${url.protocol}//${urlNoQuery.replace(/\\/g, "/").replace(/\/\/+/g, "/")}${url.search}`;
}

// node_modules/@opennextjs/aws/dist/core/routing/matcher.js
init_stream();
init_logger();

// node_modules/@opennextjs/aws/dist/core/routing/routeMatcher.js
var optionalLocalePrefixRegex = `^/(?:${RoutesManifest.locales.map((locale) => `${locale}/?`).join("|")})?`;
var optionalBasepathPrefixRegex = RoutesManifest.basePath ? `^${RoutesManifest.basePath}/?` : "^/";
var optionalPrefix = optionalLocalePrefixRegex.replace("^/", optionalBasepathPrefixRegex);
function routeMatcher(routeDefinitions) {
  const regexp = routeDefinitions.map((route) => ({
    page: route.page,
    regexp: new RegExp(route.regex.replace("^/", optionalPrefix))
  }));
  const appPathsSet = /* @__PURE__ */ new Set();
  const routePathsSet = /* @__PURE__ */ new Set();
  for (const [k, v] of Object.entries(AppPathRoutesManifest)) {
    if (k.endsWith("page")) {
      appPathsSet.add(v);
    } else if (k.endsWith("route")) {
      routePathsSet.add(v);
    }
  }
  return function matchRoute(path3) {
    const foundRoutes = regexp.filter((route) => route.regexp.test(path3));
    return foundRoutes.map((foundRoute) => {
      let routeType = "page";
      if (appPathsSet.has(foundRoute.page)) {
        routeType = "app";
      } else if (routePathsSet.has(foundRoute.page)) {
        routeType = "route";
      }
      return {
        route: foundRoute.page,
        type: routeType
      };
    });
  };
}
var staticRouteMatcher = routeMatcher([
  ...RoutesManifest.routes.static,
  ...getStaticAPIRoutes()
]);
var dynamicRouteMatcher = routeMatcher(RoutesManifest.routes.dynamic);
function getStaticAPIRoutes() {
  const createRouteDefinition = (route) => ({
    page: route,
    regex: `^${route}(?:/)?$`
  });
  const dynamicRoutePages = new Set(RoutesManifest.routes.dynamic.map(({ page }) => page));
  const pagesStaticAPIRoutes = Object.keys(PagesManifest).filter((route) => route.startsWith("/api/") && !dynamicRoutePages.has(route)).map(createRouteDefinition);
  const appPathsStaticAPIRoutes = Object.values(AppPathRoutesManifest).filter((route) => (route.startsWith("/api/") || route === "/api") && !dynamicRoutePages.has(route)).map(createRouteDefinition);
  return [...pagesStaticAPIRoutes, ...appPathsStaticAPIRoutes];
}

// node_modules/@opennextjs/aws/dist/core/routing/matcher.js
var routeHasMatcher = (headers, cookies, query) => (redirect) => {
  switch (redirect.type) {
    case "header":
      return !!headers?.[redirect.key.toLowerCase()] && new RegExp(redirect.value ?? "").test(headers[redirect.key.toLowerCase()] ?? "");
    case "cookie":
      return !!cookies?.[redirect.key] && new RegExp(redirect.value ?? "").test(cookies[redirect.key] ?? "");
    case "query":
      return query[redirect.key] && Array.isArray(redirect.value) ? redirect.value.reduce((prev, current) => prev || new RegExp(current).test(query[redirect.key]), false) : new RegExp(redirect.value ?? "").test(query[redirect.key] ?? "");
    case "host":
      return headers?.host !== "" && new RegExp(redirect.value ?? "").test(headers.host);
    default:
      return false;
  }
};
function checkHas(matcher, has, inverted = false) {
  return has ? has.reduce((acc, cur) => {
    if (acc === false)
      return false;
    return inverted ? !matcher(cur) : matcher(cur);
  }, true) : true;
}
var getParamsFromSource = (source) => (value) => {
  debug("value", value);
  const _match = source(value);
  return _match ? _match.params : {};
};
var computeParamHas = (headers, cookies, query) => (has) => {
  if (!has.value)
    return {};
  const matcher = new RegExp(`^${has.value}$`);
  const fromSource = (value) => {
    const matches = value.match(matcher);
    return matches?.groups ?? {};
  };
  switch (has.type) {
    case "header":
      return fromSource(headers[has.key.toLowerCase()] ?? "");
    case "cookie":
      return fromSource(cookies[has.key] ?? "");
    case "query":
      return Array.isArray(query[has.key]) ? fromSource(query[has.key].join(",")) : fromSource(query[has.key] ?? "");
    case "host":
      return fromSource(headers.host ?? "");
  }
};
function convertMatch(match2, toDestination, destination) {
  if (!match2) {
    return destination;
  }
  const { params } = match2;
  const isUsingParams = Object.keys(params).length > 0;
  return isUsingParams ? toDestination(params) : destination;
}
function getNextConfigHeaders(event, configHeaders) {
  if (!configHeaders) {
    return {};
  }
  const matcher = routeHasMatcher(event.headers, event.cookies, event.query);
  const requestHeaders = {};
  const localizedRawPath = localizePath(event);
  for (const { headers, has, missing, regex, source, locale } of configHeaders) {
    const path3 = locale === false ? event.rawPath : localizedRawPath;
    if (new RegExp(regex).test(path3) && checkHas(matcher, has) && checkHas(matcher, missing, true)) {
      const fromSource = match(source);
      const _match = fromSource(path3);
      headers.forEach((h) => {
        try {
          const key = convertMatch(_match, compile(h.key), h.key);
          const value = convertMatch(_match, compile(h.value), h.value);
          requestHeaders[key] = value;
        } catch {
          debug(`Error matching header ${h.key} with value ${h.value}`);
          requestHeaders[h.key] = h.value;
        }
      });
    }
  }
  return requestHeaders;
}
function handleRewrites(event, rewrites) {
  const { rawPath, headers, query, cookies, url } = event;
  const localizedRawPath = localizePath(event);
  const matcher = routeHasMatcher(headers, cookies, query);
  const computeHas = computeParamHas(headers, cookies, query);
  const rewrite = rewrites.find((route) => {
    const path3 = route.locale === false ? rawPath : localizedRawPath;
    return new RegExp(route.regex).test(path3) && checkHas(matcher, route.has) && checkHas(matcher, route.missing, true);
  });
  let finalQuery = query;
  let rewrittenUrl = url;
  const isExternalRewrite = isExternal(rewrite?.destination);
  debug("isExternalRewrite", isExternalRewrite);
  if (rewrite) {
    const { pathname, protocol, hostname, queryString } = getUrlParts(rewrite.destination, isExternalRewrite);
    const pathToUse = rewrite.locale === false ? rawPath : localizedRawPath;
    debug("urlParts", { pathname, protocol, hostname, queryString });
    const toDestinationPath = compile(escapeRegex(pathname, { isPath: true }));
    const toDestinationHost = compile(escapeRegex(hostname));
    const toDestinationQuery = compile(escapeRegex(queryString));
    const params = {
      // params for the source
      ...getParamsFromSource(match(escapeRegex(rewrite.source, { isPath: true })))(pathToUse),
      // params for the has
      ...rewrite.has?.reduce((acc, cur) => {
        return Object.assign(acc, computeHas(cur));
      }, {}),
      // params for the missing
      ...rewrite.missing?.reduce((acc, cur) => {
        return Object.assign(acc, computeHas(cur));
      }, {})
    };
    const isUsingParams = Object.keys(params).length > 0;
    let rewrittenQuery = queryString;
    let rewrittenHost = hostname;
    let rewrittenPath = pathname;
    if (isUsingParams) {
      rewrittenPath = unescapeRegex(toDestinationPath(params));
      rewrittenHost = unescapeRegex(toDestinationHost(params));
      rewrittenQuery = unescapeRegex(toDestinationQuery(params));
    }
    if (NextConfig.i18n && !isExternalRewrite) {
      const strippedPathLocale = rewrittenPath.replace(new RegExp(`^/(${NextConfig.i18n.locales.join("|")})`), "");
      if (strippedPathLocale.startsWith("/api/")) {
        rewrittenPath = strippedPathLocale;
      }
    }
    rewrittenUrl = isExternalRewrite ? `${protocol}//${rewrittenHost}${rewrittenPath}` : new URL(rewrittenPath, event.url).href;
    finalQuery = {
      ...query,
      ...convertFromQueryString(rewrittenQuery)
    };
    rewrittenUrl += convertToQueryString(finalQuery);
    debug("rewrittenUrl", { rewrittenUrl, finalQuery, isUsingParams });
  }
  return {
    internalEvent: {
      ...event,
      query: finalQuery,
      rawPath: new URL(rewrittenUrl).pathname,
      url: rewrittenUrl
    },
    __rewrite: rewrite,
    isExternalRewrite
  };
}
function handleRepeatedSlashRedirect(event) {
  if (event.rawPath.match(/(\\|\/\/)/)) {
    return {
      type: event.type,
      statusCode: 308,
      headers: {
        Location: normalizeRepeatedSlashes(new URL(event.url))
      },
      body: emptyReadableStream(),
      isBase64Encoded: false
    };
  }
  return false;
}
function handleTrailingSlashRedirect(event) {
  const url = new URL(event.rawPath, "http://localhost");
  if (
    // Someone is trying to redirect to a different origin, let's not do that
    url.host !== "localhost" || NextConfig.skipTrailingSlashRedirect || // We should not apply trailing slash redirect to API routes
    event.rawPath.startsWith("/api/")
  ) {
    return false;
  }
  const emptyBody = emptyReadableStream();
  if (NextConfig.trailingSlash && !event.headers["x-nextjs-data"] && !event.rawPath.endsWith("/") && !event.rawPath.match(/[\w-]+\.[\w]+$/g)) {
    const headersLocation = event.url.split("?");
    return {
      type: event.type,
      statusCode: 308,
      headers: {
        Location: `${headersLocation[0]}/${headersLocation[1] ? `?${headersLocation[1]}` : ""}`
      },
      body: emptyBody,
      isBase64Encoded: false
    };
  }
  if (!NextConfig.trailingSlash && event.rawPath.endsWith("/") && event.rawPath !== "/") {
    const headersLocation = event.url.split("?");
    return {
      type: event.type,
      statusCode: 308,
      headers: {
        Location: `${headersLocation[0].replace(/\/$/, "")}${headersLocation[1] ? `?${headersLocation[1]}` : ""}`
      },
      body: emptyBody,
      isBase64Encoded: false
    };
  }
  return false;
}
function handleRedirects(event, redirects) {
  const repeatedSlashRedirect = handleRepeatedSlashRedirect(event);
  if (repeatedSlashRedirect)
    return repeatedSlashRedirect;
  const trailingSlashRedirect = handleTrailingSlashRedirect(event);
  if (trailingSlashRedirect)
    return trailingSlashRedirect;
  const localeRedirect = handleLocaleRedirect(event);
  if (localeRedirect)
    return localeRedirect;
  const { internalEvent, __rewrite } = handleRewrites(event, redirects.filter((r) => !r.internal));
  if (__rewrite && !__rewrite.internal) {
    return {
      type: event.type,
      statusCode: __rewrite.statusCode ?? 308,
      headers: {
        Location: internalEvent.url
      },
      body: emptyReadableStream(),
      isBase64Encoded: false
    };
  }
}
function fixDataPage(internalEvent, buildId) {
  const { rawPath, query } = internalEvent;
  const basePath = NextConfig.basePath ?? "";
  const dataPattern = `${basePath}/_next/data/${buildId}`;
  if (rawPath.startsWith("/_next/data") && !rawPath.startsWith(dataPattern)) {
    return {
      type: internalEvent.type,
      statusCode: 404,
      body: toReadableStream("{}"),
      headers: {
        "Content-Type": "application/json"
      },
      isBase64Encoded: false
    };
  }
  if (rawPath.startsWith(dataPattern) && rawPath.endsWith(".json")) {
    const newPath = `${basePath}${rawPath.slice(dataPattern.length, -".json".length).replace(/^\/index$/, "/")}`;
    query.__nextDataReq = "1";
    return {
      ...internalEvent,
      rawPath: newPath,
      query,
      url: new URL(`${newPath}${convertToQueryString(query)}`, internalEvent.url).href
    };
  }
  return internalEvent;
}
function handleFallbackFalse(internalEvent, prerenderManifest) {
  const { rawPath } = internalEvent;
  const { dynamicRoutes = {}, routes = {} } = prerenderManifest ?? {};
  const prerenderedFallbackRoutes = Object.entries(dynamicRoutes).filter(([, { fallback }]) => fallback === false);
  const routeFallback = prerenderedFallbackRoutes.some(([, { routeRegex }]) => {
    const routeRegexExp = new RegExp(routeRegex);
    return routeRegexExp.test(rawPath);
  });
  const locales = NextConfig.i18n?.locales;
  const routesAlreadyHaveLocale = locales?.includes(rawPath.split("/")[1]) || // If we don't use locales, we don't need to add the default locale
  locales === void 0;
  let localizedPath = routesAlreadyHaveLocale ? rawPath : `/${NextConfig.i18n?.defaultLocale}${rawPath}`;
  if (
    // Not if localizedPath is "/" tho, because that would not make it find `isPregenerated` below since it would be try to match an empty string.
    localizedPath !== "/" && NextConfig.trailingSlash && localizedPath.endsWith("/")
  ) {
    localizedPath = localizedPath.slice(0, -1);
  }
  const matchedStaticRoute = staticRouteMatcher(localizedPath);
  const prerenderedFallbackRoutesName = prerenderedFallbackRoutes.map(([name]) => name);
  const matchedDynamicRoute = dynamicRouteMatcher(localizedPath).filter(({ route }) => !prerenderedFallbackRoutesName.includes(route));
  const isPregenerated = Object.keys(routes).includes(localizedPath);
  if (routeFallback && !isPregenerated && matchedStaticRoute.length === 0 && matchedDynamicRoute.length === 0) {
    return {
      event: {
        ...internalEvent,
        rawPath: "/404",
        url: constructNextUrl(internalEvent.url, "/404"),
        headers: {
          ...internalEvent.headers,
          "x-invoke-status": "404"
        }
      },
      isISR: false
    };
  }
  return {
    event: internalEvent,
    isISR: routeFallback || isPregenerated
  };
}

// node_modules/@opennextjs/aws/dist/core/routing/middleware.js
init_stream();
init_utils();
var middlewareManifest = MiddlewareManifest;
var functionsConfigManifest = FunctionsConfigManifest;
var middleMatch = getMiddlewareMatch(middlewareManifest, functionsConfigManifest);
var REDIRECTS = /* @__PURE__ */ new Set([301, 302, 303, 307, 308]);
function defaultMiddlewareLoader() {
  return Promise.resolve().then(() => (init_edgeFunctionHandler(), edgeFunctionHandler_exports));
}
async function handleMiddleware(internalEvent, initialSearch, middlewareLoader = defaultMiddlewareLoader) {
  const headers = internalEvent.headers;
  if (headers["x-isr"] && headers["x-prerender-revalidate"] === PrerenderManifest?.preview?.previewModeId)
    return internalEvent;
  const normalizedPath = localizePath(internalEvent);
  const hasMatch = middleMatch.some((r) => r.test(normalizedPath));
  if (!hasMatch)
    return internalEvent;
  const initialUrl = new URL(normalizedPath, internalEvent.url);
  initialUrl.search = initialSearch;
  const url = initialUrl.href;
  const middleware = await middlewareLoader();
  const result = await middleware.default({
    // `geo` is pre Next 15.
    geo: {
      // The city name is percent-encoded.
      // See https://github.com/vercel/vercel/blob/4cb6143/packages/functions/src/headers.ts#L94C19-L94C37
      city: decodeURIComponent(headers["x-open-next-city"]),
      country: headers["x-open-next-country"],
      region: headers["x-open-next-region"],
      latitude: headers["x-open-next-latitude"],
      longitude: headers["x-open-next-longitude"]
    },
    headers,
    method: internalEvent.method || "GET",
    nextConfig: {
      basePath: NextConfig.basePath,
      i18n: NextConfig.i18n,
      trailingSlash: NextConfig.trailingSlash
    },
    url,
    body: convertBodyToReadableStream(internalEvent.method, internalEvent.body)
  });
  const statusCode = result.status;
  const responseHeaders = result.headers;
  const reqHeaders = {};
  const resHeaders = {};
  const filteredHeaders = [
    "x-middleware-override-headers",
    "x-middleware-next",
    "x-middleware-rewrite",
    // We need to drop `content-encoding` because it will be decoded
    "content-encoding"
  ];
  const xMiddlewareKey = "x-middleware-request-";
  responseHeaders.forEach((value, key) => {
    if (key.startsWith(xMiddlewareKey)) {
      const k = key.substring(xMiddlewareKey.length);
      reqHeaders[k] = value;
    } else {
      if (filteredHeaders.includes(key.toLowerCase()))
        return;
      if (key.toLowerCase() === "set-cookie") {
        resHeaders[key] = resHeaders[key] ? [...resHeaders[key], value] : [value];
      } else if (REDIRECTS.has(statusCode) && key.toLowerCase() === "location") {
        resHeaders[key] = normalizeLocationHeader(value, internalEvent.url);
      } else {
        resHeaders[key] = value;
      }
    }
  });
  const rewriteUrl = responseHeaders.get("x-middleware-rewrite");
  let isExternalRewrite = false;
  let middlewareQuery = internalEvent.query;
  let newUrl = internalEvent.url;
  if (rewriteUrl) {
    newUrl = rewriteUrl;
    if (isExternal(newUrl, internalEvent.headers.host)) {
      isExternalRewrite = true;
    } else {
      const rewriteUrlObject = new URL(rewriteUrl);
      middlewareQuery = getQueryFromSearchParams(rewriteUrlObject.searchParams);
      if ("__nextDataReq" in internalEvent.query) {
        middlewareQuery.__nextDataReq = internalEvent.query.__nextDataReq;
      }
    }
  }
  if (!rewriteUrl && !responseHeaders.get("x-middleware-next")) {
    const body = result.body ?? emptyReadableStream();
    return {
      type: internalEvent.type,
      statusCode,
      headers: resHeaders,
      body,
      isBase64Encoded: false
    };
  }
  return {
    responseHeaders: resHeaders,
    url: newUrl,
    rawPath: new URL(newUrl).pathname,
    type: internalEvent.type,
    headers: { ...internalEvent.headers, ...reqHeaders },
    body: internalEvent.body,
    method: internalEvent.method,
    query: middlewareQuery,
    cookies: internalEvent.cookies,
    remoteAddress: internalEvent.remoteAddress,
    isExternalRewrite,
    rewriteStatusCode: rewriteUrl && !isExternalRewrite ? statusCode : void 0
  };
}

// node_modules/@opennextjs/aws/dist/core/routingHandler.js
var MIDDLEWARE_HEADER_PREFIX = "x-middleware-response-";
var MIDDLEWARE_HEADER_PREFIX_LEN = MIDDLEWARE_HEADER_PREFIX.length;
var INTERNAL_HEADER_PREFIX = "x-opennext-";
var INTERNAL_HEADER_INITIAL_URL = `${INTERNAL_HEADER_PREFIX}initial-url`;
var INTERNAL_HEADER_LOCALE = `${INTERNAL_HEADER_PREFIX}locale`;
var INTERNAL_HEADER_RESOLVED_ROUTES = `${INTERNAL_HEADER_PREFIX}resolved-routes`;
var INTERNAL_HEADER_REWRITE_STATUS_CODE = `${INTERNAL_HEADER_PREFIX}rewrite-status-code`;
var INTERNAL_EVENT_REQUEST_ID = `${INTERNAL_HEADER_PREFIX}request-id`;
var geoHeaderToNextHeader = {
  "x-open-next-city": "x-vercel-ip-city",
  "x-open-next-country": "x-vercel-ip-country",
  "x-open-next-region": "x-vercel-ip-country-region",
  "x-open-next-latitude": "x-vercel-ip-latitude",
  "x-open-next-longitude": "x-vercel-ip-longitude"
};
function applyMiddlewareHeaders(eventOrResult, middlewareHeaders) {
  const isResult = isInternalResult(eventOrResult);
  const headers = eventOrResult.headers;
  const keyPrefix = isResult ? "" : MIDDLEWARE_HEADER_PREFIX;
  Object.entries(middlewareHeaders).forEach(([key, value]) => {
    if (value) {
      headers[keyPrefix + key] = Array.isArray(value) ? value.join(",") : value;
    }
  });
}
async function routingHandler(event, { assetResolver }) {
  try {
    for (const [openNextGeoName, nextGeoName] of Object.entries(geoHeaderToNextHeader)) {
      const value = event.headers[openNextGeoName];
      if (value) {
        event.headers[nextGeoName] = value;
      }
    }
    for (const key of Object.keys(event.headers)) {
      if (key.startsWith(INTERNAL_HEADER_PREFIX) || key.startsWith(MIDDLEWARE_HEADER_PREFIX)) {
        delete event.headers[key];
      }
    }
    let headers = getNextConfigHeaders(event, ConfigHeaders);
    let eventOrResult = fixDataPage(event, BuildId);
    if (isInternalResult(eventOrResult)) {
      return eventOrResult;
    }
    const redirect = handleRedirects(eventOrResult, RoutesManifest.redirects);
    if (redirect) {
      redirect.headers.Location = normalizeLocationHeader(redirect.headers.Location, event.url, true);
      debug("redirect", redirect);
      return redirect;
    }
    const middlewareEventOrResult = await handleMiddleware(
      eventOrResult,
      // We need to pass the initial search without any decoding
      // TODO: we'd need to refactor InternalEvent to include the initial querystring directly
      // Should be done in another PR because it is a breaking change
      new URL(event.url).search
    );
    if (isInternalResult(middlewareEventOrResult)) {
      return middlewareEventOrResult;
    }
    const middlewareHeadersPrioritized = globalThis.openNextConfig.dangerous?.middlewareHeadersOverrideNextConfigHeaders ?? false;
    if (middlewareHeadersPrioritized) {
      headers = {
        ...headers,
        ...middlewareEventOrResult.responseHeaders
      };
    } else {
      headers = {
        ...middlewareEventOrResult.responseHeaders,
        ...headers
      };
    }
    let isExternalRewrite = middlewareEventOrResult.isExternalRewrite ?? false;
    eventOrResult = middlewareEventOrResult;
    if (!isExternalRewrite) {
      const beforeRewrite = handleRewrites(eventOrResult, RoutesManifest.rewrites.beforeFiles);
      eventOrResult = beforeRewrite.internalEvent;
      isExternalRewrite = beforeRewrite.isExternalRewrite;
      if (!isExternalRewrite) {
        const assetResult = await assetResolver?.maybeGetAssetResult?.(eventOrResult);
        if (assetResult) {
          applyMiddlewareHeaders(assetResult, headers);
          return assetResult;
        }
      }
    }
    const foundStaticRoute = staticRouteMatcher(eventOrResult.rawPath);
    const isStaticRoute = !isExternalRewrite && foundStaticRoute.length > 0;
    if (!(isStaticRoute || isExternalRewrite)) {
      const afterRewrite = handleRewrites(eventOrResult, RoutesManifest.rewrites.afterFiles);
      eventOrResult = afterRewrite.internalEvent;
      isExternalRewrite = afterRewrite.isExternalRewrite;
    }
    let isISR = false;
    if (!isExternalRewrite) {
      const fallbackResult = handleFallbackFalse(eventOrResult, PrerenderManifest);
      eventOrResult = fallbackResult.event;
      isISR = fallbackResult.isISR;
    }
    const foundDynamicRoute = dynamicRouteMatcher(eventOrResult.rawPath);
    const isDynamicRoute = !isExternalRewrite && foundDynamicRoute.length > 0;
    if (!(isDynamicRoute || isStaticRoute || isExternalRewrite)) {
      const fallbackRewrites = handleRewrites(eventOrResult, RoutesManifest.rewrites.fallback);
      eventOrResult = fallbackRewrites.internalEvent;
      isExternalRewrite = fallbackRewrites.isExternalRewrite;
    }
    const isNextImageRoute = eventOrResult.rawPath.startsWith("/_next/image");
    const isRouteFoundBeforeAllRewrites = isStaticRoute || isDynamicRoute || isExternalRewrite;
    if (!(isRouteFoundBeforeAllRewrites || isNextImageRoute || // We need to check again once all rewrites have been applied
    staticRouteMatcher(eventOrResult.rawPath).length > 0 || dynamicRouteMatcher(eventOrResult.rawPath).length > 0)) {
      eventOrResult = {
        ...eventOrResult,
        rawPath: "/404",
        url: constructNextUrl(eventOrResult.url, "/404"),
        headers: {
          ...eventOrResult.headers,
          "x-middleware-response-cache-control": "private, no-cache, no-store, max-age=0, must-revalidate"
        }
      };
    }
    if (globalThis.openNextConfig.dangerous?.enableCacheInterception && !isInternalResult(eventOrResult)) {
      debug("Cache interception enabled");
      eventOrResult = await cacheInterceptor(eventOrResult);
      if (isInternalResult(eventOrResult)) {
        applyMiddlewareHeaders(eventOrResult, headers);
        return eventOrResult;
      }
    }
    applyMiddlewareHeaders(eventOrResult, headers);
    const resolvedRoutes = [
      ...foundStaticRoute,
      ...foundDynamicRoute
    ];
    debug("resolvedRoutes", resolvedRoutes);
    return {
      internalEvent: eventOrResult,
      isExternalRewrite,
      origin: false,
      isISR,
      resolvedRoutes,
      initialURL: event.url,
      locale: NextConfig.i18n ? detectLocale(eventOrResult, NextConfig.i18n) : void 0,
      rewriteStatusCode: middlewareEventOrResult.rewriteStatusCode
    };
  } catch (e) {
    error("Error in routingHandler", e);
    return {
      internalEvent: {
        type: "core",
        method: "GET",
        rawPath: "/500",
        url: constructNextUrl(event.url, "/500"),
        headers: {
          ...event.headers
        },
        query: event.query,
        cookies: event.cookies,
        remoteAddress: event.remoteAddress
      },
      isExternalRewrite: false,
      origin: false,
      isISR: false,
      resolvedRoutes: [],
      initialURL: event.url,
      locale: NextConfig.i18n ? detectLocale(event, NextConfig.i18n) : void 0
    };
  }
}
function isInternalResult(eventOrResult) {
  return eventOrResult != null && "statusCode" in eventOrResult;
}

// node_modules/@opennextjs/aws/dist/adapters/middleware.js
globalThis.internalFetch = fetch;
globalThis.__openNextAls = new AsyncLocalStorage();
var defaultHandler = async (internalEvent, options) => {
  const middlewareConfig = globalThis.openNextConfig.middleware;
  const originResolver = await resolveOriginResolver(middlewareConfig?.originResolver);
  const externalRequestProxy = await resolveProxyRequest(middlewareConfig?.override?.proxyExternalRequest);
  const assetResolver = await resolveAssetResolver(middlewareConfig?.assetResolver);
  const requestId = Math.random().toString(36);
  return runWithOpenNextRequestContext({
    isISRRevalidation: internalEvent.headers["x-isr"] === "1",
    waitUntil: options?.waitUntil,
    requestId
  }, async () => {
    const result = await routingHandler(internalEvent, { assetResolver });
    if ("internalEvent" in result) {
      debug("Middleware intercepted event", internalEvent);
      if (!result.isExternalRewrite) {
        const origin = await originResolver.resolve(result.internalEvent.rawPath);
        return {
          type: "middleware",
          internalEvent: {
            ...result.internalEvent,
            headers: {
              ...result.internalEvent.headers,
              [INTERNAL_HEADER_INITIAL_URL]: internalEvent.url,
              [INTERNAL_HEADER_RESOLVED_ROUTES]: JSON.stringify(result.resolvedRoutes),
              [INTERNAL_EVENT_REQUEST_ID]: requestId,
              [INTERNAL_HEADER_REWRITE_STATUS_CODE]: String(result.rewriteStatusCode)
            }
          },
          isExternalRewrite: result.isExternalRewrite,
          origin,
          isISR: result.isISR,
          initialURL: result.initialURL,
          resolvedRoutes: result.resolvedRoutes
        };
      }
      try {
        return externalRequestProxy.proxy(result.internalEvent);
      } catch (e) {
        error("External request failed.", e);
        return {
          type: "middleware",
          internalEvent: {
            ...result.internalEvent,
            headers: {
              ...result.internalEvent.headers,
              [INTERNAL_EVENT_REQUEST_ID]: requestId
            },
            rawPath: "/500",
            url: constructNextUrl(result.internalEvent.url, "/500"),
            method: "GET"
          },
          // On error we need to rewrite to the 500 page which is an internal rewrite
          isExternalRewrite: false,
          origin: false,
          isISR: result.isISR,
          initialURL: result.internalEvent.url,
          resolvedRoutes: [{ route: "/500", type: "page" }]
        };
      }
    }
    if (process.env.OPEN_NEXT_REQUEST_ID_HEADER || globalThis.openNextDebug) {
      result.headers[INTERNAL_EVENT_REQUEST_ID] = requestId;
    }
    debug("Middleware response", result);
    return result;
  });
};
var handler2 = await createGenericHandler({
  handler: defaultHandler,
  type: "middleware"
});
var middleware_default = {
  fetch: handler2
};
export {
  middleware_default as default,
  handler2 as handler
};
