(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/drivaq-web-app/node_modules/@swc/helpers/esm/_get_prototype_of.js [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "_",
    ()=>_get_prototype_of
]);
function _get_prototype_of(o) {
    _get_prototype_of = Object.setPrototypeOf ? Object.getPrototypeOf : function getPrototypeOf(o) {
        return o.__proto__ || Object.getPrototypeOf(o);
    };
    return _get_prototype_of(o);
}
;
}),
"[project]/drivaq-web-app/node_modules/@swc/helpers/esm/_is_native_reflect_construct.js [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "_",
    ()=>_is_native_reflect_construct
]);
function _is_native_reflect_construct() {
    // Since Reflect.construct can't be properly polyfilled, some
    // implementations (e.g. core-js@2) don't set the correct internal slots.
    // Those polyfills don't allow us to subclass built-ins, so we need to
    // use our fallback implementation.
    try {
        // If the internal slots aren't set, this throws an error similar to
        //   TypeError: this is not a Boolean object.
        var result = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function() {}));
    } catch (_) {}
    return (_is_native_reflect_construct = function _is_native_reflect_construct() {
        return !!result;
    })();
}
;
}),
"[project]/drivaq-web-app/node_modules/@swc/helpers/esm/_assert_this_initialized.js [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "_",
    ()=>_assert_this_initialized
]);
function _assert_this_initialized(self) {
    if (self === void 0) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
    return self;
}
;
}),
"[project]/drivaq-web-app/node_modules/@swc/helpers/esm/_possible_constructor_return.js [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "_",
    ()=>_possible_constructor_return
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_assert_this_initialized$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/drivaq-web-app/node_modules/@swc/helpers/esm/_assert_this_initialized.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_type_of$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/drivaq-web-app/node_modules/@swc/helpers/esm/_type_of.js [app-client] (ecmascript)");
;
;
function _possible_constructor_return(self, call) {
    if (call && ((0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_type_of$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(call) === "object" || typeof call === "function")) return call;
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_assert_this_initialized$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(self);
}
;
}),
"[project]/drivaq-web-app/node_modules/@swc/helpers/esm/_call_super.js [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "_",
    ()=>_call_super
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_get_prototype_of$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/drivaq-web-app/node_modules/@swc/helpers/esm/_get_prototype_of.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_is_native_reflect_construct$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/drivaq-web-app/node_modules/@swc/helpers/esm/_is_native_reflect_construct.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_possible_constructor_return$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/drivaq-web-app/node_modules/@swc/helpers/esm/_possible_constructor_return.js [app-client] (ecmascript)");
;
;
;
function _call_super(_this, derived, args) {
    // Super
    derived = (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_get_prototype_of$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(derived);
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_possible_constructor_return$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(_this, (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_is_native_reflect_construct$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])() ? Reflect.construct(derived, args || [], (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_get_prototype_of$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(_this).constructor) : derived.apply(_this, args));
}
;
}),
"[project]/drivaq-web-app/node_modules/@swc/helpers/esm/_class_call_check.js [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "_",
    ()=>_class_call_check
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_instanceof$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/drivaq-web-app/node_modules/@swc/helpers/esm/_instanceof.js [app-client] (ecmascript)");
;
function _class_call_check(instance, Constructor) {
    if (!(0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_instanceof$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(instance, Constructor)) throw new TypeError("Cannot call a class as a function");
}
;
}),
"[project]/drivaq-web-app/node_modules/@swc/helpers/esm/_create_class.js [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "_",
    ()=>_create_class
]);
function _defineProperties(target, props) {
    for(var i = 0; i < props.length; i++){
        var descriptor = props[i];
        descriptor.enumerable = descriptor.enumerable || false;
        descriptor.configurable = true;
        if ("value" in descriptor) descriptor.writable = true;
        Object.defineProperty(target, descriptor.key, descriptor);
    }
}
function _create_class(Constructor, protoProps, staticProps) {
    if (protoProps) _defineProperties(Constructor.prototype, protoProps);
    if (staticProps) _defineProperties(Constructor, staticProps);
    return Constructor;
}
;
}),
"[project]/drivaq-web-app/node_modules/@swc/helpers/esm/_set_prototype_of.js [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "_",
    ()=>_set_prototype_of
]);
function _set_prototype_of(o, p) {
    _set_prototype_of = Object.setPrototypeOf || function setPrototypeOf(o, p) {
        o.__proto__ = p;
        return o;
    };
    return _set_prototype_of(o, p);
}
;
}),
"[project]/drivaq-web-app/node_modules/@swc/helpers/esm/_inherits.js [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "_",
    ()=>_inherits
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_set_prototype_of$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/drivaq-web-app/node_modules/@swc/helpers/esm/_set_prototype_of.js [app-client] (ecmascript)");
;
function _inherits(subClass, superClass) {
    if (typeof superClass !== "function" && superClass !== null) {
        throw new TypeError("Super expression must either be null or a function");
    }
    subClass.prototype = Object.create(superClass && superClass.prototype, {
        constructor: {
            value: subClass,
            writable: true,
            configurable: true
        }
    });
    if (superClass) (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_set_prototype_of$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(subClass, superClass);
}
;
}),
"[project]/drivaq-web-app/node_modules/@react-google-maps/api/dist/esm.js [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Autocomplete",
    ()=>Autocomplete,
    "BicyclingLayer",
    ()=>BicyclingLayer,
    "BicyclingLayerF",
    ()=>BicyclingLayerF,
    "Circle",
    ()=>Circle,
    "CircleF",
    ()=>CircleF,
    "Data",
    ()=>Data,
    "DataF",
    ()=>DataF,
    "DirectionsRenderer",
    ()=>DirectionsRenderer,
    "DirectionsService",
    ()=>DirectionsService,
    "DistanceMatrixService",
    ()=>DistanceMatrixService,
    "DrawingManager",
    ()=>DrawingManager,
    "DrawingManagerF",
    ()=>DrawingManagerF,
    "FLOAT_PANE",
    ()=>FLOAT_PANE,
    "GoogleMap",
    ()=>GoogleMap,
    "GoogleMapsMarkerClusterer",
    ()=>index_esm,
    "GoogleMarkerClusterer",
    ()=>GoogleMarkerClusterer$1,
    "GroundOverlay",
    ()=>GroundOverlay,
    "GroundOverlayF",
    ()=>GroundOverlayF,
    "HeatmapLayer",
    ()=>HeatmapLayer,
    "HeatmapLayerF",
    ()=>HeatmapLayerF,
    "InfoBox",
    ()=>InfoBoxComponent,
    "InfoBoxF",
    ()=>InfoBoxF,
    "InfoWindow",
    ()=>InfoWindow,
    "InfoWindowF",
    ()=>InfoWindowF,
    "KmlLayer",
    ()=>KmlLayer,
    "LoadScript",
    ()=>LoadScript,
    "LoadScriptNext",
    ()=>LoadScriptNext$1,
    "MAP_PANE",
    ()=>MAP_PANE,
    "MARKER_LAYER",
    ()=>MARKER_LAYER,
    "MapContext",
    ()=>MapContext,
    "Marker",
    ()=>Marker,
    "MarkerClusterer",
    ()=>ClustererComponent,
    "MarkerClustererF",
    ()=>MarkerClustererF,
    "MarkerF",
    ()=>MarkerF,
    "OVERLAY_LAYER",
    ()=>OVERLAY_LAYER,
    "OVERLAY_MOUSE_TARGET",
    ()=>OVERLAY_MOUSE_TARGET,
    "OverlayView",
    ()=>OverlayView,
    "OverlayViewF",
    ()=>OverlayViewF,
    "Polygon",
    ()=>Polygon,
    "PolygonF",
    ()=>PolygonF,
    "Polyline",
    ()=>Polyline,
    "PolylineF",
    ()=>PolylineF,
    "Rectangle",
    ()=>Rectangle,
    "RectangleF",
    ()=>RectangleF,
    "StandaloneSearchBox",
    ()=>StandaloneSearchBox,
    "StreetViewPanorama",
    ()=>StreetViewPanorama,
    "StreetViewService",
    ()=>StreetViewService,
    "TrafficLayer",
    ()=>TrafficLayer,
    "TrafficLayerF",
    ()=>TrafficLayerF,
    "TransitLayer",
    ()=>TransitLayer,
    "TransitLayerF",
    ()=>TransitLayerF,
    "useGoogleMap",
    ()=>useGoogleMap,
    "useJsApiLoader",
    ()=>useJsApiLoader,
    "useLoadScript",
    ()=>useLoadScript
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = /*#__PURE__*/ __turbopack_context__.i("[project]/drivaq-web-app/node_modules/next/dist/build/polyfills/process.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_call_super$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/drivaq-web-app/node_modules/@swc/helpers/esm/_call_super.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_class_call_check$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/drivaq-web-app/node_modules/@swc/helpers/esm/_class_call_check.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_create_class$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/drivaq-web-app/node_modules/@swc/helpers/esm/_create_class.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_inherits$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/drivaq-web-app/node_modules/@swc/helpers/esm/_inherits.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_instanceof$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/drivaq-web-app/node_modules/@swc/helpers/esm/_instanceof.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_sliced_to_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/drivaq-web-app/node_modules/@swc/helpers/esm/_sliced_to_array.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_to_consumable_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/drivaq-web-app/node_modules/@swc/helpers/esm/_to_consumable_array.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_type_of$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/drivaq-web-app/node_modules/@swc/helpers/esm/_type_of.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$tslib$2f$tslib$2e$es6$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$5f$_generator__as__$5f3e$__ = __turbopack_context__.i("[project]/drivaq-web-app/node_modules/tslib/tslib.es6.mjs [app-client] (ecmascript) <export __generator as _>");
var __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/drivaq-web-app/node_modules/next/dist/compiled/react/jsx-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/drivaq-web-app/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2d$dom$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/drivaq-web-app/node_modules/next/dist/compiled/react-dom/index.js [app-client] (ecmascript)");
;
;
;
;
;
;
;
;
;
;
;
;
;
function _typeof(o) {
    "@babel/helpers - typeof";
    return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function _typeof(o) {
        return typeof o;
    } : function(o) {
        return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o;
    }, _typeof(o);
}
function toPrimitive(t, r) {
    if ("object" != _typeof(t) || !t) return t;
    var e = t[Symbol.toPrimitive];
    if (void 0 !== e) {
        var i = e.call(t, r || "default");
        if ("object" != _typeof(i)) return i;
        throw new TypeError("@@toPrimitive must return a primitive value.");
    }
    return ("string" === r ? String : Number)(t);
}
function toPropertyKey(t) {
    var i = toPrimitive(t, "string");
    return "symbol" == _typeof(i) ? i : i + "";
}
function _defineProperty(e, r, t) {
    return (r = toPropertyKey(r)) in e ? Object.defineProperty(e, r, {
        value: t,
        enumerable: !0,
        configurable: !0,
        writable: !0
    }) : e[r] = t, e;
}
function getDefaultExportFromCjs$1(x) {
    return x && x.__esModule && Object.prototype.hasOwnProperty.call(x, 'default') ? x['default'] : x;
}
/**
 * Copyright (c) 2013-present, Facebook, Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */ var invariant_1;
var hasRequiredInvariant;
function requireInvariant() {
    if (hasRequiredInvariant) return invariant_1;
    hasRequiredInvariant = 1;
    /**
   * Use invariant() to assert state which your program assumes to be true.
   *
   * Provide sprintf-style format (only %s is supported) and arguments
   * to provide information about what broke and what you were
   * expecting.
   *
   * The invariant message will be stripped in production, but the invariant
   * will remain to ensure logic does not differ in production.
   */ var NODE_ENV = ("TURBOPACK compile-time value", "development");
    var invariant = function invariant(condition, format, a, b, c, d, e, f) {
        if ("TURBOPACK compile-time truthy", 1) {
            if (format === undefined) {
                throw new Error('invariant requires an error message argument');
            }
        }
        if (!condition) {
            var error;
            if (format === undefined) {
                error = new Error('Minified exception occurred; use the non-minified dev environment ' + 'for the full error message and additional helpful warnings.');
            } else {
                var args = [
                    a,
                    b,
                    c,
                    d,
                    e,
                    f
                ];
                var argIndex = 0;
                error = new Error(format.replace(/%s/g, function() {
                    return args[argIndex++];
                }));
                error.name = 'Invariant Violation';
            }
            error.framesToPop = 1; // we don't care about invariant's own frame
            throw error;
        }
    };
    invariant_1 = invariant;
    return invariant_1;
}
var invariantExports = requireInvariant();
var invariant = /*@__PURE__*/ getDefaultExportFromCjs$1(invariantExports);
var MapContext = (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createContext"])(null);
function useGoogleMap() {
    invariant(!!__TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useContext"], 'useGoogleMap is React hook and requires React version 16.8+');
    var map = (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useContext"])(MapContext);
    invariant(!!map, 'useGoogleMap needs a GoogleMap available up in the tree');
    return map;
}
// eslint-disable-next-line @typescript-eslint/no-explicit-any
function reduce(obj, fn, acc) {
    return Object.keys(obj).reduce(function reducer(newAcc, key) {
        return fn(newAcc, obj[key], key);
    }, acc);
}
// eslint-disable-next-line @typescript-eslint/no-explicit-any
function forEach(obj, fn) {
    Object.keys(obj).forEach(function(key) {
        return fn(obj[key], key);
    });
}
/* global google */ /* eslint-disable filenames/match-regex */ function applyUpdaterToNextProps(// eslint-disable-next-line @typescript-eslint/no-explicit-any
updaterMap, // eslint-disable-next-line @typescript-eslint/no-explicit-any
prevProps, // eslint-disable-next-line @typescript-eslint/no-explicit-any
nextProps, // eslint-disable-next-line @typescript-eslint/no-explicit-any
instance) {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    var map = {};
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    var iter = function(fn, key) {
        var nextValue = nextProps[key];
        if (nextValue !== prevProps[key]) {
            map[key] = nextValue;
            fn(instance, nextValue);
        }
    };
    forEach(updaterMap, iter);
    return map;
}
function registerEvents(// eslint-disable-next-line @typescript-eslint/no-explicit-any
props, // eslint-disable-next-line @typescript-eslint/no-explicit-any
instance, eventMap) {
    var registeredList = reduce(eventMap, function reducer(acc, googleEventName, // eslint-disable-next-line @typescript-eslint/no-explicit-any
    onEventName) {
        if (typeof props[onEventName] === 'function') {
            acc.push(google.maps.event.addListener(instance, googleEventName, props[onEventName]));
        }
        return acc;
    }, []);
    return registeredList;
}
function unregisterEvent(registered) {
    google.maps.event.removeListener(registered);
}
function unregisterEvents() {
    var events = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : [];
    events.forEach(unregisterEvent);
}
function applyUpdatersToPropsAndRegisterEvents(_ref) {
    var updaterMap = _ref.updaterMap, eventMap = _ref.eventMap, prevProps = _ref.prevProps, nextProps = _ref.nextProps, instance = _ref.instance;
    var registeredEvents = registerEvents(nextProps, instance, eventMap);
    applyUpdaterToNextProps(updaterMap, prevProps, nextProps, instance);
    return registeredEvents;
}
var eventMap$i = {
    onDblClick: 'dblclick',
    onDragEnd: 'dragend',
    onDragStart: 'dragstart',
    onMapTypeIdChanged: 'maptypeid_changed',
    onMouseMove: 'mousemove',
    onMouseOut: 'mouseout',
    onMouseOver: 'mouseover',
    onMouseDown: 'mousedown',
    onMouseUp: 'mouseup',
    onRightClick: 'rightclick',
    onTilesLoaded: 'tilesloaded',
    onBoundsChanged: 'bounds_changed',
    onCenterChanged: 'center_changed',
    onClick: 'click',
    onDrag: 'drag',
    onHeadingChanged: 'heading_changed',
    onIdle: 'idle',
    onProjectionChanged: 'projection_changed',
    onResize: 'resize',
    onTiltChanged: 'tilt_changed',
    onZoomChanged: 'zoom_changed'
};
var updaterMap$i = {
    extraMapTypes: function extraMapTypes(map, extra) {
        extra.forEach(function forEachExtra(it, i) {
            map.mapTypes.set(String(i), it);
        });
    },
    center: function center(map, _center) {
        map.setCenter(_center);
    },
    clickableIcons: function clickableIcons(map, clickable) {
        map.setClickableIcons(clickable);
    },
    heading: function heading(map, _heading) {
        map.setHeading(_heading);
    },
    mapTypeId: function mapTypeId(map, _mapTypeId) {
        map.setMapTypeId(_mapTypeId);
    },
    options: function options(map, _options) {
        map.setOptions(_options);
    },
    streetView: function streetView(map, _streetView) {
        map.setStreetView(_streetView);
    },
    tilt: function tilt(map, _tilt) {
        map.setTilt(_tilt);
    },
    zoom: function zoom(map, _zoom) {
        map.setZoom(_zoom);
    }
};
// TODO: unfinished!
function GoogleMapFunctional(_ref) {
    var children = _ref.children, options = _ref.options, id = _ref.id, mapContainerStyle = _ref.mapContainerStyle, mapContainerClassName = _ref.mapContainerClassName, center = _ref.center, // clickableIcons,
    // extraMapTypes,
    // heading,
    // mapTypeId,
    onClick = _ref.onClick, onDblClick = _ref.onDblClick, onDrag = _ref.onDrag, onDragEnd = _ref.onDragEnd, onDragStart = _ref.onDragStart, onMouseMove = _ref.onMouseMove, onMouseOut = _ref.onMouseOut, onMouseOver = _ref.onMouseOver, onMouseDown = _ref.onMouseDown, onMouseUp = _ref.onMouseUp, onRightClick = _ref.onRightClick, // onMapTypeIdChanged,
    // onTilesLoaded,
    // onBoundsChanged,
    onCenterChanged = _ref.onCenterChanged, // onHeadingChanged,
    // onIdle,
    // onProjectionChanged,
    // onResize,
    // onTiltChanged,
    // onZoomChanged,
    onLoad = _ref.onLoad, onUnmount = _ref.onUnmount;
    var _useState = (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_sliced_to_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null), 2), map = _useState[0], setMap = _useState[1];
    var ref = (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    // const [extraMapTypesListener, setExtraMapTypesListener] = useState<google.maps.MapsEventListener | null>(null)
    var _useState1 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_sliced_to_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null), 2), centerChangedListener = _useState1[0], setCenterChangedListener = _useState1[1];
    var _useState2 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_sliced_to_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null), 2), dblclickListener = _useState2[0], setDblclickListener = _useState2[1];
    var _useState3 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_sliced_to_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null), 2), dragendListener = _useState3[0], setDragendListener = _useState3[1];
    var _useState4 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_sliced_to_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null), 2), dragstartListener = _useState4[0], setDragstartListener = _useState4[1];
    var _useState5 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_sliced_to_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null), 2), mousedownListener = _useState5[0], setMousedownListener = _useState5[1];
    var _useState6 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_sliced_to_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null), 2), mousemoveListener = _useState6[0], setMousemoveListener = _useState6[1];
    var _useState7 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_sliced_to_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null), 2), mouseoutListener = _useState7[0], setMouseoutListener = _useState7[1];
    var _useState8 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_sliced_to_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null), 2), mouseoverListener = _useState8[0], setMouseoverListener = _useState8[1];
    var _useState9 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_sliced_to_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null), 2), mouseupListener = _useState9[0], setMouseupListener = _useState9[1];
    var _useState10 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_sliced_to_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null), 2), rightclickListener = _useState10[0], setRightclickListener = _useState10[1];
    var _useState11 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_sliced_to_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null), 2), clickListener = _useState11[0], setClickListener = _useState11[1];
    var _useState12 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_sliced_to_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null), 2), dragListener = _useState12[0], setDragListener = _useState12[1];
    // Order does matter
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "GoogleMapFunctional.useEffect": function() {
            if (options && map !== null) {
                map.setOptions(options);
            }
        }
    }["GoogleMapFunctional.useEffect"], [
        map,
        options
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "GoogleMapFunctional.useEffect": function() {
            if (map !== null && typeof center !== 'undefined') {
                map.setCenter(center);
            }
        }
    }["GoogleMapFunctional.useEffect"], [
        map,
        center
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "GoogleMapFunctional.useEffect": function() {
            if (map && onDblClick) {
                if (dblclickListener !== null) {
                    google.maps.event.removeListener(dblclickListener);
                }
                setDblclickListener(google.maps.event.addListener(map, 'dblclick', onDblClick));
            }
        }
    }["GoogleMapFunctional.useEffect"], [
        onDblClick
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "GoogleMapFunctional.useEffect": function() {
            if (map && onDragEnd) {
                if (dragendListener !== null) {
                    google.maps.event.removeListener(dragendListener);
                }
                setDragendListener(google.maps.event.addListener(map, 'dragend', onDragEnd));
            }
        }
    }["GoogleMapFunctional.useEffect"], [
        onDragEnd
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "GoogleMapFunctional.useEffect": function() {
            if (map && onDragStart) {
                if (dragstartListener !== null) {
                    google.maps.event.removeListener(dragstartListener);
                }
                setDragstartListener(google.maps.event.addListener(map, 'dragstart', onDragStart));
            }
        }
    }["GoogleMapFunctional.useEffect"], [
        onDragStart
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "GoogleMapFunctional.useEffect": function() {
            if (map && onMouseDown) {
                if (mousedownListener !== null) {
                    google.maps.event.removeListener(mousedownListener);
                }
                setMousedownListener(google.maps.event.addListener(map, 'mousedown', onMouseDown));
            }
        }
    }["GoogleMapFunctional.useEffect"], [
        onMouseDown
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "GoogleMapFunctional.useEffect": function() {
            if (map && onMouseMove) {
                if (mousemoveListener !== null) {
                    google.maps.event.removeListener(mousemoveListener);
                }
                setMousemoveListener(google.maps.event.addListener(map, 'mousemove', onMouseMove));
            }
        }
    }["GoogleMapFunctional.useEffect"], [
        onMouseMove
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "GoogleMapFunctional.useEffect": function() {
            if (map && onMouseOut) {
                if (mouseoutListener !== null) {
                    google.maps.event.removeListener(mouseoutListener);
                }
                setMouseoutListener(google.maps.event.addListener(map, 'mouseout', onMouseOut));
            }
        }
    }["GoogleMapFunctional.useEffect"], [
        onMouseOut
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "GoogleMapFunctional.useEffect": function() {
            if (map && onMouseOver) {
                if (mouseoverListener !== null) {
                    google.maps.event.removeListener(mouseoverListener);
                }
                setMouseoverListener(google.maps.event.addListener(map, 'mouseover', onMouseOver));
            }
        }
    }["GoogleMapFunctional.useEffect"], [
        onMouseOver
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "GoogleMapFunctional.useEffect": function() {
            if (map && onMouseUp) {
                if (mouseupListener !== null) {
                    google.maps.event.removeListener(mouseupListener);
                }
                setMouseupListener(google.maps.event.addListener(map, 'mouseup', onMouseUp));
            }
        }
    }["GoogleMapFunctional.useEffect"], [
        onMouseUp
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "GoogleMapFunctional.useEffect": function() {
            if (map && onRightClick) {
                if (rightclickListener !== null) {
                    google.maps.event.removeListener(rightclickListener);
                }
                setRightclickListener(google.maps.event.addListener(map, 'rightclick', onRightClick));
            }
        }
    }["GoogleMapFunctional.useEffect"], [
        onRightClick
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "GoogleMapFunctional.useEffect": function() {
            if (map && onClick) {
                if (clickListener !== null) {
                    google.maps.event.removeListener(clickListener);
                }
                setClickListener(google.maps.event.addListener(map, 'click', onClick));
            }
        }
    }["GoogleMapFunctional.useEffect"], [
        onClick
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "GoogleMapFunctional.useEffect": function() {
            if (map && onDrag) {
                if (dragListener !== null) {
                    google.maps.event.removeListener(dragListener);
                }
                setDragListener(google.maps.event.addListener(map, 'drag', onDrag));
            }
        }
    }["GoogleMapFunctional.useEffect"], [
        onDrag
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "GoogleMapFunctional.useEffect": function() {
            if (map && onCenterChanged) {
                if (centerChangedListener !== null) {
                    google.maps.event.removeListener(centerChangedListener);
                }
                setCenterChangedListener(google.maps.event.addListener(map, 'center_changed', onCenterChanged));
            }
        }
    }["GoogleMapFunctional.useEffect"], [
        onClick
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "GoogleMapFunctional.useEffect": function() {
            var map = ref.current === null ? null : new google.maps.Map(ref.current, options);
            setMap(map);
            if (map !== null && onLoad) {
                onLoad(map);
            }
            return ({
                "GoogleMapFunctional.useEffect": function() {
                    if (map !== null) {
                        if (onUnmount) {
                            onUnmount(map);
                        }
                    }
                }
            })["GoogleMapFunctional.useEffect"];
        }
    }["GoogleMapFunctional.useEffect"], []);
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])("div", {
        id: id,
        ref: ref,
        style: mapContainerStyle,
        className: mapContainerClassName,
        children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(MapContext.Provider, {
            value: map,
            children: map !== null ? children : null
        })
    });
}
(0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["memo"])(GoogleMapFunctional);
var GoogleMap = /*#__PURE__*/ function(PureComponent) {
    "use strict";
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_inherits$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(GoogleMap, PureComponent);
    function GoogleMap() {
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_class_call_check$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(this, GoogleMap);
        var _this;
        _this = (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_call_super$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(this, GoogleMap, arguments);
        _defineProperty(_this, "state", {
            map: null
        });
        _defineProperty(_this, "registeredEvents", []);
        _defineProperty(_this, "mapRef", null);
        _defineProperty(_this, "getInstance", function() {
            if (_this.mapRef === null) {
                return null;
            }
            return new google.maps.Map(_this.mapRef, _this.props.options);
        });
        _defineProperty(_this, "panTo", function(latLng) {
            var map = _this.getInstance();
            if (map) {
                map.panTo(latLng);
            }
        });
        _defineProperty(_this, "setMapCallback", function() {
            if (_this.state.map !== null) {
                if (_this.props.onLoad) {
                    _this.props.onLoad(_this.state.map);
                }
            }
        });
        _defineProperty(_this, "getRef", function(ref) {
            _this.mapRef = ref;
        });
        return _this;
    }
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_create_class$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(GoogleMap, [
        {
            key: "componentDidMount",
            value: function componentDidMount() {
                var map = this.getInstance();
                this.registeredEvents = applyUpdatersToPropsAndRegisterEvents({
                    updaterMap: updaterMap$i,
                    eventMap: eventMap$i,
                    prevProps: {},
                    nextProps: this.props,
                    instance: map
                });
                this.setState(function setMap() {
                    return {
                        map: map
                    };
                }, this.setMapCallback);
            }
        },
        {
            key: "componentDidUpdate",
            value: function componentDidUpdate(prevProps) {
                if (this.state.map !== null) {
                    unregisterEvents(this.registeredEvents);
                    this.registeredEvents = applyUpdatersToPropsAndRegisterEvents({
                        updaterMap: updaterMap$i,
                        eventMap: eventMap$i,
                        prevProps: prevProps,
                        nextProps: this.props,
                        instance: this.state.map
                    });
                }
            }
        },
        {
            key: "componentWillUnmount",
            value: function componentWillUnmount() {
                if (this.state.map !== null) {
                    if (this.props.onUnmount) {
                        this.props.onUnmount(this.state.map);
                    }
                    unregisterEvents(this.registeredEvents);
                }
            }
        },
        {
            key: "render",
            value: function render() {
                return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])("div", {
                    id: this.props.id,
                    ref: this.getRef,
                    style: this.props.mapContainerStyle,
                    className: this.props.mapContainerClassName,
                    children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(MapContext.Provider, {
                        value: this.state.map,
                        children: this.state.map !== null ? this.props.children : null
                    })
                });
            }
        }
    ]);
    return GoogleMap;
}(__TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["PureComponent"]);
function asyncGeneratorStep(n, t, e, r, o, a, c) {
    try {
        var i = n[a](c), u = i.value;
    } catch (n) {
        return void e(n);
    }
    i.done ? t(u) : Promise.resolve(u).then(r, o);
}
function _asyncToGenerator(n) {
    return function() {
        var t = this, e = arguments;
        return new Promise(function(r, o) {
            var a = n.apply(t, e);
            function _next(n) {
                asyncGeneratorStep(a, r, o, _next, _throw, "next", n);
            }
            function _throw(n) {
                asyncGeneratorStep(a, r, o, _next, _throw, "throw", n);
            }
            _next(void 0);
        });
    };
}
function makeLoadScriptUrl(_ref) {
    var googleMapsApiKey = _ref.googleMapsApiKey, googleMapsClientId = _ref.googleMapsClientId, _ref_version = _ref.version, version = _ref_version === void 0 ? 'weekly' : _ref_version, language = _ref.language, region = _ref.region, libraries = _ref.libraries, channel = _ref.channel, mapIds = _ref.mapIds, authReferrerPolicy = _ref.authReferrerPolicy, _ref_apiUrl = _ref.apiUrl, apiUrl = _ref_apiUrl === void 0 ? 'https://maps.googleapis.com' : _ref_apiUrl;
    var params = [];
    invariant(googleMapsApiKey && googleMapsClientId || !(googleMapsApiKey && googleMapsClientId), 'You need to specify either googleMapsApiKey or googleMapsClientId for @react-google-maps/api load script to work. You cannot use both at the same time.');
    if (googleMapsApiKey) {
        params.push("key=".concat(googleMapsApiKey));
    } else if (googleMapsClientId) {
        params.push("client=".concat(googleMapsClientId));
    }
    if (version) {
        params.push("v=".concat(version));
    }
    if (language) {
        params.push("language=".concat(language));
    }
    if (region) {
        params.push("region=".concat(region));
    }
    if (libraries && libraries.length) {
        params.push("libraries=".concat(libraries.sort().join(',')));
    }
    if (channel) {
        params.push("channel=".concat(channel));
    }
    if (mapIds && mapIds.length) {
        params.push("map_ids=".concat(mapIds.join(',')));
    }
    if (authReferrerPolicy) {
        params.push("auth_referrer_policy=".concat(authReferrerPolicy));
    }
    params.push('loading=async');
    params.push('callback=initMap');
    return "".concat(apiUrl, "/maps/api/js?").concat(params.join('&'));
}
var isBrowser = typeof document !== 'undefined';
function injectScript(_ref) {
    var url = _ref.url, id = _ref.id, nonce = _ref.nonce;
    if (!isBrowser) {
        return Promise.reject(new Error('document is undefined'));
    }
    return new Promise(function injectScriptCallback(resolve, reject) {
        var existingScript = document.getElementById(id);
        var windowWithGoogleMap = window;
        if (existingScript) {
            // Same script id/url: keep same script
            var dataStateAttribute = existingScript.getAttribute('data-state');
            if (existingScript.src === url && dataStateAttribute !== 'error') {
                if (dataStateAttribute === 'ready') {
                    return resolve(id);
                } else {
                    var originalInitMap = windowWithGoogleMap.initMap;
                    var originalErrorCallback = existingScript.onerror;
                    windowWithGoogleMap.initMap = function initMap() {
                        if (originalInitMap) {
                            originalInitMap();
                        }
                        resolve(id);
                    };
                    existingScript.onerror = function(err) {
                        if (originalErrorCallback) {
                            originalErrorCallback(err);
                        }
                        reject(err);
                    };
                    return;
                }
            } else {
                existingScript.remove();
            }
        }
        var script = document.createElement('script');
        script.type = 'text/javascript';
        script.src = url;
        script.id = id;
        script.async = true;
        script.nonce = nonce || '';
        script.onerror = function onerror(err) {
            script.setAttribute('data-state', 'error');
            reject(err);
        };
        windowWithGoogleMap.initMap = function onload() {
            script.setAttribute('data-state', 'ready');
            resolve(id);
        };
        document.head.appendChild(script);
    })["catch"](function(err) {
        console.error('injectScript error: ', err);
        throw err;
    });
}
function isGoogleFontStyle(element) {
    // 'Roboto' or 'Google Sans Text' font download
    var href = element.href;
    if (href && (href.indexOf('https://fonts.googleapis.com/css?family=Roboto') === 0 || href.indexOf('https://fonts.googleapis.com/css?family=Google+Sans+Text') === 0)) {
        return true;
    }
    // font style elements
    if (// eslint-disable-next-line @typescript-eslint/ban-ts-comment
    // @ts-ignore
    element.tagName.toLowerCase() === 'style' && // eslint-disable-next-line @typescript-eslint/ban-ts-comment
    // @ts-ignore
    element.styleSheet && // eslint-disable-next-line @typescript-eslint/ban-ts-comment
    // @ts-ignore
    element.styleSheet.cssText && // eslint-disable-next-line @typescript-eslint/ban-ts-comment
    // @ts-ignore
    element.styleSheet.cssText.replace('\r\n', '').indexOf('.gm-style') === 0) {
        // eslint-disable-next-line @typescript-eslint/ban-ts-comment
        // @ts-ignore
        element.styleSheet.cssText = '';
        return true;
    }
    // font style elements for other browsers
    if (// eslint-disable-next-line @typescript-eslint/ban-ts-comment
    // @ts-ignore
    element.tagName.toLowerCase() === 'style' && // eslint-disable-next-line @typescript-eslint/ban-ts-comment
    // @ts-ignore
    element.innerHTML && // eslint-disable-next-line @typescript-eslint/ban-ts-comment
    // @ts-ignore
    element.innerHTML.replace('\r\n', '').indexOf('.gm-style') === 0) {
        // eslint-disable-next-line @typescript-eslint/ban-ts-comment
        // @ts-ignore
        element.innerHTML = '';
        return true;
    }
    // when google tries to add empty style
    if (// eslint-disable-next-line @typescript-eslint/ban-ts-comment
    // @ts-ignore
    element.tagName.toLowerCase() === 'style' && // eslint-disable-next-line @typescript-eslint/ban-ts-comment
    // @ts-ignore
    !element.styleSheet && // eslint-disable-next-line @typescript-eslint/ban-ts-comment
    // @ts-ignore
    !element.innerHTML) {
        return true;
    }
    return false;
}
// Preventing the Google Maps library from downloading an extra font
function preventGoogleFonts() {
    // we override these methods only for one particular head element
    // default methods for other elements are not affected
    var head = document.getElementsByTagName('head')[0];
    if (head) {
        var trueInsertBefore = head.insertBefore.bind(head);
        // TODO: adding return before reflect solves the TS issue
        head.insertBefore = function insertBefore(newElement, referenceElement) {
            if (!isGoogleFontStyle(newElement)) {
                Reflect.apply(trueInsertBefore, head, [
                    newElement,
                    referenceElement
                ]);
            }
            return newElement;
        };
        var trueAppend = head.appendChild.bind(head);
        // TODO: adding return before reflect solves the TS issue
        head.appendChild = function appendChild(textNode) {
            if (!isGoogleFontStyle(textNode)) {
                Reflect.apply(trueAppend, head, [
                    textNode
                ]);
            }
            return textNode;
        };
    }
}
var cleaningUp = false;
function DefaultLoadingElement() {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])("div", {
        children: "Loading..."
    });
}
var defaultLoadScriptProps = {
    id: 'script-loader',
    version: 'weekly'
};
var LoadScript = /*#__PURE__*/ function(PureComponent) {
    "use strict";
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_inherits$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(LoadScript, PureComponent);
    function LoadScript() {
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_class_call_check$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(this, LoadScript);
        var _this;
        _this = (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_call_super$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(this, LoadScript, arguments);
        _defineProperty(_this, "check", null);
        _defineProperty(_this, "state", {
            loaded: false
        });
        _defineProperty(_this, "cleanupCallback", function() {
            // eslint-disable-next-line @typescript-eslint/ban-ts-comment
            // @ts-ignore
            delete window.google.maps;
            _this.injectScript();
        });
        _defineProperty(_this, "isCleaningUp", /*#__PURE__*/ _asyncToGenerator(function() {
            function promiseCallback(resolve) {
                if (!cleaningUp) {
                    resolve();
                } else {
                    if (isBrowser) {
                        var timer = window.setInterval(function interval() {
                            if (!cleaningUp) {
                                window.clearInterval(timer);
                                resolve();
                            }
                        }, 1);
                    }
                }
                return;
            }
            return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$tslib$2f$tslib$2e$es6$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$5f$_generator__as__$5f3e$__["_"])(this, function(_state) {
                return [
                    2,
                    new Promise(promiseCallback)
                ];
            });
        }));
        _defineProperty(_this, "cleanup", function() {
            cleaningUp = true;
            var script = document.getElementById(_this.props.id);
            if (script && script.parentNode) {
                script.parentNode.removeChild(script);
            }
            Array.prototype.slice.call(document.getElementsByTagName('script')).filter(function filter(script) {
                return typeof script.src === 'string' && script.src.includes('maps.googleapis');
            }).forEach(function forEach(script) {
                if (script.parentNode) {
                    script.parentNode.removeChild(script);
                }
            });
            Array.prototype.slice.call(document.getElementsByTagName('link')).filter(function filter(link) {
                return link.href === 'https://fonts.googleapis.com/css?family=Roboto:300,400,500,700|Google+Sans';
            }).forEach(function forEach(link) {
                if (link.parentNode) {
                    link.parentNode.removeChild(link);
                }
            });
            Array.prototype.slice.call(document.getElementsByTagName('style')).filter(function filter(style) {
                return style.innerText !== undefined && style.innerText.length > 0 && style.innerText.includes('.gm-');
            }).forEach(function forEach(style) {
                if (style.parentNode) {
                    style.parentNode.removeChild(style);
                }
            });
        });
        _defineProperty(_this, "injectScript", function() {
            if (_this.props.preventGoogleFontsLoading) {
                preventGoogleFonts();
            }
            invariant(!!_this.props.id, 'LoadScript requires "id" prop to be a string: %s', _this.props.id);
            var injectScriptOptions = {
                id: _this.props.id,
                nonce: _this.props.nonce,
                url: makeLoadScriptUrl(_this.props)
            };
            injectScript(injectScriptOptions).then(function() {
                if (_this.props.onLoad) {
                    _this.props.onLoad();
                }
                _this.setState(function setLoaded() {
                    return {
                        loaded: true
                    };
                });
                return;
            })["catch"](function(err) {
                if (_this.props.onError) {
                    _this.props.onError(err);
                }
                console.error("\n          There has been an Error with loading Google Maps API script, please check that you provided correct google API key (".concat(_this.props.googleMapsApiKey || '-', ") or Client ID (").concat(_this.props.googleMapsClientId || '-', ") to <LoadScript />\n          Otherwise it is a Network issue.\n        "));
            });
        });
        _defineProperty(_this, "getRef", function(el) {
            _this.check = el;
        });
        return _this;
    }
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_create_class$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(LoadScript, [
        {
            key: "componentDidMount",
            value: function componentDidMount() {
                if (isBrowser) {
                    if (window.google && window.google.maps && !cleaningUp) {
                        console.error('google api is already presented');
                        return;
                    }
                    this.isCleaningUp().then(this.injectScript)["catch"](function error(err) {
                        console.error('Error at injecting script after cleaning up: ', err);
                    });
                }
            }
        },
        {
            key: "componentDidUpdate",
            value: function componentDidUpdate(prevProps) {
                if (this.props.libraries !== prevProps.libraries) {
                    console.warn('Performance warning! LoadScript has been reloaded unintentionally! You should not pass `libraries` prop as new array. Please keep an array of libraries as static class property for Components and PureComponents, or just a const variable outside of component, or somewhere in config files or ENV variables');
                }
                if (isBrowser && prevProps.language !== this.props.language) {
                    this.cleanup();
                    // TODO: refactor to use gDSFP maybe... wait for hooks refactoring.
                    this.setState(function setLoaded() {
                        return {
                            loaded: false
                        };
                    }, this.cleanupCallback);
                }
            }
        },
        {
            key: "componentWillUnmount",
            value: function componentWillUnmount() {
                var _this = this;
                if (isBrowser) {
                    this.cleanup();
                    var timeoutCallback = function() {
                        if (!_this.check) {
                            // eslint-disable-next-line @typescript-eslint/ban-ts-comment
                            // @ts-ignore
                            delete window.google;
                            cleaningUp = false;
                        }
                    };
                    window.setTimeout(timeoutCallback, 1);
                    if (this.props.onUnmount) {
                        this.props.onUnmount();
                    }
                }
            }
        },
        {
            key: "render",
            value: function render() {
                return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxs"])(__TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                    children: [
                        (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])("div", {
                            ref: this.getRef
                        }),
                        this.state.loaded ? this.props.children : this.props.loadingElement || (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(DefaultLoadingElement, {})
                    ]
                });
            }
        }
    ]);
    return LoadScript;
}(__TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["PureComponent"]);
_defineProperty(LoadScript, "defaultProps", defaultLoadScriptProps);
function _objectWithoutPropertiesLoose(r, e) {
    if (null == r) return {};
    var t = {};
    for(var n in r)if (({}).hasOwnProperty.call(r, n)) {
        if (e.includes(n)) continue;
        t[n] = r[n];
    }
    return t;
}
function _objectWithoutProperties(e, t) {
    if (null == e) return {};
    var o, r, i = _objectWithoutPropertiesLoose(e, t);
    if (Object.getOwnPropertySymbols) {
        var s = Object.getOwnPropertySymbols(e);
        for(r = 0; r < s.length; r++)o = s[r], t.includes(o) || ({}).propertyIsEnumerable.call(e, o) && (i[o] = e[o]);
    }
    return i;
}
/* eslint-disable filenames/match-regex */ var previouslyLoadedUrl;
function useLoadScript(_ref) {
    var _ref_id = _ref.id, id = _ref_id === void 0 ? defaultLoadScriptProps.id : _ref_id, _ref_version = _ref.version, version = _ref_version === void 0 ? defaultLoadScriptProps.version : _ref_version, nonce = _ref.nonce, googleMapsApiKey = _ref.googleMapsApiKey, googleMapsClientId = _ref.googleMapsClientId, language = _ref.language, region = _ref.region, libraries = _ref.libraries, preventGoogleFontsLoading = _ref.preventGoogleFontsLoading, channel = _ref.channel, mapIds = _ref.mapIds, authReferrerPolicy = _ref.authReferrerPolicy, _ref_apiUrl = _ref.apiUrl, apiUrl = _ref_apiUrl === void 0 ? "https://maps.googleapis.com" : _ref_apiUrl;
    var isMounted = (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(false);
    var _useState = (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_sliced_to_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false), 2), isLoaded = _useState[0], setLoaded = _useState[1];
    var _useState1 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_sliced_to_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(undefined), 2), loadError = _useState1[0], setLoadError = _useState1[1];
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])(function trackMountedState() {
        isMounted.current = true;
        return ({
            "useLoadScript.useEffect.trackMountedState": function() {
                isMounted.current = false;
            }
        })["useLoadScript.useEffect.trackMountedState"];
    }, []);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])(function applyPreventGoogleFonts() {
        if (isBrowser && preventGoogleFontsLoading) {
            preventGoogleFonts();
        }
    }, [
        preventGoogleFontsLoading
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])(function validateLoadedState() {
        if (isLoaded) {
            invariant(!!window.google, 'useLoadScript was marked as loaded, but window.google is not present. Something went wrong.');
        }
    }, [
        isLoaded
    ]);
    var url = makeLoadScriptUrl({
        version: version,
        googleMapsApiKey: googleMapsApiKey,
        googleMapsClientId: googleMapsClientId,
        language: language,
        region: region,
        libraries: libraries,
        channel: channel,
        mapIds: mapIds,
        authReferrerPolicy: authReferrerPolicy,
        apiUrl: apiUrl
    });
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])(function loadScriptAndModifyLoadedState() {
        if (!isBrowser) {
            return;
        }
        function setLoadedIfMounted() {
            if (isMounted.current) {
                setLoaded(true);
                previouslyLoadedUrl = url;
            }
        }
        if (window.google && window.google.maps && previouslyLoadedUrl === url) {
            setLoadedIfMounted();
            return;
        }
        injectScript({
            id: id,
            url: url,
            nonce: nonce
        }).then(setLoadedIfMounted)["catch"](function handleInjectError(err) {
            if (isMounted.current) {
                setLoadError(err);
            }
            console.warn("\n        There has been an Error with loading Google Maps API script, please check that you provided correct google API key (".concat(googleMapsApiKey || '-', ") or Client ID (").concat(googleMapsClientId || '-', ")\n        Otherwise it is a Network issue.\n      "));
            console.error(err);
        });
    }, [
        id,
        url,
        nonce
    ]);
    var prevLibraries = (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(undefined);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])(function checkPerformance() {
        if (prevLibraries.current && libraries !== prevLibraries.current) {
            console.warn('Performance warning! LoadScript has been reloaded unintentionally! You should not pass `libraries` prop as new array. Please keep an array of libraries as static class property for Components and PureComponents, or just a const variable outside of component, or somewhere in config files or ENV variables');
        }
        prevLibraries.current = libraries;
    }, [
        libraries
    ]);
    return {
        isLoaded: isLoaded,
        loadError: loadError,
        url: url
    };
}
var _excluded$1 = [
    "loadingElement",
    "onLoad",
    "onError",
    "onUnmount",
    "children"
];
var defaultLoadingElement = (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(DefaultLoadingElement, {});
function LoadScriptNext(_ref) {
    var loadingElement = _ref.loadingElement, onLoad = _ref.onLoad, onError = _ref.onError, onUnmount = _ref.onUnmount, children = _ref.children, hookOptions = _objectWithoutProperties(_ref, _excluded$1);
    var _useLoadScript = useLoadScript(hookOptions), isLoaded = _useLoadScript.isLoaded, loadError = _useLoadScript.loadError;
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])(function handleOnLoad() {
        if (isLoaded && typeof onLoad === 'function') {
            onLoad();
        }
    }, [
        isLoaded,
        onLoad
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])(function handleOnError() {
        if (loadError && typeof onError === 'function') {
            onError(loadError);
        }
    }, [
        loadError,
        onError
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])(function handleOnUnmount() {
        return ({
            "LoadScriptNext.useEffect.handleOnUnmount": function() {
                if (onUnmount) {
                    onUnmount();
                }
            }
        })["LoadScriptNext.useEffect.handleOnUnmount"];
    }, [
        onUnmount
    ]);
    return isLoaded ? children : loadingElement || defaultLoadingElement;
}
var LoadScriptNext$1 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["memo"])(LoadScriptNext);
/******************************************************************************
Copyright (c) Microsoft Corporation.

Permission to use, copy, modify, and/or distribute this software for any
purpose with or without fee is hereby granted.

THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES WITH
REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF MERCHANTABILITY
AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR ANY SPECIAL, DIRECT,
INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES WHATSOEVER RESULTING FROM
LOSS OF USE, DATA OR PROFITS, WHETHER IN AN ACTION OF CONTRACT, NEGLIGENCE OR
OTHER TORTIOUS ACTION, ARISING OUT OF OR IN CONNECTION WITH THE USE OR
PERFORMANCE OF THIS SOFTWARE.
***************************************************************************** */ /* global Reflect, Promise, SuppressedError, Symbol */ function __awaiter(thisArg, _arguments, P, generator) {
    function adopt(value) {
        return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_instanceof$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(value, P) ? value : new P(function(resolve) {
            resolve(value);
        });
    }
    return new (P || (P = Promise))(function(resolve, reject) {
        function fulfilled(value) {
            try {
                step(generator.next(value));
            } catch (e) {
                reject(e);
            }
        }
        function rejected(value) {
            try {
                step(generator["throw"](value));
            } catch (e) {
                reject(e);
            }
        }
        function step(result) {
            result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected);
        }
        step((generator = generator.apply(thisArg, [])).next());
    });
}
typeof SuppressedError === "function" ? SuppressedError : function(error, suppressed, message) {
    var e = new Error(message);
    return e.name = "SuppressedError", e.error = error, e.suppressed = suppressed, e;
};
function getDefaultExportFromCjs(x) {
    return x && x.__esModule && Object.prototype.hasOwnProperty.call(x, 'default') ? x['default'] : x;
}
// do not edit .js files directly - edit src/index.jst
var fastDeepEqual$1 = function equal(a, b) {
    if (a === b) return true;
    if (a && b && (typeof a === "undefined" ? "undefined" : (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_type_of$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(a)) == 'object' && (typeof b === "undefined" ? "undefined" : (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_type_of$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(b)) == 'object') {
        if (a.constructor !== b.constructor) return false;
        var length, i, keys;
        if (Array.isArray(a)) {
            length = a.length;
            if (length != b.length) return false;
            for(i = length; i-- !== 0;)if (!equal(a[i], b[i])) return false;
            return true;
        }
        if (a.constructor === RegExp) return a.source === b.source && a.flags === b.flags;
        if (a.valueOf !== Object.prototype.valueOf) return a.valueOf() === b.valueOf();
        if (a.toString !== Object.prototype.toString) return a.toString() === b.toString();
        keys = Object.keys(a);
        length = keys.length;
        if (length !== Object.keys(b).length) return false;
        for(i = length; i-- !== 0;)if (!Object.prototype.hasOwnProperty.call(b, keys[i])) return false;
        for(i = length; i-- !== 0;){
            var key = keys[i];
            if (!equal(a[key], b[key])) return false;
        }
        return true;
    }
    // true if both NaN, false otherwise
    return a !== a && b !== b;
};
var isEqual = /*@__PURE__*/ getDefaultExportFromCjs(fastDeepEqual$1);
/**
 * Copyright 2019 Google LLC. All Rights Reserved.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at.
 *
 *      Http://www.apache.org/licenses/LICENSE-2.0.
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */ var DEFAULT_ID = "__googleMapsScriptId";
/**
 * The status of the [[Loader]].
 */ var LoaderStatus;
(function(LoaderStatus) {
    LoaderStatus[LoaderStatus["INITIALIZED"] = 0] = "INITIALIZED";
    LoaderStatus[LoaderStatus["LOADING"] = 1] = "LOADING";
    LoaderStatus[LoaderStatus["SUCCESS"] = 2] = "SUCCESS";
    LoaderStatus[LoaderStatus["FAILURE"] = 3] = "FAILURE";
})(LoaderStatus || (LoaderStatus = {}));
/**
 * [[Loader]] makes it easier to add Google Maps JavaScript API to your application
 * dynamically using
 * [Promises](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise).
 * It works by dynamically creating and appending a script node to the the
 * document head and wrapping the callback function so as to return a promise.
 *
 * ```
 * const loader = new Loader({
 *   apiKey: "",
 *   version: "weekly",
 *   libraries: ["places"]
 * });
 *
 * loader.load().then((google) => {
 *   const map = new google.maps.Map(...)
 * })
 * ```
 */ var Loader = /*#__PURE__*/ function() {
    "use strict";
    function Loader(_ref) {
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_class_call_check$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(this, Loader);
        var apiKey = _ref.apiKey, authReferrerPolicy = _ref.authReferrerPolicy, channel = _ref.channel, client = _ref.client, _ref_id = _ref.id, id = _ref_id === void 0 ? DEFAULT_ID : _ref_id, language = _ref.language, _ref_libraries = _ref.libraries, libraries = _ref_libraries === void 0 ? [] : _ref_libraries, mapIds = _ref.mapIds, nonce = _ref.nonce, region = _ref.region, _ref_retries = _ref.retries, retries = _ref_retries === void 0 ? 3 : _ref_retries, _ref_url = _ref.url, url = _ref_url === void 0 ? "https://maps.googleapis.com/maps/api/js" : _ref_url, version = _ref.version;
        this.callbacks = [];
        this.done = false;
        this.loading = false;
        this.errors = [];
        this.apiKey = apiKey;
        this.authReferrerPolicy = authReferrerPolicy;
        this.channel = channel;
        this.client = client;
        this.id = id || DEFAULT_ID; // Do not allow empty string
        this.language = language;
        this.libraries = libraries;
        this.mapIds = mapIds;
        this.nonce = nonce;
        this.region = region;
        this.retries = retries;
        this.url = url;
        this.version = version;
        if (Loader.instance) {
            if (!isEqual(this.options, Loader.instance.options)) {
                throw new Error("Loader must not be called again with different options. ".concat(JSON.stringify(this.options), " !== ").concat(JSON.stringify(Loader.instance.options)));
            }
            return Loader.instance;
        }
        Loader.instance = this;
    }
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_create_class$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(Loader, [
        {
            key: "options",
            get: function get() {
                return {
                    version: this.version,
                    apiKey: this.apiKey,
                    channel: this.channel,
                    client: this.client,
                    id: this.id,
                    libraries: this.libraries,
                    language: this.language,
                    region: this.region,
                    mapIds: this.mapIds,
                    nonce: this.nonce,
                    url: this.url,
                    authReferrerPolicy: this.authReferrerPolicy
                };
            }
        },
        {
            key: "status",
            get: function get() {
                if (this.errors.length) {
                    return LoaderStatus.FAILURE;
                }
                if (this.done) {
                    return LoaderStatus.SUCCESS;
                }
                if (this.loading) {
                    return LoaderStatus.LOADING;
                }
                return LoaderStatus.INITIALIZED;
            }
        },
        {
            key: "failed",
            get: function get() {
                return this.done && !this.loading && this.errors.length >= this.retries + 1;
            }
        },
        {
            /**
   * CreateUrl returns the Google Maps JavaScript API script url given the [[LoaderOptions]].
   *
   * @ignore
   * @deprecated
   */ key: "createUrl",
            value: function createUrl() {
                var url = this.url;
                url += "?callback=__googleMapsCallback&loading=async";
                if (this.apiKey) {
                    url += "&key=".concat(this.apiKey);
                }
                if (this.channel) {
                    url += "&channel=".concat(this.channel);
                }
                if (this.client) {
                    url += "&client=".concat(this.client);
                }
                if (this.libraries.length > 0) {
                    url += "&libraries=".concat(this.libraries.join(","));
                }
                if (this.language) {
                    url += "&language=".concat(this.language);
                }
                if (this.region) {
                    url += "&region=".concat(this.region);
                }
                if (this.version) {
                    url += "&v=".concat(this.version);
                }
                if (this.mapIds) {
                    url += "&map_ids=".concat(this.mapIds.join(","));
                }
                if (this.authReferrerPolicy) {
                    url += "&auth_referrer_policy=".concat(this.authReferrerPolicy);
                }
                return url;
            }
        },
        {
            key: "deleteScript",
            value: function deleteScript() {
                var script = document.getElementById(this.id);
                if (script) {
                    script.remove();
                }
            }
        },
        {
            /**
   * Load the Google Maps JavaScript API script and return a Promise.
   * @deprecated, use importLibrary() instead.
   */ key: "load",
            value: function load() {
                return this.loadPromise();
            }
        },
        {
            /**
   * Load the Google Maps JavaScript API script and return a Promise.
   *
   * @ignore
   * @deprecated, use importLibrary() instead.
   */ key: "loadPromise",
            value: function loadPromise() {
                var _this = this;
                return new Promise(function(resolve, reject) {
                    _this.loadCallback(function(err) {
                        if (!err) {
                            resolve(window.google);
                        } else {
                            reject(err.error);
                        }
                    });
                });
            }
        },
        {
            key: "importLibrary",
            value: function importLibrary(name) {
                this.execute();
                return google.maps.importLibrary(name);
            }
        },
        {
            /**
   * Load the Google Maps JavaScript API script with a callback.
   * @deprecated, use importLibrary() instead.
   */ key: "loadCallback",
            value: function loadCallback(fn) {
                this.callbacks.push(fn);
                this.execute();
            }
        },
        {
            /**
   * Set the script on document.
   */ key: "setScript",
            value: function setScript() {
                var _this = this;
                var _a, _b;
                if (document.getElementById(this.id)) {
                    // TODO wrap onerror callback for cases where the script was loaded elsewhere
                    this.callback();
                    return;
                }
                var params = {
                    key: this.apiKey,
                    channel: this.channel,
                    client: this.client,
                    libraries: this.libraries.length && this.libraries,
                    v: this.version,
                    mapIds: this.mapIds,
                    language: this.language,
                    region: this.region,
                    authReferrerPolicy: this.authReferrerPolicy
                };
                // keep the URL minimal:
                Object.keys(params).forEach(// eslint-disable-next-line @typescript-eslint/no-explicit-any
                function(key) {
                    return !params[key] && delete params[key];
                });
                if (!((_b = (_a = window === null || window === void 0 ? void 0 : window.google) === null || _a === void 0 ? void 0 : _a.maps) === null || _b === void 0 ? void 0 : _b.importLibrary)) {
                    // tweaked copy of https://developers.google.com/maps/documentation/javascript/load-maps-js-api#dynamic-library-import
                    // which also sets the base url, the id, and the nonce
                    /* eslint-disable */ (function(g) {
                        // @ts-ignore
                        var h, a, k, p = "The Google Maps JavaScript API", c = "google", l = "importLibrary", q = "__ib__", m = document, b = window;
                        // @ts-ignore
                        b = b[c] || (b[c] = {});
                        // @ts-ignore
                        var d = b.maps || (b.maps = {}), r = new Set(), e = new URLSearchParams(), u = function() {
                            return(// @ts-ignore
                            h || (h = new Promise(function(f, n) {
                                return __awaiter(_this, void 0, void 0, function() {
                                    var _a;
                                    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$tslib$2f$tslib$2e$es6$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$5f$_generator__as__$5f3e$__["_"])(this, function(_state) {
                                        switch(_state.label){
                                            case 0:
                                                return [
                                                    4,
                                                    a = m.createElement("script")
                                                ];
                                            case 1:
                                                _state.sent();
                                                a.id = this.id;
                                                e.set("libraries", (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_to_consumable_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(r) + "");
                                                // @ts-ignore
                                                for(k in g)e.set(k.replace(/[A-Z]/g, function(t) {
                                                    return "_" + t[0].toLowerCase();
                                                }), g[k]);
                                                e.set("callback", c + ".maps." + q);
                                                a.src = this.url + "?" + e;
                                                d[q] = f;
                                                a.onerror = function() {
                                                    return h = n(Error(p + " could not load."));
                                                };
                                                // @ts-ignore
                                                a.nonce = this.nonce || ((_a = m.querySelector("script[nonce]")) === null || _a === void 0 ? void 0 : _a.nonce) || "";
                                                m.head.append(a);
                                                return [
                                                    2
                                                ];
                                        }
                                    });
                                });
                            })));
                        };
                        // @ts-ignore
                        d[l] ? console.warn(p + " only loads once. Ignoring:", g) : d[l] = function(f) {
                            var _d;
                            for(var _len = arguments.length, n = new Array(_len > 1 ? _len - 1 : 0), _key = 1; _key < _len; _key++){
                                n[_key - 1] = arguments[_key];
                            }
                            return r.add(f) && u().then(function() {
                                return (_d = d)[l].apply(_d, [
                                    f
                                ].concat((0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_to_consumable_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(n)));
                            });
                        };
                    })(params);
                /* eslint-enable */ }
                // While most libraries populate the global namespace when loaded via bootstrap params,
                // this is not the case for "marker" when used with the inline bootstrap loader
                // (and maybe others in the future). So ensure there is an importLibrary for each:
                var libraryPromises = this.libraries.map(function(library) {
                    return _this.importLibrary(library);
                });
                // ensure at least one library, to kick off loading...
                if (!libraryPromises.length) {
                    libraryPromises.push(this.importLibrary("core"));
                }
                Promise.all(libraryPromises).then(function() {
                    return _this.callback();
                }, function(error) {
                    var event = new ErrorEvent("error", {
                        error: error
                    }); // for backwards compat
                    _this.loadErrorCallback(event);
                });
            }
        },
        {
            /**
   * Reset the loader state.
   */ key: "reset",
            value: function reset() {
                this.deleteScript();
                this.done = false;
                this.loading = false;
                this.errors = [];
                this.onerrorEvent = null;
            }
        },
        {
            key: "resetIfRetryingFailed",
            value: function resetIfRetryingFailed() {
                if (this.failed) {
                    this.reset();
                }
            }
        },
        {
            key: "loadErrorCallback",
            value: function loadErrorCallback(e) {
                var _this = this;
                this.errors.push(e);
                if (this.errors.length <= this.retries) {
                    var delay = this.errors.length * Math.pow(2, this.errors.length);
                    console.error("Failed to load Google Maps script, retrying in ".concat(delay, " ms."));
                    setTimeout(function() {
                        _this.deleteScript();
                        _this.setScript();
                    }, delay);
                } else {
                    this.onerrorEvent = e;
                    this.callback();
                }
            }
        },
        {
            key: "callback",
            value: function callback() {
                var _this = this;
                this.done = true;
                this.loading = false;
                this.callbacks.forEach(function(cb) {
                    cb(_this.onerrorEvent);
                });
                this.callbacks = [];
            }
        },
        {
            key: "execute",
            value: function execute() {
                this.resetIfRetryingFailed();
                if (this.loading) {
                    // do nothing but wait
                    return;
                }
                if (this.done) {
                    this.callback();
                } else {
                    // short circuit and warn if google.maps is already loaded
                    if (window.google && window.google.maps && window.google.maps.version) {
                        console.warn("Google Maps already loaded outside @googlemaps/js-api-loader. " + "This may result in undesirable behavior as options and script parameters may not match.");
                        this.callback();
                        return;
                    }
                    this.loading = true;
                    this.setScript();
                }
            }
        }
    ]);
    return Loader;
}();
var defaultLibraries = [
    'maps'
];
function useJsApiLoader(_ref) {
    var _ref_id = _ref.id, id = _ref_id === void 0 ? defaultLoadScriptProps.id : _ref_id, _ref_version = _ref.version, version = _ref_version === void 0 ? defaultLoadScriptProps.version : _ref_version, nonce = _ref.nonce, googleMapsApiKey = _ref.googleMapsApiKey, // googleMapsClientId,
    language = _ref.language, region = _ref.region, _ref_libraries = _ref.libraries, libraries = _ref_libraries === void 0 ? defaultLibraries : _ref_libraries, preventGoogleFontsLoading = _ref.preventGoogleFontsLoading, // channel,
    mapIds = _ref.mapIds, authReferrerPolicy = _ref.authReferrerPolicy;
    var isMounted = (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(false);
    var _useState = (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_sliced_to_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false), 2), isLoaded = _useState[0], setLoaded = _useState[1];
    var _useState1 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_sliced_to_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(undefined), 2), loadError = _useState1[0], setLoadError = _useState1[1];
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])(function trackMountedState() {
        isMounted.current = true;
        return ({
            "useJsApiLoader.useEffect.trackMountedState": function() {
                isMounted.current = false;
            }
        })["useJsApiLoader.useEffect.trackMountedState"];
    }, []);
    var loader = (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "useJsApiLoader.useMemo[loader]": function() {
            return new Loader({
                id: id,
                apiKey: googleMapsApiKey,
                version: version,
                libraries: libraries,
                language: language || 'en',
                region: region || 'US',
                mapIds: mapIds || [],
                nonce: nonce || '',
                authReferrerPolicy: authReferrerPolicy || 'origin'
            });
        }
    }["useJsApiLoader.useMemo[loader]"], [
        id,
        googleMapsApiKey,
        version,
        libraries,
        language,
        region,
        mapIds,
        nonce,
        authReferrerPolicy
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])(function effect() {
        if (isLoaded) {
            return;
        } else {
            loader.load().then({
                "useJsApiLoader.useEffect.effect": function() {
                    if (isMounted.current) {
                        setLoaded(true);
                    }
                    return;
                }
            }["useJsApiLoader.useEffect.effect"])["catch"]({
                "useJsApiLoader.useEffect.effect": function(error) {
                    setLoadError(error);
                }
            }["useJsApiLoader.useEffect.effect"]);
        }
    }, []);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "useJsApiLoader.useEffect": function() {
            if (isBrowser && preventGoogleFontsLoading) {
                preventGoogleFonts();
            }
        }
    }["useJsApiLoader.useEffect"], [
        preventGoogleFontsLoading
    ]);
    var prevLibraries = (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])();
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "useJsApiLoader.useEffect": function() {
            if (prevLibraries.current && libraries !== prevLibraries.current) {
                console.warn('Performance warning! LoadScript has been reloaded unintentionally! You should not pass `libraries` prop as new array. Please keep an array of libraries as static class property for Components and PureComponents, or just a const variable outside of component, or somewhere in config files or ENV variables');
            }
            prevLibraries.current = libraries;
        }
    }["useJsApiLoader.useEffect"], [
        libraries
    ]);
    return {
        isLoaded: isLoaded,
        loadError: loadError
    };
}
function ownKeys$f(e, r) {
    var t = Object.keys(e);
    if (Object.getOwnPropertySymbols) {
        var o = Object.getOwnPropertySymbols(e);
        r && (o = o.filter(function(r) {
            return Object.getOwnPropertyDescriptor(e, r).enumerable;
        })), t.push.apply(t, o);
    }
    return t;
}
function _objectSpread$f(e) {
    for(var r = 1; r < arguments.length; r++){
        var t = null != arguments[r] ? arguments[r] : {};
        r % 2 ? ownKeys$f(Object(t), !0).forEach(function(r) {
            _defineProperty(e, r, t[r]);
        }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys$f(Object(t)).forEach(function(r) {
            Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r));
        });
    }
    return e;
}
var eventMap$h = {};
var updaterMap$h = {
    options: function options(instance, _options) {
        instance.setOptions(_options);
    }
};
function TrafficLayerFunctional(_ref) {
    var options = _ref.options, onLoad = _ref.onLoad, onUnmount = _ref.onUnmount;
    var map = (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useContext"])(MapContext);
    var _useState = (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_sliced_to_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null), 2), instance = _useState[0], setInstance = _useState[1];
    // Order does matter
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "TrafficLayerFunctional.useEffect": function() {
            if (instance !== null) {
                instance.setMap(map);
            }
        }
    }["TrafficLayerFunctional.useEffect"], [
        map
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "TrafficLayerFunctional.useEffect": function() {
            if (options && instance !== null) {
                instance.setOptions(options);
            }
        }
    }["TrafficLayerFunctional.useEffect"], [
        instance,
        options
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "TrafficLayerFunctional.useEffect": function() {
            var trafficLayer = new google.maps.TrafficLayer(_objectSpread$f(_objectSpread$f({}, options), {}, {
                map: map
            }));
            setInstance(trafficLayer);
            if (onLoad) {
                onLoad(trafficLayer);
            }
            return ({
                "TrafficLayerFunctional.useEffect": function() {
                    if (instance !== null) {
                        if (onUnmount) {
                            onUnmount(instance);
                        }
                        instance.setMap(null);
                    }
                }
            })["TrafficLayerFunctional.useEffect"];
        }
    }["TrafficLayerFunctional.useEffect"], []);
    return null;
}
var TrafficLayerF = (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["memo"])(TrafficLayerFunctional);
var TrafficLayer = /*#__PURE__*/ function(PureComponent) {
    "use strict";
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_inherits$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(TrafficLayer, PureComponent);
    function TrafficLayer() {
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_class_call_check$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(this, TrafficLayer);
        var _this;
        _this = (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_call_super$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(this, TrafficLayer, arguments);
        _defineProperty(_this, "state", {
            trafficLayer: null
        });
        _defineProperty(_this, "setTrafficLayerCallback", function() {
            if (_this.state.trafficLayer !== null && _this.props.onLoad) {
                _this.props.onLoad(_this.state.trafficLayer);
            }
        });
        _defineProperty(_this, "registeredEvents", []);
        return _this;
    }
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_create_class$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(TrafficLayer, [
        {
            key: "componentDidMount",
            value: function componentDidMount() {
                var trafficLayer = new google.maps.TrafficLayer(_objectSpread$f(_objectSpread$f({}, this.props.options), {}, {
                    map: this.context
                }));
                this.registeredEvents = applyUpdatersToPropsAndRegisterEvents({
                    updaterMap: updaterMap$h,
                    eventMap: eventMap$h,
                    prevProps: {},
                    nextProps: this.props,
                    instance: trafficLayer
                });
                this.setState(function setTrafficLayer() {
                    return {
                        trafficLayer: trafficLayer
                    };
                }, this.setTrafficLayerCallback);
            }
        },
        {
            key: "componentDidUpdate",
            value: function componentDidUpdate(prevProps) {
                if (this.state.trafficLayer !== null) {
                    unregisterEvents(this.registeredEvents);
                    this.registeredEvents = applyUpdatersToPropsAndRegisterEvents({
                        updaterMap: updaterMap$h,
                        eventMap: eventMap$h,
                        prevProps: prevProps,
                        nextProps: this.props,
                        instance: this.state.trafficLayer
                    });
                }
            }
        },
        {
            key: "componentWillUnmount",
            value: function componentWillUnmount() {
                if (this.state.trafficLayer !== null) {
                    if (this.props.onUnmount) {
                        this.props.onUnmount(this.state.trafficLayer);
                    }
                    unregisterEvents(this.registeredEvents);
                    this.state.trafficLayer.setMap(null);
                }
            }
        },
        {
            key: "render",
            value: function render() {
                return null;
            }
        }
    ]);
    return TrafficLayer;
}(__TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["PureComponent"]);
_defineProperty(TrafficLayer, "contextType", MapContext);
function BicyclingLayerFunctional(_ref) {
    var onLoad = _ref.onLoad, onUnmount = _ref.onUnmount;
    var map = (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useContext"])(MapContext);
    var _useState = (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_sliced_to_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null), 2), instance = _useState[0], setInstance = _useState[1];
    // Order does matter
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "BicyclingLayerFunctional.useEffect": function() {
            if (instance !== null) {
                instance.setMap(map);
            }
        }
    }["BicyclingLayerFunctional.useEffect"], [
        map
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "BicyclingLayerFunctional.useEffect": function() {
            var bicyclingLayer = new google.maps.BicyclingLayer();
            setInstance(bicyclingLayer);
            bicyclingLayer.setMap(map);
            if (onLoad) {
                onLoad(bicyclingLayer);
            }
            return ({
                "BicyclingLayerFunctional.useEffect": function() {
                    if (bicyclingLayer !== null) {
                        if (onUnmount) {
                            onUnmount(bicyclingLayer);
                        }
                        bicyclingLayer.setMap(null);
                    }
                }
            })["BicyclingLayerFunctional.useEffect"];
        }
    }["BicyclingLayerFunctional.useEffect"], []);
    return null;
}
var BicyclingLayerF = (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["memo"])(BicyclingLayerFunctional);
var BicyclingLayer = /*#__PURE__*/ function(PureComponent) {
    "use strict";
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_inherits$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(BicyclingLayer, PureComponent);
    function BicyclingLayer() {
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_class_call_check$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(this, BicyclingLayer);
        var _this;
        _this = (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_call_super$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(this, BicyclingLayer, arguments);
        _defineProperty(_this, "state", {
            bicyclingLayer: null
        });
        _defineProperty(_this, "setBicyclingLayerCallback", function() {
            if (_this.state.bicyclingLayer !== null) {
                _this.state.bicyclingLayer.setMap(_this.context);
                if (_this.props.onLoad) {
                    _this.props.onLoad(_this.state.bicyclingLayer);
                }
            }
        });
        return _this;
    }
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_create_class$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(BicyclingLayer, [
        {
            key: "componentDidMount",
            value: function componentDidMount() {
                var bicyclingLayer = new google.maps.BicyclingLayer();
                this.setState(function() {
                    return {
                        bicyclingLayer: bicyclingLayer
                    };
                }, this.setBicyclingLayerCallback);
            }
        },
        {
            key: "componentWillUnmount",
            value: function componentWillUnmount() {
                if (this.state.bicyclingLayer !== null) {
                    if (this.props.onUnmount) {
                        this.props.onUnmount(this.state.bicyclingLayer);
                    }
                    this.state.bicyclingLayer.setMap(null);
                }
            }
        },
        {
            key: "render",
            value: function render() {
                return null;
            }
        }
    ]);
    return BicyclingLayer;
}(__TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["PureComponent"]);
_defineProperty(BicyclingLayer, "contextType", MapContext);
function TransitLayerFunctional(_ref) {
    var onLoad = _ref.onLoad, onUnmount = _ref.onUnmount;
    var map = (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useContext"])(MapContext);
    var _useState = (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_sliced_to_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null), 2), instance = _useState[0], setInstance = _useState[1];
    // Order does matter
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "TransitLayerFunctional.useEffect": function() {
            if (instance !== null) {
                instance.setMap(map);
            }
        }
    }["TransitLayerFunctional.useEffect"], [
        map
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "TransitLayerFunctional.useEffect": function() {
            var transitLayer = new google.maps.TransitLayer();
            setInstance(transitLayer);
            transitLayer.setMap(map);
            if (onLoad) {
                onLoad(transitLayer);
            }
            return ({
                "TransitLayerFunctional.useEffect": function() {
                    if (instance !== null) {
                        if (onUnmount) {
                            onUnmount(instance);
                        }
                        instance.setMap(null);
                    }
                }
            })["TransitLayerFunctional.useEffect"];
        }
    }["TransitLayerFunctional.useEffect"], []);
    return null;
}
var TransitLayerF = (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["memo"])(TransitLayerFunctional);
var TransitLayer = /*#__PURE__*/ function(PureComponent) {
    "use strict";
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_inherits$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(TransitLayer, PureComponent);
    function TransitLayer() {
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_class_call_check$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(this, TransitLayer);
        var _this;
        _this = (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_call_super$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(this, TransitLayer, arguments);
        _defineProperty(_this, "state", {
            transitLayer: null
        });
        _defineProperty(_this, "setTransitLayerCallback", function() {
            if (_this.state.transitLayer !== null) {
                _this.state.transitLayer.setMap(_this.context);
                if (_this.props.onLoad) {
                    _this.props.onLoad(_this.state.transitLayer);
                }
            }
        });
        return _this;
    }
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_create_class$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(TransitLayer, [
        {
            key: "componentDidMount",
            value: function componentDidMount() {
                var transitLayer = new google.maps.TransitLayer();
                this.setState(function setTransitLayer() {
                    return {
                        transitLayer: transitLayer
                    };
                }, this.setTransitLayerCallback);
            }
        },
        {
            key: "componentWillUnmount",
            value: function componentWillUnmount() {
                if (this.state.transitLayer !== null) {
                    if (this.props.onUnmount) {
                        this.props.onUnmount(this.state.transitLayer);
                    }
                    this.state.transitLayer.setMap(null);
                }
            }
        },
        {
            key: "render",
            value: function render() {
                return null;
            }
        }
    ]);
    return TransitLayer;
}(__TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["PureComponent"]);
_defineProperty(TransitLayer, "contextType", MapContext);
function ownKeys$e(e, r) {
    var t = Object.keys(e);
    if (Object.getOwnPropertySymbols) {
        var o = Object.getOwnPropertySymbols(e);
        r && (o = o.filter(function(r) {
            return Object.getOwnPropertyDescriptor(e, r).enumerable;
        })), t.push.apply(t, o);
    }
    return t;
}
function _objectSpread$e(e) {
    for(var r = 1; r < arguments.length; r++){
        var t = null != arguments[r] ? arguments[r] : {};
        r % 2 ? ownKeys$e(Object(t), !0).forEach(function(r) {
            _defineProperty(e, r, t[r]);
        }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys$e(Object(t)).forEach(function(r) {
            Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r));
        });
    }
    return e;
}
var eventMap$g = {
    onCircleComplete: 'circlecomplete',
    onMarkerComplete: 'markercomplete',
    onOverlayComplete: 'overlaycomplete',
    onPolygonComplete: 'polygoncomplete',
    onPolylineComplete: 'polylinecomplete',
    onRectangleComplete: 'rectanglecomplete'
};
var updaterMap$g = {
    drawingMode: function drawingMode(instance, _drawingMode) {
        instance.setDrawingMode(_drawingMode);
    },
    options: function options(instance, _options) {
        instance.setOptions(_options);
    }
};
function DrawingManagerFunctional(_ref) {
    var options = _ref.options, drawingMode = _ref.drawingMode, onCircleComplete = _ref.onCircleComplete, onMarkerComplete = _ref.onMarkerComplete, onOverlayComplete = _ref.onOverlayComplete, onPolygonComplete = _ref.onPolygonComplete, onPolylineComplete = _ref.onPolylineComplete, onRectangleComplete = _ref.onRectangleComplete, onLoad = _ref.onLoad, onUnmount = _ref.onUnmount;
    var map = (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useContext"])(MapContext);
    var _useState = (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_sliced_to_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null), 2), instance = _useState[0], setInstance = _useState[1];
    var _useState1 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_sliced_to_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null), 2), circlecompleteListener = _useState1[0], setCircleCompleteListener = _useState1[1];
    var _useState2 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_sliced_to_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null), 2), markercompleteListener = _useState2[0], setMarkerCompleteListener = _useState2[1];
    var _useState3 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_sliced_to_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null), 2), overlaycompleteListener = _useState3[0], setOverlayCompleteListener = _useState3[1];
    var _useState4 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_sliced_to_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null), 2), polygoncompleteListener = _useState4[0], setPolygonCompleteListener = _useState4[1];
    var _useState5 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_sliced_to_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null), 2), polylinecompleteListener = _useState5[0], setPolylineCompleteListener = _useState5[1];
    var _useState6 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_sliced_to_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null), 2), rectanglecompleteListener = _useState6[0], setRectangleCompleteListener = _useState6[1];
    // Order does matter
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "DrawingManagerFunctional.useEffect": function() {
            if (instance !== null) {
                instance.setMap(map);
            }
        }
    }["DrawingManagerFunctional.useEffect"], [
        map
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "DrawingManagerFunctional.useEffect": function() {
            if (options && instance !== null) {
                instance.setOptions(options);
            }
        }
    }["DrawingManagerFunctional.useEffect"], [
        instance,
        options
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "DrawingManagerFunctional.useEffect": function() {
            if (instance !== null) {
                instance.setDrawingMode(drawingMode !== null && drawingMode !== void 0 ? drawingMode : null);
            }
        }
    }["DrawingManagerFunctional.useEffect"], [
        instance,
        drawingMode
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "DrawingManagerFunctional.useEffect": function() {
            if (instance && onCircleComplete) {
                if (circlecompleteListener !== null) {
                    google.maps.event.removeListener(circlecompleteListener);
                }
                setCircleCompleteListener(google.maps.event.addListener(instance, 'circlecomplete', onCircleComplete));
            }
        }
    }["DrawingManagerFunctional.useEffect"], [
        instance,
        onCircleComplete
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "DrawingManagerFunctional.useEffect": function() {
            if (instance && onMarkerComplete) {
                if (markercompleteListener !== null) {
                    google.maps.event.removeListener(markercompleteListener);
                }
                setMarkerCompleteListener(google.maps.event.addListener(instance, 'markercomplete', onMarkerComplete));
            }
        }
    }["DrawingManagerFunctional.useEffect"], [
        instance,
        onMarkerComplete
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "DrawingManagerFunctional.useEffect": function() {
            if (instance && onOverlayComplete) {
                if (overlaycompleteListener !== null) {
                    google.maps.event.removeListener(overlaycompleteListener);
                }
                setOverlayCompleteListener(google.maps.event.addListener(instance, 'overlaycomplete', onOverlayComplete));
            }
        }
    }["DrawingManagerFunctional.useEffect"], [
        instance,
        onOverlayComplete
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "DrawingManagerFunctional.useEffect": function() {
            if (instance && onPolygonComplete) {
                if (polygoncompleteListener !== null) {
                    google.maps.event.removeListener(polygoncompleteListener);
                }
                setPolygonCompleteListener(google.maps.event.addListener(instance, 'polygoncomplete', onPolygonComplete));
            }
        }
    }["DrawingManagerFunctional.useEffect"], [
        instance,
        onPolygonComplete
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "DrawingManagerFunctional.useEffect": function() {
            if (instance && onPolylineComplete) {
                if (polylinecompleteListener !== null) {
                    google.maps.event.removeListener(polylinecompleteListener);
                }
                setPolylineCompleteListener(google.maps.event.addListener(instance, 'polylinecomplete', onPolylineComplete));
            }
        }
    }["DrawingManagerFunctional.useEffect"], [
        instance,
        onPolylineComplete
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "DrawingManagerFunctional.useEffect": function() {
            if (instance && onRectangleComplete) {
                if (rectanglecompleteListener !== null) {
                    google.maps.event.removeListener(rectanglecompleteListener);
                }
                setRectangleCompleteListener(google.maps.event.addListener(instance, 'rectanglecomplete', onRectangleComplete));
            }
        }
    }["DrawingManagerFunctional.useEffect"], [
        instance,
        onRectangleComplete
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "DrawingManagerFunctional.useEffect": function() {
            invariant(!!google.maps.drawing, "Did you include prop libraries={['drawing']} in the URL? %s", google.maps.drawing);
            var drawingManager = new google.maps.drawing.DrawingManager(_objectSpread$e(_objectSpread$e({}, options), {}, {
                map: map
            }));
            if (drawingMode) {
                drawingManager.setDrawingMode(drawingMode);
            }
            if (onCircleComplete) {
                setCircleCompleteListener(google.maps.event.addListener(drawingManager, 'circlecomplete', onCircleComplete));
            }
            if (onMarkerComplete) {
                setMarkerCompleteListener(google.maps.event.addListener(drawingManager, 'markercomplete', onMarkerComplete));
            }
            if (onOverlayComplete) {
                setOverlayCompleteListener(google.maps.event.addListener(drawingManager, 'overlaycomplete', onOverlayComplete));
            }
            if (onPolygonComplete) {
                setPolygonCompleteListener(google.maps.event.addListener(drawingManager, 'polygoncomplete', onPolygonComplete));
            }
            if (onPolylineComplete) {
                setPolylineCompleteListener(google.maps.event.addListener(drawingManager, 'polylinecomplete', onPolylineComplete));
            }
            if (onRectangleComplete) {
                setRectangleCompleteListener(google.maps.event.addListener(drawingManager, 'rectanglecomplete', onRectangleComplete));
            }
            setInstance(drawingManager);
            if (onLoad) {
                onLoad(drawingManager);
            }
            return ({
                "DrawingManagerFunctional.useEffect": function() {
                    if (instance !== null) {
                        if (circlecompleteListener) {
                            google.maps.event.removeListener(circlecompleteListener);
                        }
                        if (markercompleteListener) {
                            google.maps.event.removeListener(markercompleteListener);
                        }
                        if (overlaycompleteListener) {
                            google.maps.event.removeListener(overlaycompleteListener);
                        }
                        if (polygoncompleteListener) {
                            google.maps.event.removeListener(polygoncompleteListener);
                        }
                        if (polylinecompleteListener) {
                            google.maps.event.removeListener(polylinecompleteListener);
                        }
                        if (rectanglecompleteListener) {
                            google.maps.event.removeListener(rectanglecompleteListener);
                        }
                        if (onUnmount) {
                            onUnmount(instance);
                        }
                        instance.setMap(null);
                    }
                }
            })["DrawingManagerFunctional.useEffect"];
        }
    }["DrawingManagerFunctional.useEffect"], []);
    return null;
}
var DrawingManagerF = (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["memo"])(DrawingManagerFunctional);
var DrawingManager = /*#__PURE__*/ function(PureComponent) {
    "use strict";
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_inherits$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(DrawingManager, PureComponent);
    function DrawingManager(props) {
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_class_call_check$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(this, DrawingManager);
        var _this;
        _this = (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_call_super$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(this, DrawingManager, [
            props
        ]);
        _defineProperty(_this, "registeredEvents", []);
        _defineProperty(_this, "state", {
            drawingManager: null
        });
        _defineProperty(_this, "setDrawingManagerCallback", function() {
            if (_this.state.drawingManager !== null && _this.props.onLoad) {
                _this.props.onLoad(_this.state.drawingManager);
            }
        });
        invariant(!!google.maps.drawing, "Did you include prop libraries={['drawing']} in the URL? %s", google.maps.drawing);
        return _this;
    }
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_create_class$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(DrawingManager, [
        {
            key: "componentDidMount",
            value: function componentDidMount() {
                var drawingManager = new google.maps.drawing.DrawingManager(_objectSpread$e(_objectSpread$e({}, this.props.options), {}, {
                    map: this.context
                }));
                this.registeredEvents = applyUpdatersToPropsAndRegisterEvents({
                    updaterMap: updaterMap$g,
                    eventMap: eventMap$g,
                    prevProps: {},
                    nextProps: this.props,
                    instance: drawingManager
                });
                this.setState(function setDrawingManager() {
                    return {
                        drawingManager: drawingManager
                    };
                }, this.setDrawingManagerCallback);
            }
        },
        {
            key: "componentDidUpdate",
            value: function componentDidUpdate(prevProps) {
                if (this.state.drawingManager !== null) {
                    unregisterEvents(this.registeredEvents);
                    this.registeredEvents = applyUpdatersToPropsAndRegisterEvents({
                        updaterMap: updaterMap$g,
                        eventMap: eventMap$g,
                        prevProps: prevProps,
                        nextProps: this.props,
                        instance: this.state.drawingManager
                    });
                }
            }
        },
        {
            key: "componentWillUnmount",
            value: function componentWillUnmount() {
                if (this.state.drawingManager !== null) {
                    if (this.props.onUnmount) {
                        this.props.onUnmount(this.state.drawingManager);
                    }
                    unregisterEvents(this.registeredEvents);
                    this.state.drawingManager.setMap(null);
                }
            }
        },
        {
            key: "render",
            value: function render() {
                return null;
            }
        }
    ]);
    return DrawingManager;
}(__TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["PureComponent"]);
_defineProperty(DrawingManager, "contextType", MapContext);
function ownKeys$d(e, r) {
    var t = Object.keys(e);
    if (Object.getOwnPropertySymbols) {
        var o = Object.getOwnPropertySymbols(e);
        r && (o = o.filter(function(r) {
            return Object.getOwnPropertyDescriptor(e, r).enumerable;
        })), t.push.apply(t, o);
    }
    return t;
}
function _objectSpread$d(e) {
    for(var r = 1; r < arguments.length; r++){
        var t = null != arguments[r] ? arguments[r] : {};
        r % 2 ? ownKeys$d(Object(t), !0).forEach(function(r) {
            _defineProperty(e, r, t[r]);
        }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys$d(Object(t)).forEach(function(r) {
            Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r));
        });
    }
    return e;
}
var eventMap$f = {
    onAnimationChanged: 'animation_changed',
    onClick: 'click',
    onClickableChanged: 'clickable_changed',
    onCursorChanged: 'cursor_changed',
    onDblClick: 'dblclick',
    onDrag: 'drag',
    onDragEnd: 'dragend',
    onDraggableChanged: 'draggable_changed',
    onDragStart: 'dragstart',
    onFlatChanged: 'flat_changed',
    onIconChanged: 'icon_changed',
    onMouseDown: 'mousedown',
    onMouseOut: 'mouseout',
    onMouseOver: 'mouseover',
    onMouseUp: 'mouseup',
    onPositionChanged: 'position_changed',
    onRightClick: 'rightclick',
    onShapeChanged: 'shape_changed',
    onTitleChanged: 'title_changed',
    onVisibleChanged: 'visible_changed',
    onZindexChanged: 'zindex_changed'
};
var updaterMap$f = {
    animation: function animation(instance, _animation) {
        instance.setAnimation(_animation);
    },
    clickable: function clickable(instance, _clickable) {
        instance.setClickable(_clickable);
    },
    cursor: function cursor(instance, _cursor) {
        instance.setCursor(_cursor);
    },
    draggable: function draggable(instance, _draggable) {
        instance.setDraggable(_draggable);
    },
    icon: function icon(instance, _icon) {
        instance.setIcon(_icon);
    },
    label: function label(instance, _label) {
        instance.setLabel(_label);
    },
    map: function map(instance, _map) {
        instance.setMap(_map);
    },
    opacity: function opacity(instance, _opacity) {
        instance.setOpacity(_opacity);
    },
    options: function options(instance, _options) {
        instance.setOptions(_options);
    },
    position: function position(instance, _position) {
        instance.setPosition(_position);
    },
    shape: function shape(instance, _shape) {
        instance.setShape(_shape);
    },
    title: function title(instance, _title) {
        instance.setTitle(_title);
    },
    visible: function visible(instance, _visible) {
        instance.setVisible(_visible);
    },
    zIndex: function zIndex(instance, _zIndex) {
        instance.setZIndex(_zIndex);
    }
};
var defaultOptions$5 = {};
function MarkerFunctional(_ref) {
    var position = _ref.position, options = _ref.options, clusterer = _ref.clusterer, noClustererRedraw = _ref.noClustererRedraw, children = _ref.children, draggable = _ref.draggable, visible = _ref.visible, animation = _ref.animation, clickable = _ref.clickable, cursor = _ref.cursor, icon = _ref.icon, label = _ref.label, opacity = _ref.opacity, shape = _ref.shape, title = _ref.title, zIndex = _ref.zIndex, onClick = _ref.onClick, onDblClick = _ref.onDblClick, onDrag = _ref.onDrag, onDragEnd = _ref.onDragEnd, onDragStart = _ref.onDragStart, onMouseOut = _ref.onMouseOut, onMouseOver = _ref.onMouseOver, onMouseUp = _ref.onMouseUp, onMouseDown = _ref.onMouseDown, onRightClick = _ref.onRightClick, onClickableChanged = _ref.onClickableChanged, onCursorChanged = _ref.onCursorChanged, onAnimationChanged = _ref.onAnimationChanged, onDraggableChanged = _ref.onDraggableChanged, onFlatChanged = _ref.onFlatChanged, onIconChanged = _ref.onIconChanged, onPositionChanged = _ref.onPositionChanged, onShapeChanged = _ref.onShapeChanged, onTitleChanged = _ref.onTitleChanged, onVisibleChanged = _ref.onVisibleChanged, onZindexChanged = _ref.onZindexChanged, onLoad = _ref.onLoad, onUnmount = _ref.onUnmount;
    var map = (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useContext"])(MapContext);
    var _useState = (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_sliced_to_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null), 2), instance = _useState[0], setInstance = _useState[1];
    var _useState1 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_sliced_to_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null), 2), dblclickListener = _useState1[0], setDblclickListener = _useState1[1];
    var _useState2 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_sliced_to_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null), 2), dragendListener = _useState2[0], setDragendListener = _useState2[1];
    var _useState3 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_sliced_to_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null), 2), dragstartListener = _useState3[0], setDragstartListener = _useState3[1];
    var _useState4 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_sliced_to_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null), 2), mousedownListener = _useState4[0], setMousedownListener = _useState4[1];
    var _useState5 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_sliced_to_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null), 2), mouseoutListener = _useState5[0], setMouseoutListener = _useState5[1];
    var _useState6 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_sliced_to_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null), 2), mouseoverListener = _useState6[0], setMouseoverListener = _useState6[1];
    var _useState7 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_sliced_to_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null), 2), mouseupListener = _useState7[0], setMouseupListener = _useState7[1];
    var _useState8 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_sliced_to_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null), 2), rightclickListener = _useState8[0], setRightclickListener = _useState8[1];
    var _useState9 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_sliced_to_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null), 2), clickListener = _useState9[0], setClickListener = _useState9[1];
    var _useState10 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_sliced_to_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null), 2), dragListener = _useState10[0], setDragListener = _useState10[1];
    var _useState11 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_sliced_to_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null), 2), clickableChangedListener = _useState11[0], setClickableChangedListener = _useState11[1];
    var _useState12 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_sliced_to_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null), 2), cursorChangedListener = _useState12[0], setCursorChangedListener = _useState12[1];
    var _useState13 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_sliced_to_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null), 2), animationChangedListener = _useState13[0], setAnimationChangedListener = _useState13[1];
    var _useState14 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_sliced_to_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null), 2), draggableChangedListener = _useState14[0], setDraggableChangedListener = _useState14[1];
    var _useState15 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_sliced_to_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null), 2), flatChangedListener = _useState15[0], setFlatChangedListener = _useState15[1];
    var _useState16 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_sliced_to_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null), 2), iconChangedListener = _useState16[0], setIconChangedListener = _useState16[1];
    var _useState17 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_sliced_to_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null), 2), positionChangedListener = _useState17[0], setPositionChangedListener = _useState17[1];
    var _useState18 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_sliced_to_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null), 2), shapeChangedListener = _useState18[0], setShapeChangedListener = _useState18[1];
    var _useState19 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_sliced_to_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null), 2), titleChangedListener = _useState19[0], setTitleChangedListener = _useState19[1];
    var _useState20 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_sliced_to_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null), 2), visibleChangedListener = _useState20[0], setVisibleChangedListener = _useState20[1];
    var _useState21 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_sliced_to_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null), 2), zIndexChangedListener = _useState21[0], setZindexChangedListener = _useState21[1];
    // Order does matter
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "MarkerFunctional.useEffect": function() {
            if (instance !== null) {
                instance.setMap(map);
            }
        }
    }["MarkerFunctional.useEffect"], [
        map
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "MarkerFunctional.useEffect": function() {
            if (typeof options !== 'undefined' && instance !== null) {
                instance.setOptions(options);
            }
        }
    }["MarkerFunctional.useEffect"], [
        instance,
        options
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "MarkerFunctional.useEffect": function() {
            if (typeof draggable !== 'undefined' && instance !== null) {
                instance.setDraggable(draggable);
            }
        }
    }["MarkerFunctional.useEffect"], [
        instance,
        draggable
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "MarkerFunctional.useEffect": function() {
            if (position && instance !== null) {
                instance.setPosition(position);
            }
        }
    }["MarkerFunctional.useEffect"], [
        instance,
        position
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "MarkerFunctional.useEffect": function() {
            if (typeof visible !== 'undefined' && instance !== null) {
                instance.setVisible(visible);
            }
        }
    }["MarkerFunctional.useEffect"], [
        instance,
        visible
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "MarkerFunctional.useEffect": function() {
            instance === null || instance === void 0 || instance.setAnimation(animation);
        }
    }["MarkerFunctional.useEffect"], [
        instance,
        animation
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "MarkerFunctional.useEffect": function() {
            if (instance && clickable !== undefined) {
                instance.setClickable(clickable);
            }
        }
    }["MarkerFunctional.useEffect"], [
        instance,
        clickable
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "MarkerFunctional.useEffect": function() {
            if (instance && cursor !== undefined) {
                instance.setCursor(cursor);
            }
        }
    }["MarkerFunctional.useEffect"], [
        instance,
        cursor
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "MarkerFunctional.useEffect": function() {
            if (instance && icon !== undefined) {
                instance.setIcon(icon);
            }
        }
    }["MarkerFunctional.useEffect"], [
        instance,
        icon
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "MarkerFunctional.useEffect": function() {
            if (instance && label !== undefined) {
                instance.setLabel(label);
            }
        }
    }["MarkerFunctional.useEffect"], [
        instance,
        label
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "MarkerFunctional.useEffect": function() {
            if (instance && opacity !== undefined) {
                instance.setOpacity(opacity);
            }
        }
    }["MarkerFunctional.useEffect"], [
        instance,
        opacity
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "MarkerFunctional.useEffect": function() {
            if (instance && shape !== undefined) {
                instance.setShape(shape);
            }
        }
    }["MarkerFunctional.useEffect"], [
        instance,
        shape
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "MarkerFunctional.useEffect": function() {
            if (instance && title !== undefined) {
                instance.setTitle(title);
            }
        }
    }["MarkerFunctional.useEffect"], [
        instance,
        title
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "MarkerFunctional.useEffect": function() {
            if (instance && zIndex !== undefined) {
                instance.setZIndex(zIndex);
            }
        }
    }["MarkerFunctional.useEffect"], [
        instance,
        zIndex
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "MarkerFunctional.useEffect": function() {
            if (instance && onDblClick) {
                if (dblclickListener !== null) {
                    google.maps.event.removeListener(dblclickListener);
                }
                setDblclickListener(google.maps.event.addListener(instance, 'dblclick', onDblClick));
            }
        }
    }["MarkerFunctional.useEffect"], [
        onDblClick
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "MarkerFunctional.useEffect": function() {
            if (instance && onDragEnd) {
                if (dragendListener !== null) {
                    google.maps.event.removeListener(dragendListener);
                }
                setDragendListener(google.maps.event.addListener(instance, 'dragend', onDragEnd));
            }
        }
    }["MarkerFunctional.useEffect"], [
        onDragEnd
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "MarkerFunctional.useEffect": function() {
            if (instance && onDragStart) {
                if (dragstartListener !== null) {
                    google.maps.event.removeListener(dragstartListener);
                }
                setDragstartListener(google.maps.event.addListener(instance, 'dragstart', onDragStart));
            }
        }
    }["MarkerFunctional.useEffect"], [
        onDragStart
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "MarkerFunctional.useEffect": function() {
            if (instance && onMouseDown) {
                if (mousedownListener !== null) {
                    google.maps.event.removeListener(mousedownListener);
                }
                setMousedownListener(google.maps.event.addListener(instance, 'mousedown', onMouseDown));
            }
        }
    }["MarkerFunctional.useEffect"], [
        onMouseDown
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "MarkerFunctional.useEffect": function() {
            if (instance && onMouseOut) {
                if (mouseoutListener !== null) {
                    google.maps.event.removeListener(mouseoutListener);
                }
                setMouseoutListener(google.maps.event.addListener(instance, 'mouseout', onMouseOut));
            }
        }
    }["MarkerFunctional.useEffect"], [
        onMouseOut
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "MarkerFunctional.useEffect": function() {
            if (instance && onMouseOver) {
                if (mouseoverListener !== null) {
                    google.maps.event.removeListener(mouseoverListener);
                }
                setMouseoverListener(google.maps.event.addListener(instance, 'mouseover', onMouseOver));
            }
        }
    }["MarkerFunctional.useEffect"], [
        onMouseOver
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "MarkerFunctional.useEffect": function() {
            if (instance && onMouseUp) {
                if (mouseupListener !== null) {
                    google.maps.event.removeListener(mouseupListener);
                }
                setMouseupListener(google.maps.event.addListener(instance, 'mouseup', onMouseUp));
            }
        }
    }["MarkerFunctional.useEffect"], [
        onMouseUp
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "MarkerFunctional.useEffect": function() {
            if (instance && onRightClick) {
                if (rightclickListener !== null) {
                    google.maps.event.removeListener(rightclickListener);
                }
                setRightclickListener(google.maps.event.addListener(instance, 'rightclick', onRightClick));
            }
        }
    }["MarkerFunctional.useEffect"], [
        onRightClick
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "MarkerFunctional.useEffect": function() {
            if (instance && onClick) {
                if (clickListener !== null) {
                    google.maps.event.removeListener(clickListener);
                }
                setClickListener(google.maps.event.addListener(instance, 'click', onClick));
            }
        }
    }["MarkerFunctional.useEffect"], [
        onClick
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "MarkerFunctional.useEffect": function() {
            if (instance && onDrag) {
                if (dragListener !== null) {
                    google.maps.event.removeListener(dragListener);
                }
                setDragListener(google.maps.event.addListener(instance, 'drag', onDrag));
            }
        }
    }["MarkerFunctional.useEffect"], [
        onDrag
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "MarkerFunctional.useEffect": function() {
            if (instance && onClickableChanged) {
                if (clickableChangedListener !== null) {
                    google.maps.event.removeListener(clickableChangedListener);
                }
                setClickableChangedListener(google.maps.event.addListener(instance, 'clickable_changed', onClickableChanged));
            }
        }
    }["MarkerFunctional.useEffect"], [
        onClickableChanged
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "MarkerFunctional.useEffect": function() {
            if (instance && onCursorChanged) {
                if (cursorChangedListener !== null) {
                    google.maps.event.removeListener(cursorChangedListener);
                }
                setCursorChangedListener(google.maps.event.addListener(instance, 'cursor_changed', onCursorChanged));
            }
        }
    }["MarkerFunctional.useEffect"], [
        onCursorChanged
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "MarkerFunctional.useEffect": function() {
            if (instance && onAnimationChanged) {
                if (animationChangedListener !== null) {
                    google.maps.event.removeListener(animationChangedListener);
                }
                setAnimationChangedListener(google.maps.event.addListener(instance, 'animation_changed', onAnimationChanged));
            }
        }
    }["MarkerFunctional.useEffect"], [
        onAnimationChanged
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "MarkerFunctional.useEffect": function() {
            if (instance && onDraggableChanged) {
                if (draggableChangedListener !== null) {
                    google.maps.event.removeListener(draggableChangedListener);
                }
                setDraggableChangedListener(google.maps.event.addListener(instance, 'draggable_changed', onDraggableChanged));
            }
        }
    }["MarkerFunctional.useEffect"], [
        onDraggableChanged
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "MarkerFunctional.useEffect": function() {
            if (instance && onFlatChanged) {
                if (flatChangedListener !== null) {
                    google.maps.event.removeListener(flatChangedListener);
                }
                setFlatChangedListener(google.maps.event.addListener(instance, 'flat_changed', onFlatChanged));
            }
        }
    }["MarkerFunctional.useEffect"], [
        onFlatChanged
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "MarkerFunctional.useEffect": function() {
            if (instance && onIconChanged) {
                if (iconChangedListener !== null) {
                    google.maps.event.removeListener(iconChangedListener);
                }
                setIconChangedListener(google.maps.event.addListener(instance, 'icon_changed', onIconChanged));
            }
        }
    }["MarkerFunctional.useEffect"], [
        onIconChanged
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "MarkerFunctional.useEffect": function() {
            if (instance && onPositionChanged) {
                if (positionChangedListener !== null) {
                    google.maps.event.removeListener(positionChangedListener);
                }
                setPositionChangedListener(google.maps.event.addListener(instance, 'position_changed', onPositionChanged));
            }
        }
    }["MarkerFunctional.useEffect"], [
        onPositionChanged
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "MarkerFunctional.useEffect": function() {
            if (instance && onShapeChanged) {
                if (shapeChangedListener !== null) {
                    google.maps.event.removeListener(shapeChangedListener);
                }
                setShapeChangedListener(google.maps.event.addListener(instance, 'shape_changed', onShapeChanged));
            }
        }
    }["MarkerFunctional.useEffect"], [
        onShapeChanged
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "MarkerFunctional.useEffect": function() {
            if (instance && onTitleChanged) {
                if (titleChangedListener !== null) {
                    google.maps.event.removeListener(titleChangedListener);
                }
                setTitleChangedListener(google.maps.event.addListener(instance, 'title_changed', onTitleChanged));
            }
        }
    }["MarkerFunctional.useEffect"], [
        onTitleChanged
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "MarkerFunctional.useEffect": function() {
            if (instance && onVisibleChanged) {
                if (visibleChangedListener !== null) {
                    google.maps.event.removeListener(visibleChangedListener);
                }
                setVisibleChangedListener(google.maps.event.addListener(instance, 'visible_changed', onVisibleChanged));
            }
        }
    }["MarkerFunctional.useEffect"], [
        onVisibleChanged
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "MarkerFunctional.useEffect": function() {
            if (instance && onZindexChanged) {
                if (zIndexChangedListener !== null) {
                    google.maps.event.removeListener(zIndexChangedListener);
                }
                setZindexChangedListener(google.maps.event.addListener(instance, 'zindex_changed', onZindexChanged));
            }
        }
    }["MarkerFunctional.useEffect"], [
        onZindexChanged
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "MarkerFunctional.useEffect": function() {
            var markerOptions = _objectSpread$d(_objectSpread$d(_objectSpread$d({}, options || defaultOptions$5), clusterer ? defaultOptions$5 : {
                map: map
            }), {}, {
                position: position
            });
            var marker = new google.maps.Marker(markerOptions);
            if (clusterer) {
                clusterer.addMarker(marker, !!noClustererRedraw);
            } else {
                marker.setMap(map);
            }
            if (position) {
                marker.setPosition(position);
            }
            if (typeof visible !== 'undefined') {
                marker.setVisible(visible);
            }
            if (typeof draggable !== 'undefined') {
                marker.setDraggable(draggable);
            }
            if (typeof clickable !== 'undefined') {
                marker.setClickable(clickable);
            }
            if (typeof cursor === 'string') {
                marker.setCursor(cursor);
            }
            if (icon) {
                marker.setIcon(icon);
            }
            if (typeof label !== 'undefined') {
                marker.setLabel(label);
            }
            if (typeof opacity !== 'undefined') {
                marker.setOpacity(opacity);
            }
            if (shape) {
                marker.setShape(shape);
            }
            if (typeof title === 'string') {
                marker.setTitle(title);
            }
            if (typeof zIndex === 'number') {
                marker.setZIndex(zIndex);
            }
            if (onDblClick) {
                setDblclickListener(google.maps.event.addListener(marker, 'dblclick', onDblClick));
            }
            if (onDragEnd) {
                setDragendListener(google.maps.event.addListener(marker, 'dragend', onDragEnd));
            }
            if (onDragStart) {
                setDragstartListener(google.maps.event.addListener(marker, 'dragstart', onDragStart));
            }
            if (onMouseDown) {
                setMousedownListener(google.maps.event.addListener(marker, 'mousedown', onMouseDown));
            }
            if (onMouseOut) {
                setMouseoutListener(google.maps.event.addListener(marker, 'mouseout', onMouseOut));
            }
            if (onMouseOver) {
                setMouseoverListener(google.maps.event.addListener(marker, 'mouseover', onMouseOver));
            }
            if (onMouseUp) {
                setMouseupListener(google.maps.event.addListener(marker, 'mouseup', onMouseUp));
            }
            if (onRightClick) {
                setRightclickListener(google.maps.event.addListener(marker, 'rightclick', onRightClick));
            }
            if (onClick) {
                setClickListener(google.maps.event.addListener(marker, 'click', onClick));
            }
            if (onDrag) {
                setDragListener(google.maps.event.addListener(marker, 'drag', onDrag));
            }
            if (onClickableChanged) {
                setClickableChangedListener(google.maps.event.addListener(marker, 'clickable_changed', onClickableChanged));
            }
            if (onCursorChanged) {
                setCursorChangedListener(google.maps.event.addListener(marker, 'cursor_changed', onCursorChanged));
            }
            if (onAnimationChanged) {
                setAnimationChangedListener(google.maps.event.addListener(marker, 'animation_changed', onAnimationChanged));
            }
            if (onDraggableChanged) {
                setDraggableChangedListener(google.maps.event.addListener(marker, 'draggable_changed', onDraggableChanged));
            }
            if (onFlatChanged) {
                setFlatChangedListener(google.maps.event.addListener(marker, 'flat_changed', onFlatChanged));
            }
            if (onIconChanged) {
                setIconChangedListener(google.maps.event.addListener(marker, 'icon_changed', onIconChanged));
            }
            if (onPositionChanged) {
                setPositionChangedListener(google.maps.event.addListener(marker, 'position_changed', onPositionChanged));
            }
            if (onShapeChanged) {
                setShapeChangedListener(google.maps.event.addListener(marker, 'shape_changed', onShapeChanged));
            }
            if (onTitleChanged) {
                setTitleChangedListener(google.maps.event.addListener(marker, 'title_changed', onTitleChanged));
            }
            if (onVisibleChanged) {
                setVisibleChangedListener(google.maps.event.addListener(marker, 'visible_changed', onVisibleChanged));
            }
            if (onZindexChanged) {
                setZindexChangedListener(google.maps.event.addListener(marker, 'zindex_changed', onZindexChanged));
            }
            setInstance(marker);
            if (onLoad) {
                onLoad(marker);
            }
            return ({
                "MarkerFunctional.useEffect": function() {
                    if (dblclickListener !== null) {
                        google.maps.event.removeListener(dblclickListener);
                    }
                    if (dragendListener !== null) {
                        google.maps.event.removeListener(dragendListener);
                    }
                    if (dragstartListener !== null) {
                        google.maps.event.removeListener(dragstartListener);
                    }
                    if (mousedownListener !== null) {
                        google.maps.event.removeListener(mousedownListener);
                    }
                    if (mouseoutListener !== null) {
                        google.maps.event.removeListener(mouseoutListener);
                    }
                    if (mouseoverListener !== null) {
                        google.maps.event.removeListener(mouseoverListener);
                    }
                    if (mouseupListener !== null) {
                        google.maps.event.removeListener(mouseupListener);
                    }
                    if (rightclickListener !== null) {
                        google.maps.event.removeListener(rightclickListener);
                    }
                    if (clickListener !== null) {
                        google.maps.event.removeListener(clickListener);
                    }
                    if (clickableChangedListener !== null) {
                        google.maps.event.removeListener(clickableChangedListener);
                    }
                    if (cursorChangedListener !== null) {
                        google.maps.event.removeListener(cursorChangedListener);
                    }
                    if (animationChangedListener !== null) {
                        google.maps.event.removeListener(animationChangedListener);
                    }
                    if (draggableChangedListener !== null) {
                        google.maps.event.removeListener(draggableChangedListener);
                    }
                    if (flatChangedListener !== null) {
                        google.maps.event.removeListener(flatChangedListener);
                    }
                    if (iconChangedListener !== null) {
                        google.maps.event.removeListener(iconChangedListener);
                    }
                    if (positionChangedListener !== null) {
                        google.maps.event.removeListener(positionChangedListener);
                    }
                    if (titleChangedListener !== null) {
                        google.maps.event.removeListener(titleChangedListener);
                    }
                    if (visibleChangedListener !== null) {
                        google.maps.event.removeListener(visibleChangedListener);
                    }
                    if (zIndexChangedListener !== null) {
                        google.maps.event.removeListener(zIndexChangedListener);
                    }
                    if (onUnmount) {
                        onUnmount(marker);
                    }
                    if (clusterer) {
                        clusterer.removeMarker(marker, !!noClustererRedraw);
                    } else if (marker) {
                        marker.setMap(null);
                    }
                }
            })["MarkerFunctional.useEffect"];
        }
    }["MarkerFunctional.useEffect"], []);
    var chx = (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "MarkerFunctional.useMemo[chx]": function() {
            return children ? __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Children"].map(children, {
                "MarkerFunctional.useMemo[chx]": function(child) {
                    if (!(0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["isValidElement"])(child)) {
                        return child;
                    }
                    var elementChild = child;
                    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cloneElement"])(elementChild, {
                        anchor: instance
                    });
                }
            }["MarkerFunctional.useMemo[chx]"]) : null;
        }
    }["MarkerFunctional.useMemo[chx]"], [
        children,
        instance
    ]);
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(__TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
        children: chx
    }) || null;
}
var MarkerF = (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["memo"])(MarkerFunctional);
var Marker = /*#__PURE__*/ function(PureComponent) {
    "use strict";
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_inherits$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(Marker, PureComponent);
    function Marker() {
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_class_call_check$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(this, Marker);
        var _this;
        _this = (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_call_super$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(this, Marker, arguments);
        _defineProperty(_this, "registeredEvents", []);
        return _this;
    }
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_create_class$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(Marker, [
        {
            key: "componentDidMount",
            value: function componentDidMount() {
                var _this = this;
                return _asyncToGenerator(function() {
                    var markerOptions;
                    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$tslib$2f$tslib$2e$es6$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$5f$_generator__as__$5f3e$__["_"])(this, function(_state) {
                        markerOptions = _objectSpread$d(_objectSpread$d(_objectSpread$d({}, _this.props.options || defaultOptions$5), _this.props.clusterer ? defaultOptions$5 : {
                            map: _this.context
                        }), {}, {
                            position: _this.props.position
                        });
                        // Unfortunately we can't just do this in the contstructor, because the
                        // `MapContext` might not be filled in yet.
                        _this.marker = new google.maps.Marker(markerOptions);
                        if (_this.props.clusterer) {
                            _this.props.clusterer.addMarker(_this.marker, !!_this.props.noClustererRedraw);
                        } else {
                            _this.marker.setMap(_this.context);
                        }
                        _this.registeredEvents = applyUpdatersToPropsAndRegisterEvents({
                            updaterMap: updaterMap$f,
                            eventMap: eventMap$f,
                            prevProps: {},
                            nextProps: _this.props,
                            instance: _this.marker
                        });
                        if (_this.props.onLoad) {
                            _this.props.onLoad(_this.marker);
                        }
                        return [
                            2
                        ];
                    });
                })();
            }
        },
        {
            key: "componentDidUpdate",
            value: function componentDidUpdate(prevProps) {
                if (this.marker) {
                    unregisterEvents(this.registeredEvents);
                    this.registeredEvents = applyUpdatersToPropsAndRegisterEvents({
                        updaterMap: updaterMap$f,
                        eventMap: eventMap$f,
                        prevProps: prevProps,
                        nextProps: this.props,
                        instance: this.marker
                    });
                }
            }
        },
        {
            key: "componentWillUnmount",
            value: function componentWillUnmount() {
                if (!this.marker) {
                    return;
                }
                if (this.props.onUnmount) {
                    this.props.onUnmount(this.marker);
                }
                unregisterEvents(this.registeredEvents);
                if (this.props.clusterer) {
                    this.props.clusterer.removeMarker(this.marker, !!this.props.noClustererRedraw);
                } else if (this.marker) {
                    this.marker.setMap(null);
                }
            }
        },
        {
            key: "render",
            value: function render() {
                var _this = this;
                var children = this.props.children ? __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Children"].map(this.props.children, function(child) {
                    if (!(0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["isValidElement"])(child)) {
                        return child;
                    }
                    var elementChild = child;
                    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cloneElement"])(elementChild, {
                        anchor: _this.marker
                    });
                }) : null;
                return children || null;
            }
        }
    ]);
    return Marker;
}(__TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["PureComponent"]);
_defineProperty(Marker, "contextType", MapContext);
var ClusterIcon = /** @class */ function() {
    function ClusterIcon(cluster, styles) {
        cluster.getClusterer().extend(ClusterIcon, google.maps.OverlayView);
        this.cluster = cluster;
        this.clusterClassName = this.cluster.getClusterer().getClusterClass();
        this.className = this.clusterClassName;
        this.styles = styles;
        this.center = undefined;
        this.div = null;
        this.sums = null;
        this.visible = false;
        this.boundsChangedListener = null;
        this.url = '';
        this.height = 0;
        this.width = 0;
        this.anchorText = [
            0,
            0
        ];
        this.anchorIcon = [
            0,
            0
        ];
        this.textColor = 'black';
        this.textSize = 11;
        this.textDecoration = 'none';
        this.fontWeight = 'bold';
        this.fontStyle = 'normal';
        this.fontFamily = 'Arial,sans-serif';
        this.backgroundPosition = '0 0';
        this.cMouseDownInCluster = null;
        this.cDraggingMapByCluster = null;
        this.timeOut = null;
        this.setMap(cluster.getMap()); // Note: this causes onAdd to be called
        this.onBoundsChanged = this.onBoundsChanged.bind(this);
        this.onMouseDown = this.onMouseDown.bind(this);
        this.onClick = this.onClick.bind(this);
        this.onMouseOver = this.onMouseOver.bind(this);
        this.onMouseOut = this.onMouseOut.bind(this);
        this.onAdd = this.onAdd.bind(this);
        this.onRemove = this.onRemove.bind(this);
        this.draw = this.draw.bind(this);
        this.hide = this.hide.bind(this);
        this.show = this.show.bind(this);
        this.useStyle = this.useStyle.bind(this);
        this.setCenter = this.setCenter.bind(this);
        this.getPosFromLatLng = this.getPosFromLatLng.bind(this);
    }
    ClusterIcon.prototype.onBoundsChanged = function() {
        this.cDraggingMapByCluster = this.cMouseDownInCluster;
    };
    ClusterIcon.prototype.onMouseDown = function() {
        this.cMouseDownInCluster = true;
        this.cDraggingMapByCluster = false;
    };
    ClusterIcon.prototype.onClick = function(event) {
        this.cMouseDownInCluster = false;
        if (!this.cDraggingMapByCluster) {
            var markerClusterer_1 = this.cluster.getClusterer();
            /**
       * This event is fired when a cluster marker is clicked.
       * @name MarkerClusterer#click
       * @param {Cluster} c The cluster that was clicked.
       * @event
       */ google.maps.event.trigger(markerClusterer_1, 'click', this.cluster);
            google.maps.event.trigger(markerClusterer_1, 'clusterclick', this.cluster); // deprecated name
            // The default click handler follows. Disable it by setting
            // the zoomOnClick property to false.
            if (markerClusterer_1.getZoomOnClick()) {
                // Zoom into the cluster.
                var maxZoom_1 = markerClusterer_1.getMaxZoom();
                var bounds_1 = this.cluster.getBounds();
                var map = markerClusterer_1.getMap();
                if (map !== null && 'fitBounds' in map) {
                    map.fitBounds(bounds_1);
                }
                // There is a fix for Issue 170 here:
                this.timeOut = window.setTimeout(function() {
                    var map = markerClusterer_1.getMap();
                    if (map !== null) {
                        if ('fitBounds' in map) {
                            map.fitBounds(bounds_1);
                        }
                        var zoom = map.getZoom() || 0;
                        // Don't zoom beyond the max zoom level
                        if (maxZoom_1 !== null && zoom > maxZoom_1) {
                            map.setZoom(maxZoom_1 + 1);
                        }
                    }
                }, 100);
            }
            // Prevent event propagation to the map:
            event.cancelBubble = true;
            if (event.stopPropagation) {
                event.stopPropagation();
            }
        }
    };
    ClusterIcon.prototype.onMouseOver = function() {
        /**
     * This event is fired when the mouse moves over a cluster marker.
     * @name MarkerClusterer#mouseover
     * @param {Cluster} c The cluster that the mouse moved over.
     * @event
     */ google.maps.event.trigger(this.cluster.getClusterer(), 'mouseover', this.cluster);
    };
    ClusterIcon.prototype.onMouseOut = function() {
        /**
     * This event is fired when the mouse moves out of a cluster marker.
     * @name MarkerClusterer#mouseout
     * @param {Cluster} c The cluster that the mouse moved out of.
     * @event
     */ google.maps.event.trigger(this.cluster.getClusterer(), 'mouseout', this.cluster);
    };
    ClusterIcon.prototype.onAdd = function() {
        var _a;
        this.div = document.createElement('div');
        this.div.className = this.className;
        if (this.visible) {
            this.show();
        }
        (_a = this.getPanes()) === null || _a === void 0 ? void 0 : _a.overlayMouseTarget.appendChild(this.div);
        var map = this.getMap();
        if (map !== null) {
            // Fix for Issue 157
            this.boundsChangedListener = google.maps.event.addListener(map, 'bounds_changed', this.onBoundsChanged);
            this.div.addEventListener('mousedown', this.onMouseDown);
            this.div.addEventListener('click', this.onClick);
            this.div.addEventListener('mouseover', this.onMouseOver);
            this.div.addEventListener('mouseout', this.onMouseOut);
        }
    };
    ClusterIcon.prototype.onRemove = function() {
        if (this.div && this.div.parentNode) {
            this.hide();
            if (this.boundsChangedListener !== null) {
                google.maps.event.removeListener(this.boundsChangedListener);
            }
            this.div.removeEventListener('mousedown', this.onMouseDown);
            this.div.removeEventListener('click', this.onClick);
            this.div.removeEventListener('mouseover', this.onMouseOver);
            this.div.removeEventListener('mouseout', this.onMouseOut);
            this.div.parentNode.removeChild(this.div);
            if (this.timeOut !== null) {
                window.clearTimeout(this.timeOut);
                this.timeOut = null;
            }
            this.div = null;
        }
    };
    ClusterIcon.prototype.draw = function() {
        if (this.visible && this.div !== null && this.center) {
            var pos = this.getPosFromLatLng(this.center);
            this.div.style.top = pos !== null ? "".concat(pos.y, "px") : '0';
            this.div.style.left = pos !== null ? "".concat(pos.x, "px") : '0';
        }
    };
    ClusterIcon.prototype.hide = function() {
        if (this.div) {
            this.div.style.display = 'none';
        }
        this.visible = false;
    };
    ClusterIcon.prototype.show = function() {
        var _a, _b, _c, _d, _e, _f;
        if (this.div && this.center) {
            var divTitle = this.sums === null || typeof this.sums.title === 'undefined' || this.sums.title === '' ? this.cluster.getClusterer().getTitle() : this.sums.title;
            // NOTE: values must be specified in px units
            var bp = this.backgroundPosition.split(' ');
            var spriteH = parseInt(((_a = bp[0]) === null || _a === void 0 ? void 0 : _a.replace(/^\s+|\s+$/g, '')) || '0', 10);
            var spriteV = parseInt(((_b = bp[1]) === null || _b === void 0 ? void 0 : _b.replace(/^\s+|\s+$/g, '')) || '0', 10);
            var pos = this.getPosFromLatLng(this.center);
            this.div.className = this.className;
            this.div.setAttribute('style', "cursor: pointer; position: absolute; top: ".concat(pos !== null ? "".concat(pos.y, "px") : '0', "; left: ").concat(pos !== null ? "".concat(pos.x, "px") : '0', "; width: ").concat(this.width, "px; height: ").concat(this.height, "px; "));
            var img = document.createElement('img');
            img.alt = divTitle;
            img.src = this.url;
            img.width = this.width;
            img.height = this.height;
            img.setAttribute('style', "position: absolute; top: ".concat(spriteV, "px; left: ").concat(spriteH, "px"));
            if (!this.cluster.getClusterer().enableRetinaIcons) {
                img.style.clip = "rect(-".concat(spriteV, "px, -").concat(spriteH + this.width, "px, -").concat(spriteV + this.height, ", -").concat(spriteH, ")");
            }
            var textElm = document.createElement('div');
            textElm.setAttribute('style', "position: absolute; top: ".concat(this.anchorText[0], "px; left: ").concat(this.anchorText[1], "px; color: ").concat(this.textColor, "; font-size: ").concat(this.textSize, "px; font-family: ").concat(this.fontFamily, "; font-weight: ").concat(this.fontWeight, "; fontStyle: ").concat(this.fontStyle, "; text-decoration: ").concat(this.textDecoration, "; text-align: center; width: ").concat(this.width, "px; line-height: ").concat(this.height, "px"));
            if ((_c = this.sums) === null || _c === void 0 ? void 0 : _c.text) textElm.innerText = "".concat((_d = this.sums) === null || _d === void 0 ? void 0 : _d.text);
            if ((_e = this.sums) === null || _e === void 0 ? void 0 : _e.html) textElm.innerHTML = "".concat((_f = this.sums) === null || _f === void 0 ? void 0 : _f.html);
            this.div.innerHTML = '';
            this.div.appendChild(img);
            this.div.appendChild(textElm);
            this.div.title = divTitle;
            this.div.style.display = '';
        }
        this.visible = true;
    };
    ClusterIcon.prototype.useStyle = function(sums) {
        this.sums = sums;
        var styles = this.cluster.getClusterer().getStyles();
        var style = styles[Math.min(styles.length - 1, Math.max(0, sums.index - 1))];
        if (style) {
            this.url = style.url;
            this.height = style.height;
            this.width = style.width;
            if (style.className) {
                this.className = "".concat(this.clusterClassName, " ").concat(style.className);
            }
            this.anchorText = style.anchorText || [
                0,
                0
            ];
            this.anchorIcon = style.anchorIcon || [
                this.height / 2,
                this.width / 2
            ];
            this.textColor = style.textColor || 'black';
            this.textSize = style.textSize || 11;
            this.textDecoration = style.textDecoration || 'none';
            this.fontWeight = style.fontWeight || 'bold';
            this.fontStyle = style.fontStyle || 'normal';
            this.fontFamily = style.fontFamily || 'Arial,sans-serif';
            this.backgroundPosition = style.backgroundPosition || '0 0';
        }
    };
    ClusterIcon.prototype.setCenter = function(center) {
        this.center = center;
    };
    ClusterIcon.prototype.getPosFromLatLng = function(latlng) {
        var pos = this.getProjection().fromLatLngToDivPixel(latlng);
        if (pos !== null) {
            pos.x -= this.anchorIcon[1];
            pos.y -= this.anchorIcon[0];
        }
        return pos;
    };
    return ClusterIcon;
}();
/* global google */ var Cluster$1 = /** @class */ function() {
    function Cluster(markerClusterer) {
        this.markerClusterer = markerClusterer;
        this.map = this.markerClusterer.getMap();
        this.gridSize = this.markerClusterer.getGridSize();
        this.minClusterSize = this.markerClusterer.getMinimumClusterSize();
        this.averageCenter = this.markerClusterer.getAverageCenter();
        this.markers = [];
        this.center = undefined;
        this.bounds = null;
        this.clusterIcon = new ClusterIcon(this, this.markerClusterer.getStyles());
        this.getSize = this.getSize.bind(this);
        this.getMarkers = this.getMarkers.bind(this);
        this.getCenter = this.getCenter.bind(this);
        this.getMap = this.getMap.bind(this);
        this.getClusterer = this.getClusterer.bind(this);
        this.getBounds = this.getBounds.bind(this);
        this.remove = this.remove.bind(this);
        this.addMarker = this.addMarker.bind(this);
        this.isMarkerInClusterBounds = this.isMarkerInClusterBounds.bind(this);
        this.calculateBounds = this.calculateBounds.bind(this);
        this.updateIcon = this.updateIcon.bind(this);
        this.isMarkerAlreadyAdded = this.isMarkerAlreadyAdded.bind(this);
    }
    Cluster.prototype.getSize = function() {
        return this.markers.length;
    };
    Cluster.prototype.getMarkers = function() {
        return this.markers;
    };
    Cluster.prototype.getCenter = function() {
        return this.center;
    };
    Cluster.prototype.getMap = function() {
        return this.map;
    };
    Cluster.prototype.getClusterer = function() {
        return this.markerClusterer;
    };
    Cluster.prototype.getBounds = function() {
        var bounds = new google.maps.LatLngBounds(this.center, this.center);
        var markers = this.getMarkers();
        for(var _i = 0, markers_1 = markers; _i < markers_1.length; _i++){
            var marker = markers_1[_i];
            var position = marker.getPosition();
            if (position) {
                bounds.extend(position);
            }
        }
        return bounds;
    };
    Cluster.prototype.remove = function() {
        this.clusterIcon.setMap(null);
        this.markers = [];
        // eslint-disable-next-line @typescript-eslint/ban-ts-comment
        // @ts-ignore
        delete this.markers;
    };
    Cluster.prototype.addMarker = function(marker) {
        var _a;
        if (this.isMarkerAlreadyAdded(marker)) {
            return false;
        }
        if (!this.center) {
            var position = marker.getPosition();
            if (position) {
                this.center = position;
                this.calculateBounds();
            }
        } else {
            if (this.averageCenter) {
                var position = marker.getPosition();
                if (position) {
                    var length_1 = this.markers.length + 1;
                    this.center = new google.maps.LatLng((this.center.lat() * (length_1 - 1) + position.lat()) / length_1, (this.center.lng() * (length_1 - 1) + position.lng()) / length_1);
                    this.calculateBounds();
                }
            }
        }
        marker.isAdded = true;
        this.markers.push(marker);
        var mCount = this.markers.length;
        var maxZoom = this.markerClusterer.getMaxZoom();
        var zoom = (_a = this.map) === null || _a === void 0 ? void 0 : _a.getZoom();
        if (maxZoom !== null && typeof zoom !== 'undefined' && zoom > maxZoom) {
            // Zoomed in past max zoom, so show the marker.
            if (marker.getMap() !== this.map) {
                marker.setMap(this.map);
            }
        } else if (mCount < this.minClusterSize) {
            // Min cluster size not reached so show the marker.
            if (marker.getMap() !== this.map) {
                marker.setMap(this.map);
            }
        } else if (mCount === this.minClusterSize) {
            // Hide the markers that were showing.
            for(var _i = 0, _b = this.markers; _i < _b.length; _i++){
                var markerElement = _b[_i];
                markerElement.setMap(null);
            }
        } else {
            marker.setMap(null);
        }
        return true;
    };
    Cluster.prototype.isMarkerInClusterBounds = function(marker) {
        if (this.bounds !== null) {
            var position = marker.getPosition();
            if (position) {
                return this.bounds.contains(position);
            }
        }
        return false;
    };
    Cluster.prototype.calculateBounds = function() {
        this.bounds = this.markerClusterer.getExtendedBounds(new google.maps.LatLngBounds(this.center, this.center));
    };
    Cluster.prototype.updateIcon = function() {
        var _a;
        var mCount = this.markers.length;
        var maxZoom = this.markerClusterer.getMaxZoom();
        var zoom = (_a = this.map) === null || _a === void 0 ? void 0 : _a.getZoom();
        if (maxZoom !== null && typeof zoom !== 'undefined' && zoom > maxZoom) {
            this.clusterIcon.hide();
            return;
        }
        if (mCount < this.minClusterSize) {
            // Min cluster size not yet reached.
            this.clusterIcon.hide();
            return;
        }
        if (this.center) {
            this.clusterIcon.setCenter(this.center);
        }
        this.clusterIcon.useStyle(this.markerClusterer.getCalculator()(this.markers, this.markerClusterer.getStyles().length));
        this.clusterIcon.show();
    };
    Cluster.prototype.isMarkerAlreadyAdded = function(marker) {
        if (this.markers.includes) {
            return this.markers.includes(marker);
        }
        for(var i = 0; i < this.markers.length; i++){
            if (marker === this.markers[i]) {
                return true;
            }
        }
        return false;
    };
    return Cluster;
}();
/* global google */ /* eslint-disable filenames/match-regex */ /**
 * Supports up to 9007199254740991 (Number.MAX_SAFE_INTEGER) markers
 * which is not a problem as max array length is 4294967296 (2**32)
 */ function CALCULATOR(markers, numStyles) {
    var count = markers.length;
    var numberOfDigits = count.toString().length;
    var index = Math.min(numberOfDigits, numStyles);
    return {
        text: count.toString(),
        index: index,
        title: ''
    };
}
var BATCH_SIZE = 2000;
var BATCH_SIZE_IE = 500;
var IMAGE_PATH = 'https://developers.google.com/maps/documentation/javascript/examples/markerclusterer/m';
var IMAGE_EXTENSION = 'png';
var IMAGE_SIZES = [
    53,
    56,
    66,
    78,
    90
];
var CLUSTERER_CLASS = 'cluster';
var Clusterer = /** @class */ function() {
    function Clusterer(map, optMarkers, optOptions) {
        if (optMarkers === void 0) {
            optMarkers = [];
        }
        if (optOptions === void 0) {
            optOptions = {};
        }
        this.getMinimumClusterSize = this.getMinimumClusterSize.bind(this);
        this.setMinimumClusterSize = this.setMinimumClusterSize.bind(this);
        this.getEnableRetinaIcons = this.getEnableRetinaIcons.bind(this);
        this.setEnableRetinaIcons = this.setEnableRetinaIcons.bind(this);
        this.addToClosestCluster = this.addToClosestCluster.bind(this);
        this.getImageExtension = this.getImageExtension.bind(this);
        this.setImageExtension = this.setImageExtension.bind(this);
        this.getExtendedBounds = this.getExtendedBounds.bind(this);
        this.getAverageCenter = this.getAverageCenter.bind(this);
        this.setAverageCenter = this.setAverageCenter.bind(this);
        this.getTotalClusters = this.getTotalClusters.bind(this);
        this.fitMapToMarkers = this.fitMapToMarkers.bind(this);
        this.getIgnoreHidden = this.getIgnoreHidden.bind(this);
        this.setIgnoreHidden = this.setIgnoreHidden.bind(this);
        this.getClusterClass = this.getClusterClass.bind(this);
        this.setClusterClass = this.setClusterClass.bind(this);
        this.getTotalMarkers = this.getTotalMarkers.bind(this);
        this.getZoomOnClick = this.getZoomOnClick.bind(this);
        this.setZoomOnClick = this.setZoomOnClick.bind(this);
        this.getBatchSizeIE = this.getBatchSizeIE.bind(this);
        this.setBatchSizeIE = this.setBatchSizeIE.bind(this);
        this.createClusters = this.createClusters.bind(this);
        this.onZoomChanged = this.onZoomChanged.bind(this);
        this.getImageSizes = this.getImageSizes.bind(this);
        this.setImageSizes = this.setImageSizes.bind(this);
        this.getCalculator = this.getCalculator.bind(this);
        this.setCalculator = this.setCalculator.bind(this);
        this.removeMarkers = this.removeMarkers.bind(this);
        this.resetViewport = this.resetViewport.bind(this);
        this.getImagePath = this.getImagePath.bind(this);
        this.setImagePath = this.setImagePath.bind(this);
        this.pushMarkerTo = this.pushMarkerTo.bind(this);
        this.removeMarker = this.removeMarker.bind(this);
        this.clearMarkers = this.clearMarkers.bind(this);
        this.setupStyles = this.setupStyles.bind(this);
        this.getGridSize = this.getGridSize.bind(this);
        this.setGridSize = this.setGridSize.bind(this);
        this.getClusters = this.getClusters.bind(this);
        this.getMaxZoom = this.getMaxZoom.bind(this);
        this.setMaxZoom = this.setMaxZoom.bind(this);
        this.getMarkers = this.getMarkers.bind(this);
        this.addMarkers = this.addMarkers.bind(this);
        this.getStyles = this.getStyles.bind(this);
        this.setStyles = this.setStyles.bind(this);
        this.addMarker = this.addMarker.bind(this);
        this.onRemove = this.onRemove.bind(this);
        this.getTitle = this.getTitle.bind(this);
        this.setTitle = this.setTitle.bind(this);
        this.repaint = this.repaint.bind(this);
        this.onIdle = this.onIdle.bind(this);
        this.redraw = this.redraw.bind(this);
        this.onAdd = this.onAdd.bind(this);
        this.draw = this.draw.bind(this);
        this.extend = this.extend.bind(this);
        this.extend(Clusterer, google.maps.OverlayView);
        this.markers = [];
        this.clusters = [];
        this.listeners = [];
        this.activeMap = null;
        this.ready = false;
        this.gridSize = optOptions.gridSize || 60;
        this.minClusterSize = optOptions.minimumClusterSize || 2;
        this.maxZoom = optOptions.maxZoom || null;
        this.styles = optOptions.styles || [];
        this.title = optOptions.title || '';
        this.zoomOnClick = true;
        if (optOptions.zoomOnClick !== undefined) {
            this.zoomOnClick = optOptions.zoomOnClick;
        }
        this.averageCenter = false;
        if (optOptions.averageCenter !== undefined) {
            this.averageCenter = optOptions.averageCenter;
        }
        this.ignoreHidden = false;
        if (optOptions.ignoreHidden !== undefined) {
            this.ignoreHidden = optOptions.ignoreHidden;
        }
        this.enableRetinaIcons = false;
        if (optOptions.enableRetinaIcons !== undefined) {
            this.enableRetinaIcons = optOptions.enableRetinaIcons;
        }
        this.imagePath = optOptions.imagePath || IMAGE_PATH;
        this.imageExtension = optOptions.imageExtension || IMAGE_EXTENSION;
        this.imageSizes = optOptions.imageSizes || IMAGE_SIZES;
        this.calculator = optOptions.calculator || CALCULATOR;
        this.batchSize = optOptions.batchSize || BATCH_SIZE;
        this.batchSizeIE = optOptions.batchSizeIE || BATCH_SIZE_IE;
        this.clusterClass = optOptions.clusterClass || CLUSTERER_CLASS;
        if (navigator.userAgent.toLowerCase().indexOf('msie') !== -1) {
            // Try to avoid IE timeout when processing a huge number of markers:
            this.batchSize = this.batchSizeIE;
        }
        this.timerRefStatic = null;
        this.setupStyles();
        this.addMarkers(optMarkers, true);
        this.setMap(map); // Note: this causes onAdd to be called
    }
    Clusterer.prototype.onZoomChanged = function() {
        var _a, _b;
        this.resetViewport(false);
        // Workaround for this Google bug: when map is at level 0 and "-" of
        // zoom slider is clicked, a "zoom_changed" event is fired even though
        // the map doesn't zoom out any further. In this situation, no "idle"
        // event is triggered so the cluster markers that have been removed
        // do not get redrawn. Same goes for a zoom in at maxZoom.
        if (((_a = this.getMap()) === null || _a === void 0 ? void 0 : _a.getZoom()) === (this.get('minZoom') || 0) || ((_b = this.getMap()) === null || _b === void 0 ? void 0 : _b.getZoom()) === this.get('maxZoom')) {
            google.maps.event.trigger(this, 'idle');
        }
    };
    Clusterer.prototype.onIdle = function() {
        this.redraw();
    };
    Clusterer.prototype.onAdd = function() {
        var map = this.getMap();
        this.activeMap = map;
        this.ready = true;
        this.repaint();
        if (map !== null) {
            // Add the map event listeners
            this.listeners = [
                google.maps.event.addListener(map, 'zoom_changed', this.onZoomChanged),
                google.maps.event.addListener(map, 'idle', this.onIdle)
            ];
        }
    };
    Clusterer.prototype.onRemove = function() {
        // Put all the managed markers back on the map:
        for(var _i = 0, _a = this.markers; _i < _a.length; _i++){
            var marker = _a[_i];
            if (marker.getMap() !== this.activeMap) {
                marker.setMap(this.activeMap);
            }
        }
        // Remove all clusters:
        for(var _b = 0, _c = this.clusters; _b < _c.length; _b++){
            var cluster = _c[_b];
            cluster.remove();
        }
        this.clusters = [];
        // Remove map event listeners:
        for(var _d = 0, _e = this.listeners; _d < _e.length; _d++){
            var listener = _e[_d];
            google.maps.event.removeListener(listener);
        }
        this.listeners = [];
        this.activeMap = null;
        this.ready = false;
    };
    Clusterer.prototype.draw = function() {
        return;
    };
    Clusterer.prototype.getMap = function() {
        return null;
    };
    Clusterer.prototype.getPanes = function() {
        return null;
    };
    Clusterer.prototype.getProjection = function() {
        return {
            fromContainerPixelToLatLng: function fromContainerPixelToLatLng() {
                return null;
            },
            fromDivPixelToLatLng: function fromDivPixelToLatLng() {
                return null;
            },
            fromLatLngToContainerPixel: function fromLatLngToContainerPixel() {
                return null;
            },
            fromLatLngToDivPixel: function fromLatLngToDivPixel() {
                return null;
            },
            getVisibleRegion: function getVisibleRegion() {
                return null;
            },
            getWorldWidth: function getWorldWidth() {
                return 0;
            }
        };
    };
    Clusterer.prototype.setMap = function() {
        return;
    };
    Clusterer.prototype.addListener = function() {
        return {
            remove: function remove() {
                return;
            }
        };
    };
    Clusterer.prototype.bindTo = function() {
        return;
    };
    Clusterer.prototype.get = function() {
        return;
    };
    Clusterer.prototype.notify = function() {
        return;
    };
    Clusterer.prototype.set = function() {
        return;
    };
    Clusterer.prototype.setValues = function() {
        return;
    };
    Clusterer.prototype.unbind = function() {
        return;
    };
    Clusterer.prototype.unbindAll = function() {
        return;
    };
    Clusterer.prototype.setupStyles = function() {
        if (this.styles.length > 0) {
            return;
        }
        for(var i = 0; i < this.imageSizes.length; i++){
            this.styles.push({
                url: "".concat(this.imagePath + (i + 1), ".").concat(this.imageExtension),
                height: this.imageSizes[i] || 0,
                width: this.imageSizes[i] || 0
            });
        }
    };
    Clusterer.prototype.fitMapToMarkers = function() {
        var markers = this.getMarkers();
        var bounds = new google.maps.LatLngBounds();
        for(var _i = 0, markers_1 = markers; _i < markers_1.length; _i++){
            var marker = markers_1[_i];
            var position = marker.getPosition();
            if (position) {
                bounds.extend(position);
            }
        }
        var map = this.getMap();
        if (map !== null && 'fitBounds' in map) {
            map.fitBounds(bounds);
        }
    };
    Clusterer.prototype.getGridSize = function() {
        return this.gridSize;
    };
    Clusterer.prototype.setGridSize = function(gridSize) {
        this.gridSize = gridSize;
    };
    Clusterer.prototype.getMinimumClusterSize = function() {
        return this.minClusterSize;
    };
    Clusterer.prototype.setMinimumClusterSize = function(minimumClusterSize) {
        this.minClusterSize = minimumClusterSize;
    };
    Clusterer.prototype.getMaxZoom = function() {
        return this.maxZoom;
    };
    Clusterer.prototype.setMaxZoom = function(maxZoom) {
        this.maxZoom = maxZoom;
    };
    Clusterer.prototype.getStyles = function() {
        return this.styles;
    };
    Clusterer.prototype.setStyles = function(styles) {
        this.styles = styles;
    };
    Clusterer.prototype.getTitle = function() {
        return this.title;
    };
    Clusterer.prototype.setTitle = function(title) {
        this.title = title;
    };
    Clusterer.prototype.getZoomOnClick = function() {
        return this.zoomOnClick;
    };
    Clusterer.prototype.setZoomOnClick = function(zoomOnClick) {
        this.zoomOnClick = zoomOnClick;
    };
    Clusterer.prototype.getAverageCenter = function() {
        return this.averageCenter;
    };
    Clusterer.prototype.setAverageCenter = function(averageCenter) {
        this.averageCenter = averageCenter;
    };
    Clusterer.prototype.getIgnoreHidden = function() {
        return this.ignoreHidden;
    };
    Clusterer.prototype.setIgnoreHidden = function(ignoreHidden) {
        this.ignoreHidden = ignoreHidden;
    };
    Clusterer.prototype.getEnableRetinaIcons = function() {
        return this.enableRetinaIcons;
    };
    Clusterer.prototype.setEnableRetinaIcons = function(enableRetinaIcons) {
        this.enableRetinaIcons = enableRetinaIcons;
    };
    Clusterer.prototype.getImageExtension = function() {
        return this.imageExtension;
    };
    Clusterer.prototype.setImageExtension = function(imageExtension) {
        this.imageExtension = imageExtension;
    };
    Clusterer.prototype.getImagePath = function() {
        return this.imagePath;
    };
    Clusterer.prototype.setImagePath = function(imagePath) {
        this.imagePath = imagePath;
    };
    Clusterer.prototype.getImageSizes = function() {
        return this.imageSizes;
    };
    Clusterer.prototype.setImageSizes = function(imageSizes) {
        this.imageSizes = imageSizes;
    };
    Clusterer.prototype.getCalculator = function() {
        return this.calculator;
    };
    Clusterer.prototype.setCalculator = function(calculator) {
        this.calculator = calculator;
    };
    Clusterer.prototype.getBatchSizeIE = function() {
        return this.batchSizeIE;
    };
    Clusterer.prototype.setBatchSizeIE = function(batchSizeIE) {
        this.batchSizeIE = batchSizeIE;
    };
    Clusterer.prototype.getClusterClass = function() {
        return this.clusterClass;
    };
    Clusterer.prototype.setClusterClass = function(clusterClass) {
        this.clusterClass = clusterClass;
    };
    Clusterer.prototype.getMarkers = function() {
        return this.markers;
    };
    Clusterer.prototype.getTotalMarkers = function() {
        return this.markers.length;
    };
    Clusterer.prototype.getClusters = function() {
        return this.clusters;
    };
    Clusterer.prototype.getTotalClusters = function() {
        return this.clusters.length;
    };
    Clusterer.prototype.addMarker = function(marker, optNoDraw) {
        this.pushMarkerTo(marker);
        if (!optNoDraw) {
            this.redraw();
        }
    };
    Clusterer.prototype.addMarkers = function(markers, optNoDraw) {
        for(var key in markers){
            if (Object.prototype.hasOwnProperty.call(markers, key)) {
                var marker = markers[key];
                if (marker) {
                    this.pushMarkerTo(marker);
                }
            }
        }
        if (!optNoDraw) {
            this.redraw();
        }
    };
    Clusterer.prototype.pushMarkerTo = function(marker) {
        var _this = this;
        // If the marker is draggable add a listener so we can update the clusters on the dragend:
        if (marker.getDraggable()) {
            google.maps.event.addListener(marker, 'dragend', function() {
                if (_this.ready) {
                    marker.isAdded = false;
                    _this.repaint();
                }
            });
        }
        marker.isAdded = false;
        this.markers.push(marker);
    };
    Clusterer.prototype.removeMarker_ = function(marker) {
        var index = -1;
        if (this.markers.indexOf) {
            index = this.markers.indexOf(marker);
        } else {
            for(var i = 0; i < this.markers.length; i++){
                if (marker === this.markers[i]) {
                    index = i;
                    break;
                }
            }
        }
        if (index === -1) {
            // Marker is not in our list of markers, so do nothing:
            return false;
        }
        marker.setMap(null);
        this.markers.splice(index, 1); // Remove the marker from the list of managed markers
        return true;
    };
    Clusterer.prototype.removeMarker = function(marker, optNoDraw) {
        var removed = this.removeMarker_(marker);
        if (!optNoDraw && removed) {
            this.repaint();
        }
        return removed;
    };
    Clusterer.prototype.removeMarkers = function(markers, optNoDraw) {
        var removed = false;
        for(var _i = 0, markers_2 = markers; _i < markers_2.length; _i++){
            var marker = markers_2[_i];
            removed = removed || this.removeMarker_(marker);
        }
        if (!optNoDraw && removed) {
            this.repaint();
        }
        return removed;
    };
    Clusterer.prototype.clearMarkers = function() {
        this.resetViewport(true);
        this.markers = [];
    };
    Clusterer.prototype.repaint = function() {
        var oldClusters = this.clusters.slice();
        this.clusters = [];
        this.resetViewport(false);
        this.redraw();
        // Remove the old clusters.
        // Do it in a timeout to prevent blinking effect.
        setTimeout(function timeout() {
            for(var _i = 0, oldClusters_1 = oldClusters; _i < oldClusters_1.length; _i++){
                var oldCluster = oldClusters_1[_i];
                oldCluster.remove();
            }
        }, 0);
    };
    Clusterer.prototype.getExtendedBounds = function(bounds) {
        var projection = this.getProjection();
        // Convert the points to pixels and the extend out by the grid size.
        var trPix = projection.fromLatLngToDivPixel(// Turn the bounds into latlng.
        new google.maps.LatLng(bounds.getNorthEast().lat(), bounds.getNorthEast().lng()));
        if (trPix !== null) {
            trPix.x += this.gridSize;
            trPix.y -= this.gridSize;
        }
        var blPix = projection.fromLatLngToDivPixel(// Turn the bounds into latlng.
        new google.maps.LatLng(bounds.getSouthWest().lat(), bounds.getSouthWest().lng()));
        if (blPix !== null) {
            blPix.x -= this.gridSize;
            blPix.y += this.gridSize;
        }
        // Extend the bounds to contain the new bounds.
        if (trPix !== null) {
            // Convert the pixel points back to LatLng nw
            var point1 = projection.fromDivPixelToLatLng(trPix);
            if (point1 !== null) {
                bounds.extend(point1);
            }
        }
        if (blPix !== null) {
            // Convert the pixel points back to LatLng sw
            var point2 = projection.fromDivPixelToLatLng(blPix);
            if (point2 !== null) {
                bounds.extend(point2);
            }
        }
        return bounds;
    };
    Clusterer.prototype.redraw = function() {
        // Redraws all the clusters.
        this.createClusters(0);
    };
    Clusterer.prototype.resetViewport = function(optHide) {
        // Remove all the clusters
        for(var _i = 0, _a = this.clusters; _i < _a.length; _i++){
            var cluster = _a[_i];
            cluster.remove();
        }
        this.clusters = [];
        // Reset the markers to not be added and to be removed from the map.
        for(var _b = 0, _c = this.markers; _b < _c.length; _b++){
            var marker = _c[_b];
            marker.isAdded = false;
            if (optHide) {
                marker.setMap(null);
            }
        }
    };
    Clusterer.prototype.distanceBetweenPoints = function(p1, p2) {
        var R = 6371; // Radius of the Earth in km
        var dLat = (p2.lat() - p1.lat()) * Math.PI / 180;
        var dLon = (p2.lng() - p1.lng()) * Math.PI / 180;
        var a = Math.sin(dLat / 2) * Math.sin(dLat / 2) + Math.cos(p1.lat() * Math.PI / 180) * Math.cos(p2.lat() * Math.PI / 180) * Math.sin(dLon / 2) * Math.sin(dLon / 2);
        return R * (2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a)));
    };
    Clusterer.prototype.isMarkerInBounds = function(marker, bounds) {
        var position = marker.getPosition();
        if (position) {
            return bounds.contains(position);
        }
        return false;
    };
    Clusterer.prototype.addToClosestCluster = function(marker) {
        var cluster;
        var distance = 40000; // Some large number
        var clusterToAddTo = null;
        for(var _i = 0, _a = this.clusters; _i < _a.length; _i++){
            var clusterElement = _a[_i];
            cluster = clusterElement;
            var center = cluster.getCenter();
            var position = marker.getPosition();
            if (center && position) {
                var d = this.distanceBetweenPoints(center, position);
                if (d < distance) {
                    distance = d;
                    clusterToAddTo = cluster;
                }
            }
        }
        if (clusterToAddTo && clusterToAddTo.isMarkerInClusterBounds(marker)) {
            clusterToAddTo.addMarker(marker);
        } else {
            cluster = new Cluster$1(this);
            cluster.addMarker(marker);
            this.clusters.push(cluster);
        }
    };
    Clusterer.prototype.createClusters = function(iFirst) {
        var _this = this;
        if (!this.ready) {
            return;
        }
        // Cancel previous batch processing if we're working on the first batch:
        if (iFirst === 0) {
            /**
       * This event is fired when the <code>Clusterer</code> begins
       *  clustering markers.
       * @name Clusterer#clusteringbegin
       * @param {Clusterer} mc The Clusterer whose markers are being clustered.
       * @event
       */ google.maps.event.trigger(this, 'clusteringbegin', this);
            if (this.timerRefStatic !== null) {
                window.clearTimeout(this.timerRefStatic);
                // eslint-disable-next-line @typescript-eslint/ban-ts-comment
                // @ts-ignore
                delete this.timerRefStatic;
            }
        }
        var map = this.getMap();
        var bounds = map !== null && 'getBounds' in map ? map.getBounds() : null;
        var zoom = (map === null || map === void 0 ? void 0 : map.getZoom()) || 0;
        // Get our current map view bounds.
        // Create a new bounds object so we don't affect the map.
        //
        // See Comments 9 & 11 on Issue 3651 relating to this workaround for a Google Maps bug:
        var mapBounds = zoom > 3 ? new google.maps.LatLngBounds(bounds === null || bounds === void 0 ? void 0 : bounds.getSouthWest(), bounds === null || bounds === void 0 ? void 0 : bounds.getNorthEast()) : new google.maps.LatLngBounds(new google.maps.LatLng(85.02070771743472, -178.48388434375), new google.maps.LatLng(-85.08136444384544, 178.00048865625));
        var extendedMapBounds = this.getExtendedBounds(mapBounds);
        var iLast = Math.min(iFirst + this.batchSize, this.markers.length);
        for(var i = iFirst; i < iLast; i++){
            var marker = this.markers[i];
            if (marker && !marker.isAdded && this.isMarkerInBounds(marker, extendedMapBounds) && (!this.ignoreHidden || this.ignoreHidden && marker.getVisible())) {
                this.addToClosestCluster(marker);
            }
        }
        if (iLast < this.markers.length) {
            this.timerRefStatic = window.setTimeout(function() {
                _this.createClusters(iLast);
            }, 0);
        } else {
            this.timerRefStatic = null;
            /**
       * This event is fired when the <code>Clusterer</code> stops
       *  clustering markers.
       * @name Clusterer#clusteringend
       * @param {Clusterer} mc The Clusterer whose markers are being clustered.
       * @event
       */ google.maps.event.trigger(this, 'clusteringend', this);
            for(var _i = 0, _a = this.clusters; _i < _a.length; _i++){
                var cluster = _a[_i];
                cluster.updateIcon();
            }
        }
    };
    Clusterer.prototype.extend = function(obj1, obj2) {
        return (function applyExtend(object) {
            for(var property in object.prototype){
                // eslint-disable-next-line @typescript-eslint/ban-types
                var prop = property;
                // eslint-disable-next-line @typescript-eslint/ban-ts-comment
                // @ts-ignore
                this.prototype[prop] = object.prototype[prop];
            }
            return this;
        }).apply(obj1, [
            obj2
        ]);
    };
    return Clusterer;
}();
function ownKeys$c(e, r) {
    var t = Object.keys(e);
    if (Object.getOwnPropertySymbols) {
        var o = Object.getOwnPropertySymbols(e);
        r && (o = o.filter(function(r) {
            return Object.getOwnPropertyDescriptor(e, r).enumerable;
        })), t.push.apply(t, o);
    }
    return t;
}
function _objectSpread$c(e) {
    for(var r = 1; r < arguments.length; r++){
        var t = null != arguments[r] ? arguments[r] : {};
        r % 2 ? ownKeys$c(Object(t), !0).forEach(function(r) {
            _defineProperty(e, r, t[r]);
        }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys$c(Object(t)).forEach(function(r) {
            Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r));
        });
    }
    return e;
}
var eventMap$e = {
    onClick: 'click',
    onClusteringBegin: 'clusteringbegin',
    onClusteringEnd: 'clusteringend',
    onMouseOut: 'mouseout',
    onMouseOver: 'mouseover'
};
var updaterMap$e = {
    averageCenter: function averageCenter(instance, _averageCenter) {
        instance.setAverageCenter(_averageCenter);
    },
    batchSizeIE: function batchSizeIE(instance, _batchSizeIE) {
        instance.setBatchSizeIE(_batchSizeIE);
    },
    calculator: function calculator(instance, _calculator) {
        instance.setCalculator(_calculator);
    },
    clusterClass: function clusterClass(instance, _clusterClass) {
        instance.setClusterClass(_clusterClass);
    },
    enableRetinaIcons: function enableRetinaIcons(instance, _enableRetinaIcons) {
        instance.setEnableRetinaIcons(_enableRetinaIcons);
    },
    gridSize: function gridSize(instance, _gridSize) {
        instance.setGridSize(_gridSize);
    },
    ignoreHidden: function ignoreHidden(instance, _ignoreHidden) {
        instance.setIgnoreHidden(_ignoreHidden);
    },
    imageExtension: function imageExtension(instance, _imageExtension) {
        instance.setImageExtension(_imageExtension);
    },
    imagePath: function imagePath(instance, _imagePath) {
        instance.setImagePath(_imagePath);
    },
    imageSizes: function imageSizes(instance, _imageSizes) {
        instance.setImageSizes(_imageSizes);
    },
    maxZoom: function maxZoom(instance, _maxZoom) {
        instance.setMaxZoom(_maxZoom);
    },
    minimumClusterSize: function minimumClusterSize(instance, _minimumClusterSize) {
        instance.setMinimumClusterSize(_minimumClusterSize);
    },
    styles: function styles(instance, _styles) {
        instance.setStyles(_styles);
    },
    title: function title(instance, _title) {
        instance.setTitle(_title);
    },
    zoomOnClick: function zoomOnClick(instance, _zoomOnClick) {
        instance.setZoomOnClick(_zoomOnClick);
    }
};
var defaultOptions$4 = {};
function MarkerClustererFunctional(props) {
    var children = props.children, options = props.options, averageCenter = props.averageCenter, batchSizeIE = props.batchSizeIE, calculator = props.calculator, clusterClass = props.clusterClass, enableRetinaIcons = props.enableRetinaIcons, gridSize = props.gridSize, ignoreHidden = props.ignoreHidden, imageExtension = props.imageExtension, imagePath = props.imagePath, imageSizes = props.imageSizes, maxZoom = props.maxZoom, minimumClusterSize = props.minimumClusterSize, styles = props.styles, title = props.title, zoomOnClick = props.zoomOnClick, onClick = props.onClick, onClusteringBegin = props.onClusteringBegin, onClusteringEnd = props.onClusteringEnd, onMouseOver = props.onMouseOver, onMouseOut = props.onMouseOut, onLoad = props.onLoad, onUnmount = props.onUnmount;
    var _useState = (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_sliced_to_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null), 2), instance = _useState[0], setInstance = _useState[1];
    var map = (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useContext"])(MapContext);
    var _useState1 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_sliced_to_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null), 2), clickListener = _useState1[0], setClickListener = _useState1[1];
    var _useState2 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_sliced_to_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null), 2), clusteringBeginListener = _useState2[0], setClusteringBeginListener = _useState2[1];
    var _useState3 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_sliced_to_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null), 2), clusteringEndListener = _useState3[0], setClusteringEndListener = _useState3[1];
    var _useState4 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_sliced_to_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null), 2), mouseoutListener = _useState4[0], setMouseoutListener = _useState4[1];
    var _useState5 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_sliced_to_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null), 2), mouseoverListener = _useState5[0], setMouseoverListener = _useState5[1];
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "MarkerClustererFunctional.useEffect": function() {
            if (instance && onMouseOut) {
                if (mouseoutListener !== null) {
                    google.maps.event.removeListener(mouseoutListener);
                }
                setMouseoutListener(google.maps.event.addListener(instance, eventMap$e.onMouseOut, onMouseOut));
            }
        }
    }["MarkerClustererFunctional.useEffect"], [
        onMouseOut
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "MarkerClustererFunctional.useEffect": function() {
            if (instance && onMouseOver) {
                if (mouseoverListener !== null) {
                    google.maps.event.removeListener(mouseoverListener);
                }
                setMouseoverListener(google.maps.event.addListener(instance, eventMap$e.onMouseOver, onMouseOver));
            }
        }
    }["MarkerClustererFunctional.useEffect"], [
        onMouseOver
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "MarkerClustererFunctional.useEffect": function() {
            if (instance && onClick) {
                if (clickListener !== null) {
                    google.maps.event.removeListener(clickListener);
                }
                setClickListener(google.maps.event.addListener(instance, eventMap$e.onClick, onClick));
            }
        }
    }["MarkerClustererFunctional.useEffect"], [
        onClick
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "MarkerClustererFunctional.useEffect": function() {
            if (instance && onClusteringBegin) {
                if (clusteringBeginListener !== null) {
                    google.maps.event.removeListener(clusteringBeginListener);
                }
                setClusteringBeginListener(google.maps.event.addListener(instance, eventMap$e.onClusteringBegin, onClusteringBegin));
            }
        }
    }["MarkerClustererFunctional.useEffect"], [
        onClusteringBegin
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "MarkerClustererFunctional.useEffect": function() {
            if (instance && onClusteringEnd) {
                if (clusteringEndListener !== null) {
                    google.maps.event.removeListener(clusteringEndListener);
                }
                setClusteringBeginListener(google.maps.event.addListener(instance, eventMap$e.onClusteringEnd, onClusteringEnd));
            }
        }
    }["MarkerClustererFunctional.useEffect"], [
        onClusteringEnd
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "MarkerClustererFunctional.useEffect": function() {
            if (typeof averageCenter !== 'undefined' && instance !== null) {
                updaterMap$e.averageCenter(instance, averageCenter);
            }
        }
    }["MarkerClustererFunctional.useEffect"], [
        instance,
        averageCenter
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "MarkerClustererFunctional.useEffect": function() {
            if (typeof batchSizeIE !== 'undefined' && instance !== null) {
                updaterMap$e.batchSizeIE(instance, batchSizeIE);
            }
        }
    }["MarkerClustererFunctional.useEffect"], [
        instance,
        batchSizeIE
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "MarkerClustererFunctional.useEffect": function() {
            if (typeof calculator !== 'undefined' && instance !== null) {
                updaterMap$e.calculator(instance, calculator);
            }
        }
    }["MarkerClustererFunctional.useEffect"], [
        instance,
        calculator
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "MarkerClustererFunctional.useEffect": function() {
            if (typeof clusterClass !== 'undefined' && instance !== null) {
                updaterMap$e.clusterClass(instance, clusterClass);
            }
        }
    }["MarkerClustererFunctional.useEffect"], [
        instance,
        clusterClass
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "MarkerClustererFunctional.useEffect": function() {
            if (typeof enableRetinaIcons !== 'undefined' && instance !== null) {
                updaterMap$e.enableRetinaIcons(instance, enableRetinaIcons);
            }
        }
    }["MarkerClustererFunctional.useEffect"], [
        instance,
        enableRetinaIcons
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "MarkerClustererFunctional.useEffect": function() {
            if (typeof gridSize !== 'undefined' && instance !== null) {
                updaterMap$e.gridSize(instance, gridSize);
            }
        }
    }["MarkerClustererFunctional.useEffect"], [
        instance,
        gridSize
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "MarkerClustererFunctional.useEffect": function() {
            if (typeof ignoreHidden !== 'undefined' && instance !== null) {
                updaterMap$e.ignoreHidden(instance, ignoreHidden);
            }
        }
    }["MarkerClustererFunctional.useEffect"], [
        instance,
        ignoreHidden
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "MarkerClustererFunctional.useEffect": function() {
            if (typeof imageExtension !== 'undefined' && instance !== null) {
                updaterMap$e.imageExtension(instance, imageExtension);
            }
        }
    }["MarkerClustererFunctional.useEffect"], [
        instance,
        imageExtension
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "MarkerClustererFunctional.useEffect": function() {
            if (typeof imagePath !== 'undefined' && instance !== null) {
                updaterMap$e.imagePath(instance, imagePath);
            }
        }
    }["MarkerClustererFunctional.useEffect"], [
        instance,
        imagePath
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "MarkerClustererFunctional.useEffect": function() {
            if (typeof imageSizes !== 'undefined' && instance !== null) {
                updaterMap$e.imageSizes(instance, imageSizes);
            }
        }
    }["MarkerClustererFunctional.useEffect"], [
        instance,
        imageSizes
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "MarkerClustererFunctional.useEffect": function() {
            if (typeof maxZoom !== 'undefined' && instance !== null) {
                updaterMap$e.maxZoom(instance, maxZoom);
            }
        }
    }["MarkerClustererFunctional.useEffect"], [
        instance,
        maxZoom
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "MarkerClustererFunctional.useEffect": function() {
            if (typeof minimumClusterSize !== 'undefined' && instance !== null) {
                updaterMap$e.minimumClusterSize(instance, minimumClusterSize);
            }
        }
    }["MarkerClustererFunctional.useEffect"], [
        instance,
        minimumClusterSize
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "MarkerClustererFunctional.useEffect": function() {
            if (typeof styles !== 'undefined' && instance !== null) {
                updaterMap$e.styles(instance, styles);
            }
        }
    }["MarkerClustererFunctional.useEffect"], [
        instance,
        styles
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "MarkerClustererFunctional.useEffect": function() {
            if (typeof title !== 'undefined' && instance !== null) {
                updaterMap$e.title(instance, title);
            }
        }
    }["MarkerClustererFunctional.useEffect"], [
        instance,
        title
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "MarkerClustererFunctional.useEffect": function() {
            if (typeof zoomOnClick !== 'undefined' && instance !== null) {
                updaterMap$e.zoomOnClick(instance, zoomOnClick);
            }
        }
    }["MarkerClustererFunctional.useEffect"], [
        instance,
        zoomOnClick
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "MarkerClustererFunctional.useEffect": function() {
            if (!map) return;
            var clustererOptions = _objectSpread$c({}, options || defaultOptions$4);
            var clusterer = new Clusterer(map, [], clustererOptions);
            if (averageCenter) {
                updaterMap$e.averageCenter(clusterer, averageCenter);
            }
            if (batchSizeIE) {
                updaterMap$e.batchSizeIE(clusterer, batchSizeIE);
            }
            if (calculator) {
                updaterMap$e.calculator(clusterer, calculator);
            }
            if (clusterClass) {
                updaterMap$e.clusterClass(clusterer, clusterClass);
            }
            if (enableRetinaIcons) {
                updaterMap$e.enableRetinaIcons(clusterer, enableRetinaIcons);
            }
            if (gridSize) {
                updaterMap$e.gridSize(clusterer, gridSize);
            }
            if (ignoreHidden) {
                updaterMap$e.ignoreHidden(clusterer, ignoreHidden);
            }
            if (imageExtension) {
                updaterMap$e.imageExtension(clusterer, imageExtension);
            }
            if (imagePath) {
                updaterMap$e.imagePath(clusterer, imagePath);
            }
            if (imageSizes) {
                updaterMap$e.imageSizes(clusterer, imageSizes);
            }
            if (maxZoom) {
                updaterMap$e.maxZoom(clusterer, maxZoom);
            }
            if (minimumClusterSize) {
                updaterMap$e.minimumClusterSize(clusterer, minimumClusterSize);
            }
            if (styles) {
                updaterMap$e.styles(clusterer, styles);
            }
            if (title) {
                updaterMap$e.title(clusterer, title);
            }
            if (zoomOnClick) {
                updaterMap$e.zoomOnClick(clusterer, zoomOnClick);
            }
            if (onMouseOut) {
                setMouseoutListener(google.maps.event.addListener(clusterer, eventMap$e.onMouseOut, onMouseOut));
            }
            if (onMouseOver) {
                setMouseoverListener(google.maps.event.addListener(clusterer, eventMap$e.onMouseOver, onMouseOver));
            }
            if (onClick) {
                setClickListener(google.maps.event.addListener(clusterer, eventMap$e.onClick, onClick));
            }
            if (onClusteringBegin) {
                setClusteringBeginListener(google.maps.event.addListener(clusterer, eventMap$e.onClusteringBegin, onClusteringBegin));
            }
            if (onClusteringEnd) {
                setClusteringEndListener(google.maps.event.addListener(clusterer, eventMap$e.onClusteringEnd, onClusteringEnd));
            }
            setInstance(clusterer);
            if (onLoad) {
                onLoad(clusterer);
            }
            return ({
                "MarkerClustererFunctional.useEffect": function() {
                    if (mouseoutListener !== null) {
                        google.maps.event.removeListener(mouseoutListener);
                    }
                    if (mouseoverListener !== null) {
                        google.maps.event.removeListener(mouseoverListener);
                    }
                    if (clickListener !== null) {
                        google.maps.event.removeListener(clickListener);
                    }
                    if (clusteringBeginListener !== null) {
                        google.maps.event.removeListener(clusteringBeginListener);
                    }
                    if (clusteringEndListener !== null) {
                        google.maps.event.removeListener(clusteringEndListener);
                    }
                    if (onUnmount) {
                        onUnmount(clusterer);
                    }
                }
            })["MarkerClustererFunctional.useEffect"];
        }
    }["MarkerClustererFunctional.useEffect"], []);
    return instance !== null ? children(instance) || null : null;
}
var MarkerClustererF = (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["memo"])(MarkerClustererFunctional);
var ClustererComponent = /*#__PURE__*/ function(PureComponent) {
    "use strict";
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_inherits$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(ClustererComponent, PureComponent);
    function ClustererComponent() {
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_class_call_check$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(this, ClustererComponent);
        var _this;
        _this = (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_call_super$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(this, ClustererComponent, arguments);
        _defineProperty(_this, "registeredEvents", []);
        _defineProperty(_this, "state", {
            markerClusterer: null
        });
        _defineProperty(_this, "setClustererCallback", function() {
            if (_this.state.markerClusterer !== null && _this.props.onLoad) {
                _this.props.onLoad(_this.state.markerClusterer);
            }
        });
        return _this;
    }
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_create_class$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(ClustererComponent, [
        {
            key: "componentDidMount",
            value: function componentDidMount() {
                if (this.context) {
                    var markerClusterer = new Clusterer(this.context, [], this.props.options);
                    this.registeredEvents = applyUpdatersToPropsAndRegisterEvents({
                        updaterMap: updaterMap$e,
                        eventMap: eventMap$e,
                        prevProps: {},
                        nextProps: this.props,
                        instance: markerClusterer
                    });
                    this.setState(function() {
                        return {
                            markerClusterer: markerClusterer
                        };
                    }, this.setClustererCallback);
                }
            }
        },
        {
            key: "componentDidUpdate",
            value: function componentDidUpdate(prevProps) {
                if (this.state.markerClusterer) {
                    unregisterEvents(this.registeredEvents);
                    this.registeredEvents = applyUpdatersToPropsAndRegisterEvents({
                        updaterMap: updaterMap$e,
                        eventMap: eventMap$e,
                        prevProps: prevProps,
                        nextProps: this.props,
                        instance: this.state.markerClusterer
                    });
                }
            }
        },
        {
            key: "componentWillUnmount",
            value: function componentWillUnmount() {
                if (this.state.markerClusterer !== null) {
                    if (this.props.onUnmount) {
                        this.props.onUnmount(this.state.markerClusterer);
                    }
                    unregisterEvents(this.registeredEvents);
                    // eslint-disable-next-line @typescript-eslint/ban-ts-comment
                    // @ts-ignore
                    this.state.markerClusterer.setMap(null);
                }
            }
        },
        {
            key: "render",
            value: function render() {
                return this.state.markerClusterer !== null ? this.props.children(this.state.markerClusterer) : null;
            }
        }
    ]);
    return ClustererComponent;
}(__TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["PureComponent"]);
_defineProperty(ClustererComponent, "contextType", MapContext);
// This handler prevents an event in the InfoBox from being passed on to the map.
function cancelHandler(event) {
    event.cancelBubble = true;
    if (event.stopPropagation) {
        event.stopPropagation();
    }
}
var InfoBox = /** @class */ function() {
    function InfoBox(options) {
        if (options === void 0) {
            options = {};
        }
        this.getCloseClickHandler = this.getCloseClickHandler.bind(this);
        this.closeClickHandler = this.closeClickHandler.bind(this);
        this.createInfoBoxDiv = this.createInfoBoxDiv.bind(this);
        this.addClickHandler = this.addClickHandler.bind(this);
        this.getCloseBoxImg = this.getCloseBoxImg.bind(this);
        this.getBoxWidths = this.getBoxWidths.bind(this);
        this.setBoxStyle = this.setBoxStyle.bind(this);
        this.setPosition = this.setPosition.bind(this);
        this.getPosition = this.getPosition.bind(this);
        this.setOptions = this.setOptions.bind(this);
        this.setContent = this.setContent.bind(this);
        this.setVisible = this.setVisible.bind(this);
        this.getContent = this.getContent.bind(this);
        this.getVisible = this.getVisible.bind(this);
        this.setZIndex = this.setZIndex.bind(this);
        this.getZIndex = this.getZIndex.bind(this);
        this.onRemove = this.onRemove.bind(this);
        this.panBox = this.panBox.bind(this);
        this.extend = this.extend.bind(this);
        this.close = this.close.bind(this);
        this.draw = this.draw.bind(this);
        this.show = this.show.bind(this);
        this.hide = this.hide.bind(this);
        this.open = this.open.bind(this);
        this.extend(InfoBox, google.maps.OverlayView);
        // Standard options (in common with google.maps.InfoWindow):
        this.content = options.content || '';
        this.disableAutoPan = options.disableAutoPan || false;
        this.maxWidth = options.maxWidth || 0;
        this.pixelOffset = options.pixelOffset || new google.maps.Size(0, 0);
        this.position = options.position || new google.maps.LatLng(0, 0);
        this.zIndex = options.zIndex || null;
        // Additional options (unique to InfoBox):
        this.boxClass = options.boxClass || 'infoBox';
        this.boxStyle = options.boxStyle || {};
        this.closeBoxMargin = options.closeBoxMargin || '2px';
        this.closeBoxURL = options.closeBoxURL || 'http://www.google.com/intl/en_us/mapfiles/close.gif';
        if (options.closeBoxURL === '') {
            this.closeBoxURL = '';
        }
        this.infoBoxClearance = options.infoBoxClearance || new google.maps.Size(1, 1);
        if (typeof options.visible === 'undefined') {
            if (typeof options.isHidden === 'undefined') {
                options.visible = true;
            } else {
                options.visible = !options.isHidden;
            }
        }
        this.isHidden = !options.visible;
        this.alignBottom = options.alignBottom || false;
        this.pane = options.pane || 'floatPane';
        this.enableEventPropagation = options.enableEventPropagation || false;
        this.div = null;
        this.closeListener = null;
        this.moveListener = null;
        this.mapListener = null;
        this.contextListener = null;
        this.eventListeners = null;
        this.fixedWidthSet = null;
    }
    InfoBox.prototype.createInfoBoxDiv = function() {
        var _this = this;
        // This handler ignores the current event in the InfoBox and conditionally prevents
        // the event from being passed on to the map. It is used for the contextmenu event.
        var ignoreHandler = function ignoreHandler(event) {
            event.returnValue = false;
            if (event.preventDefault) {
                event.preventDefault();
            }
            if (!_this.enableEventPropagation) {
                cancelHandler(event);
            }
        };
        if (!this.div) {
            this.div = document.createElement('div');
            this.setBoxStyle();
            if (typeof this.content === 'string') {
                this.div.innerHTML = this.getCloseBoxImg() + this.content;
            } else {
                this.div.innerHTML = this.getCloseBoxImg();
                this.div.appendChild(this.content);
            }
            var panes = this.getPanes();
            if (panes !== null) {
                panes[this.pane].appendChild(this.div); // Add the InfoBox div to the DOM
            }
            this.addClickHandler();
            if (this.div.style.width) {
                this.fixedWidthSet = true;
            } else {
                if (this.maxWidth !== 0 && this.div.offsetWidth > this.maxWidth) {
                    this.div.style.width = this.maxWidth + 'px';
                    this.fixedWidthSet = true;
                } else {
                    // The following code is needed to overcome problems with MSIE
                    var bw = this.getBoxWidths();
                    this.div.style.width = this.div.offsetWidth - bw.left - bw.right + 'px';
                    this.fixedWidthSet = false;
                }
            }
            this.panBox(this.disableAutoPan);
            if (!this.enableEventPropagation) {
                this.eventListeners = [];
                // Cancel event propagation.
                // Note: mousemove not included (to resolve Issue 152)
                var events = [
                    'mousedown',
                    'mouseover',
                    'mouseout',
                    'mouseup',
                    'click',
                    'dblclick',
                    'touchstart',
                    'touchend',
                    'touchmove'
                ];
                for(var _i = 0, events_1 = events; _i < events_1.length; _i++){
                    var event_1 = events_1[_i];
                    this.eventListeners.push(google.maps.event.addListener(this.div, event_1, cancelHandler));
                }
                // Workaround for Google bug that causes the cursor to change to a pointer
                // when the mouse moves over a marker underneath InfoBox.
                this.eventListeners.push(google.maps.event.addListener(this.div, 'mouseover', function() {
                    if (_this.div) {
                        _this.div.style.cursor = 'default';
                    }
                }));
            }
            this.contextListener = google.maps.event.addListener(this.div, 'contextmenu', ignoreHandler);
            /**
       * This event is fired when the DIV containing the InfoBox's content is attached to the DOM.
       * @name InfoBox#domready
       * @event
       */ google.maps.event.trigger(this, 'domready');
        }
    };
    InfoBox.prototype.getCloseBoxImg = function() {
        var img = '';
        if (this.closeBoxURL !== '') {
            img = '<img alt=""';
            img += ' aria-hidden="true"';
            img += " src='" + this.closeBoxURL + "'";
            img += ' align=right'; // Do this because Opera chokes on style='float: right;'
            img += " style='";
            img += ' position: relative;'; // Required by MSIE
            img += ' cursor: pointer;';
            img += ' margin: ' + this.closeBoxMargin + ';';
            img += "'>";
        }
        return img;
    };
    InfoBox.prototype.addClickHandler = function() {
        this.closeListener = this.div && this.div.firstChild && this.closeBoxURL !== '' ? google.maps.event.addListener(this.div.firstChild, 'click', this.getCloseClickHandler()) : null;
    };
    InfoBox.prototype.closeClickHandler = function(event) {
        // 1.0.3 fix: Always prevent propagation of a close box click to the map:
        event.cancelBubble = true;
        if (event.stopPropagation) {
            event.stopPropagation();
        }
        /**
     * This event is fired when the InfoBox's close box is clicked.
     * @name InfoBox#closeclick
     * @event
     */ google.maps.event.trigger(this, 'closeclick');
        this.close();
    };
    InfoBox.prototype.getCloseClickHandler = function() {
        return this.closeClickHandler;
    };
    InfoBox.prototype.panBox = function(disablePan) {
        if (this.div && !disablePan) {
            // eslint-disable-next-line @typescript-eslint/ban-ts-comment
            // @ts-ignore
            var map = this.getMap();
            // Only pan if attached to map, not panorama
            if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_instanceof$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(map, google.maps.Map)) {
                var xOffset = 0;
                var yOffset = 0;
                var bounds = map.getBounds();
                if (bounds && !bounds.contains(this.position)) {
                    // Marker not in visible area of map, so set center
                    // of map to the marker position first.
                    map.setCenter(this.position);
                }
                var mapDiv = map.getDiv();
                // eslint-disable-next-line @typescript-eslint/ban-ts-comment
                // @ts-ignore
                var mapWidth = mapDiv.offsetWidth;
                // eslint-disable-next-line @typescript-eslint/ban-ts-comment
                // @ts-ignore
                var mapHeight = mapDiv.offsetHeight;
                var iwOffsetX = this.pixelOffset.width;
                var iwOffsetY = this.pixelOffset.height;
                var iwWidth = this.div.offsetWidth;
                var iwHeight = this.div.offsetHeight;
                var padX = this.infoBoxClearance.width;
                var padY = this.infoBoxClearance.height;
                // eslint-disable-next-line @typescript-eslint/ban-ts-comment
                // @ts-ignore
                var projection = this.getProjection();
                var pixPosition = projection.fromLatLngToContainerPixel(this.position);
                if (pixPosition !== null) {
                    if (pixPosition.x < -iwOffsetX + padX) {
                        xOffset = pixPosition.x + iwOffsetX - padX;
                    } else if (pixPosition.x + iwWidth + iwOffsetX + padX > mapWidth) {
                        xOffset = pixPosition.x + iwWidth + iwOffsetX + padX - mapWidth;
                    }
                    if (this.alignBottom) {
                        if (pixPosition.y < -iwOffsetY + padY + iwHeight) {
                            yOffset = pixPosition.y + iwOffsetY - padY - iwHeight;
                        } else if (pixPosition.y + iwOffsetY + padY > mapHeight) {
                            yOffset = pixPosition.y + iwOffsetY + padY - mapHeight;
                        }
                    } else {
                        if (pixPosition.y < -iwOffsetY + padY) {
                            yOffset = pixPosition.y + iwOffsetY - padY;
                        } else if (pixPosition.y + iwHeight + iwOffsetY + padY > mapHeight) {
                            yOffset = pixPosition.y + iwHeight + iwOffsetY + padY - mapHeight;
                        }
                    }
                }
                if (!(xOffset === 0 && yOffset === 0)) {
                    // Move the map to the shifted center.
                    map.panBy(xOffset, yOffset);
                }
            }
        }
    };
    InfoBox.prototype.setBoxStyle = function() {
        if (this.div) {
            // Apply style values from the style sheet defined in the boxClass parameter:
            this.div.className = this.boxClass;
            // Clear existing inline style values:
            this.div.style.cssText = '';
            // Apply style values defined in the boxStyle parameter:
            var boxStyle = this.boxStyle;
            for(var i in boxStyle){
                if (Object.prototype.hasOwnProperty.call(boxStyle, i)) {
                    // eslint-disable-next-line @typescript-eslint/ban-ts-comment
                    // @ts-ignore
                    this.div.style[i] = boxStyle[i];
                }
            }
            // Fix for iOS disappearing InfoBox problem
            // See http://stackoverflow.com/questions/9229535/google-maps-markers-disappear-at-certain-zoom-level-only-on-iphone-ipad
            this.div.style.webkitTransform = 'translateZ(0)';
            // Fix up opacity style for benefit of MSIE
            if (typeof this.div.style.opacity !== 'undefined' && this.div.style.opacity !== '') {
                // See http://www.quirksmode.org/css/opacity.html
                var opacity = parseFloat(this.div.style.opacity || '');
                // eslint-disable-next-line @typescript-eslint/ban-ts-comment
                // @ts-ignore
                this.div.style.msFilter = '"progid:DXImageTransform.Microsoft.Alpha(Opacity=' + opacity * 100 + ')"';
                this.div.style.filter = 'alpha(opacity=' + opacity * 100 + ')';
            }
            // Apply required styles
            this.div.style.position = 'absolute';
            this.div.style.visibility = 'hidden';
            if (this.zIndex !== null) {
                this.div.style.zIndex = this.zIndex + '';
            }
            if (!this.div.style.overflow) {
                this.div.style.overflow = 'auto';
            }
        }
    };
    InfoBox.prototype.getBoxWidths = function() {
        var bw = {
            top: 0,
            bottom: 0,
            left: 0,
            right: 0
        };
        if (!this.div) {
            return bw;
        }
        if (document.defaultView) {
            var ownerDocument = this.div.ownerDocument;
            var computedStyle = ownerDocument && ownerDocument.defaultView ? ownerDocument.defaultView.getComputedStyle(this.div, '') : null;
            if (computedStyle) {
                // The computed styles are always in pixel units (good!)
                bw.top = parseInt(computedStyle.borderTopWidth || '', 10) || 0;
                bw.bottom = parseInt(computedStyle.borderBottomWidth || '', 10) || 0;
                bw.left = parseInt(computedStyle.borderLeftWidth || '', 10) || 0;
                bw.right = parseInt(computedStyle.borderRightWidth || '', 10) || 0;
            }
        } else if (// eslint-disable-next-line @typescript-eslint/ban-ts-comment
        // @ts-ignore
        document.documentElement.currentStyle // MSIE
        ) {
            // eslint-disable-next-line @typescript-eslint/ban-ts-comment
            // @ts-ignore
            var currentStyle = this.div.currentStyle;
            if (currentStyle) {
                // The current styles may not be in pixel units, but assume they are (bad!)
                bw.top = parseInt(currentStyle.borderTopWidth || '', 10) || 0;
                bw.bottom = parseInt(currentStyle.borderBottomWidth || '', 10) || 0;
                bw.left = parseInt(currentStyle.borderLeftWidth || '', 10) || 0;
                bw.right = parseInt(currentStyle.borderRightWidth || '', 10) || 0;
            }
        }
        return bw;
    };
    InfoBox.prototype.onRemove = function() {
        if (this.div && this.div.parentNode) {
            this.div.parentNode.removeChild(this.div);
            this.div = null;
        }
    };
    InfoBox.prototype.draw = function() {
        this.createInfoBoxDiv();
        if (this.div) {
            // eslint-disable-next-line @typescript-eslint/ban-ts-comment
            // @ts-ignore
            var projection = this.getProjection();
            var pixPosition = projection.fromLatLngToDivPixel(this.position);
            if (pixPosition !== null) {
                this.div.style.left = pixPosition.x + this.pixelOffset.width + 'px';
                if (this.alignBottom) {
                    this.div.style.bottom = -(pixPosition.y + this.pixelOffset.height) + 'px';
                } else {
                    this.div.style.top = pixPosition.y + this.pixelOffset.height + 'px';
                }
            }
            if (this.isHidden) {
                this.div.style.visibility = 'hidden';
            } else {
                this.div.style.visibility = 'visible';
            }
        }
    };
    InfoBox.prototype.setOptions = function(options) {
        if (options === void 0) {
            options = {};
        }
        if (typeof options.boxClass !== 'undefined') {
            // Must be first
            this.boxClass = options.boxClass;
            this.setBoxStyle();
        }
        if (typeof options.boxStyle !== 'undefined') {
            // Must be second
            this.boxStyle = options.boxStyle;
            this.setBoxStyle();
        }
        if (typeof options.content !== 'undefined') {
            this.setContent(options.content);
        }
        if (typeof options.disableAutoPan !== 'undefined') {
            this.disableAutoPan = options.disableAutoPan;
        }
        if (typeof options.maxWidth !== 'undefined') {
            this.maxWidth = options.maxWidth;
        }
        if (typeof options.pixelOffset !== 'undefined') {
            this.pixelOffset = options.pixelOffset;
        }
        if (typeof options.alignBottom !== 'undefined') {
            this.alignBottom = options.alignBottom;
        }
        if (typeof options.position !== 'undefined') {
            this.setPosition(options.position);
        }
        if (typeof options.zIndex !== 'undefined') {
            this.setZIndex(options.zIndex);
        }
        if (typeof options.closeBoxMargin !== 'undefined') {
            this.closeBoxMargin = options.closeBoxMargin;
        }
        if (typeof options.closeBoxURL !== 'undefined') {
            this.closeBoxURL = options.closeBoxURL;
        }
        if (typeof options.infoBoxClearance !== 'undefined') {
            this.infoBoxClearance = options.infoBoxClearance;
        }
        if (typeof options.isHidden !== 'undefined') {
            this.isHidden = options.isHidden;
        }
        if (typeof options.visible !== 'undefined') {
            this.isHidden = !options.visible;
        }
        if (typeof options.enableEventPropagation !== 'undefined') {
            this.enableEventPropagation = options.enableEventPropagation;
        }
        if (this.div) {
            this.draw();
        }
    };
    InfoBox.prototype.setContent = function(content) {
        this.content = content;
        if (this.div) {
            if (this.closeListener) {
                google.maps.event.removeListener(this.closeListener);
                this.closeListener = null;
            }
            // Odd code required to make things work with MSIE.
            if (!this.fixedWidthSet) {
                this.div.style.width = '';
            }
            if (typeof content === 'string') {
                this.div.innerHTML = this.getCloseBoxImg() + content;
            } else {
                this.div.innerHTML = this.getCloseBoxImg();
                this.div.appendChild(content);
            }
            // Perverse code required to make things work with MSIE.
            // (Ensures the close box does, in fact, float to the right.)
            if (!this.fixedWidthSet) {
                this.div.style.width = this.div.offsetWidth + 'px';
                if (typeof content === 'string') {
                    this.div.innerHTML = this.getCloseBoxImg() + content;
                } else {
                    this.div.innerHTML = this.getCloseBoxImg();
                    this.div.appendChild(content);
                }
            }
            this.addClickHandler();
        }
        /**
     * This event is fired when the content of the InfoBox changes.
     * @name InfoBox#content_changed
     * @event
     */ google.maps.event.trigger(this, 'content_changed');
    };
    InfoBox.prototype.setPosition = function(latLng) {
        this.position = latLng;
        if (this.div) {
            this.draw();
        }
        /**
     * This event is fired when the position of the InfoBox changes.
     * @name InfoBox#position_changed
     * @event
     */ google.maps.event.trigger(this, 'position_changed');
    };
    InfoBox.prototype.setVisible = function(isVisible) {
        this.isHidden = !isVisible;
        if (this.div) {
            this.div.style.visibility = this.isHidden ? 'hidden' : 'visible';
        }
    };
    InfoBox.prototype.setZIndex = function(index) {
        this.zIndex = index;
        if (this.div) {
            this.div.style.zIndex = index + '';
        }
        /**
     * This event is fired when the zIndex of the InfoBox changes.
     * @name InfoBox#zindex_changed
     * @event
     */ google.maps.event.trigger(this, 'zindex_changed');
    };
    InfoBox.prototype.getContent = function() {
        return this.content;
    };
    InfoBox.prototype.getPosition = function() {
        return this.position;
    };
    InfoBox.prototype.getZIndex = function() {
        return this.zIndex;
    };
    InfoBox.prototype.getVisible = function() {
        var map = this.getMap();
        return typeof map === 'undefined' || map === null ? false : !this.isHidden;
    };
    InfoBox.prototype.show = function() {
        this.isHidden = false;
        if (this.div) {
            this.div.style.visibility = 'visible';
        }
    };
    InfoBox.prototype.hide = function() {
        this.isHidden = true;
        if (this.div) {
            this.div.style.visibility = 'hidden';
        }
    };
    InfoBox.prototype.open = function(map, anchor) {
        var _this = this;
        if (anchor) {
            // eslint-disable-next-line @typescript-eslint/ban-ts-comment
            // @ts-ignore
            this.position = anchor.getPosition();
            this.moveListener = google.maps.event.addListener(anchor, 'position_changed', function() {
                // eslint-disable-next-line @typescript-eslint/ban-ts-comment
                // @ts-ignore
                var position = anchor.getPosition();
                _this.setPosition(position);
            });
            this.mapListener = google.maps.event.addListener(anchor, 'map_changed', function() {
                // eslint-disable-next-line @typescript-eslint/ban-ts-comment
                // @ts-ignore
                _this.setMap(anchor.map);
            });
        }
        this.setMap(map);
        if (this.div) {
            this.panBox();
        }
    };
    InfoBox.prototype.close = function() {
        if (this.closeListener) {
            google.maps.event.removeListener(this.closeListener);
            this.closeListener = null;
        }
        if (this.eventListeners) {
            for(var _i = 0, _a = this.eventListeners; _i < _a.length; _i++){
                var eventListener = _a[_i];
                google.maps.event.removeListener(eventListener);
            }
            this.eventListeners = null;
        }
        if (this.moveListener) {
            google.maps.event.removeListener(this.moveListener);
            this.moveListener = null;
        }
        if (this.mapListener) {
            google.maps.event.removeListener(this.mapListener);
            this.mapListener = null;
        }
        if (this.contextListener) {
            google.maps.event.removeListener(this.contextListener);
            this.contextListener = null;
        }
        // eslint-disable-next-line @typescript-eslint/ban-ts-comment
        // @ts-ignore
        this.setMap(null);
    };
    InfoBox.prototype.extend = function(obj1, obj2) {
        return (function applyExtend(object) {
            for(var property in object.prototype){
                if (!Object.prototype.hasOwnProperty.call(this, property)) {
                    // eslint-disable-next-line @typescript-eslint/ban-ts-comment
                    // @ts-ignore
                    this.prototype[property] = object.prototype[property];
                }
            }
            return this;
        }).apply(obj1, [
            obj2
        ]);
    };
    return InfoBox;
}();
var _excluded = [
    "position"
], _excluded2 = [
    "position"
];
function ownKeys$b(e, r) {
    var t = Object.keys(e);
    if (Object.getOwnPropertySymbols) {
        var o = Object.getOwnPropertySymbols(e);
        r && (o = o.filter(function(r) {
            return Object.getOwnPropertyDescriptor(e, r).enumerable;
        })), t.push.apply(t, o);
    }
    return t;
}
function _objectSpread$b(e) {
    for(var r = 1; r < arguments.length; r++){
        var t = null != arguments[r] ? arguments[r] : {};
        r % 2 ? ownKeys$b(Object(t), !0).forEach(function(r) {
            _defineProperty(e, r, t[r]);
        }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys$b(Object(t)).forEach(function(r) {
            Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r));
        });
    }
    return e;
}
var eventMap$d = {
    onCloseClick: 'closeclick',
    onContentChanged: 'content_changed',
    onDomReady: 'domready',
    onPositionChanged: 'position_changed',
    onZindexChanged: 'zindex_changed'
};
var updaterMap$d = {
    options: function options(instance, _options) {
        instance.setOptions(_options);
    },
    position: function position(instance, _position) {
        if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_instanceof$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(_position, google.maps.LatLng)) {
            instance.setPosition(_position);
        } else {
            instance.setPosition(new google.maps.LatLng(_position.lat, _position.lng));
        }
    },
    visible: function visible(instance, _visible) {
        instance.setVisible(_visible);
    },
    zIndex: function zIndex(instance, _zIndex) {
        instance.setZIndex(_zIndex);
    }
};
var defaultOptions$3 = {};
function InfoBoxFunctional(_ref) {
    var children = _ref.children, anchor = _ref.anchor, options = _ref.options, position = _ref.position, zIndex = _ref.zIndex, onCloseClick = _ref.onCloseClick, onDomReady = _ref.onDomReady, onContentChanged = _ref.onContentChanged, onPositionChanged = _ref.onPositionChanged, onZindexChanged = _ref.onZindexChanged, onLoad = _ref.onLoad, onUnmount = _ref.onUnmount;
    var map = (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useContext"])(MapContext);
    var _useState = (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_sliced_to_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null), 2), instance = _useState[0], setInstance = _useState[1];
    var _useState1 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_sliced_to_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null), 2), closeClickListener = _useState1[0], setCloseClickListener = _useState1[1];
    var _useState2 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_sliced_to_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null), 2), domReadyClickListener = _useState2[0], setDomReadyClickListener = _useState2[1];
    var _useState3 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_sliced_to_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null), 2), contentChangedClickListener = _useState3[0], setContentChangedClickListener = _useState3[1];
    var _useState4 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_sliced_to_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null), 2), positionChangedClickListener = _useState4[0], setPositionChangedClickListener = _useState4[1];
    var _useState5 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_sliced_to_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null), 2), zIndexChangedClickListener = _useState5[0], setZindexChangedClickListener = _useState5[1];
    var containerElementRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    // Order does matter
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "InfoBoxFunctional.useEffect": function() {
            if (map && instance !== null) {
                instance.close();
                if (anchor) {
                    instance.open(map, anchor);
                } else if (instance.getPosition()) {
                    instance.open(map);
                }
            }
        }
    }["InfoBoxFunctional.useEffect"], [
        map,
        instance,
        anchor
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "InfoBoxFunctional.useEffect": function() {
            if (options && instance !== null) {
                instance.setOptions(options);
            }
        }
    }["InfoBoxFunctional.useEffect"], [
        instance,
        options
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "InfoBoxFunctional.useEffect": function() {
            if (position && instance !== null) {
                var positionLatLng = (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_instanceof$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(position, google.maps.LatLng) ? position : // eslint-disable-next-line @typescript-eslint/ban-ts-comment
                // @ts-ignore
                new google.maps.LatLng(position.lat, position.lng);
                instance.setPosition(positionLatLng);
            }
        }
    }["InfoBoxFunctional.useEffect"], [
        position
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "InfoBoxFunctional.useEffect": function() {
            if (typeof zIndex === 'number' && instance !== null) {
                instance.setZIndex(zIndex);
            }
        }
    }["InfoBoxFunctional.useEffect"], [
        zIndex
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "InfoBoxFunctional.useEffect": function() {
            if (instance && onCloseClick) {
                if (closeClickListener !== null) {
                    google.maps.event.removeListener(closeClickListener);
                }
                setCloseClickListener(google.maps.event.addListener(instance, 'closeclick', onCloseClick));
            }
        }
    }["InfoBoxFunctional.useEffect"], [
        onCloseClick
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "InfoBoxFunctional.useEffect": function() {
            if (instance && onDomReady) {
                if (domReadyClickListener !== null) {
                    google.maps.event.removeListener(domReadyClickListener);
                }
                setDomReadyClickListener(google.maps.event.addListener(instance, 'domready', onDomReady));
            }
        }
    }["InfoBoxFunctional.useEffect"], [
        onDomReady
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "InfoBoxFunctional.useEffect": function() {
            if (instance && onContentChanged) {
                if (contentChangedClickListener !== null) {
                    google.maps.event.removeListener(contentChangedClickListener);
                }
                setContentChangedClickListener(google.maps.event.addListener(instance, 'content_changed', onContentChanged));
            }
        }
    }["InfoBoxFunctional.useEffect"], [
        onContentChanged
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "InfoBoxFunctional.useEffect": function() {
            if (instance && onPositionChanged) {
                if (positionChangedClickListener !== null) {
                    google.maps.event.removeListener(positionChangedClickListener);
                }
                setPositionChangedClickListener(google.maps.event.addListener(instance, 'position_changed', onPositionChanged));
            }
        }
    }["InfoBoxFunctional.useEffect"], [
        onPositionChanged
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "InfoBoxFunctional.useEffect": function() {
            if (instance && onZindexChanged) {
                if (zIndexChangedClickListener !== null) {
                    google.maps.event.removeListener(zIndexChangedClickListener);
                }
                setZindexChangedClickListener(google.maps.event.addListener(instance, 'zindex_changed', onZindexChanged));
            }
        }
    }["InfoBoxFunctional.useEffect"], [
        onZindexChanged
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "InfoBoxFunctional.useEffect": function() {
            if (map) {
                var _ref2 = options || defaultOptions$3, _position = _ref2.position, infoBoxOptions = _objectWithoutProperties(_ref2, _excluded);
                var positionLatLng;
                if (_position && !(0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_instanceof$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(_position, google.maps.LatLng)) {
                    // eslint-disable-next-line @typescript-eslint/ban-ts-comment
                    // @ts-ignore
                    positionLatLng = new google.maps.LatLng(_position.lat, _position.lng);
                }
                var infoBox = new InfoBox(_objectSpread$b(_objectSpread$b({}, infoBoxOptions), positionLatLng ? {
                    position: positionLatLng
                } : {}));
                containerElementRef.current = document.createElement('div');
                setInstance(infoBox);
                if (onCloseClick) {
                    setCloseClickListener(google.maps.event.addListener(infoBox, 'closeclick', onCloseClick));
                }
                if (onDomReady) {
                    setDomReadyClickListener(google.maps.event.addListener(infoBox, 'domready', onDomReady));
                }
                if (onContentChanged) {
                    setContentChangedClickListener(google.maps.event.addListener(infoBox, 'content_changed', onContentChanged));
                }
                if (onPositionChanged) {
                    setPositionChangedClickListener(google.maps.event.addListener(infoBox, 'position_changed', onPositionChanged));
                }
                if (onZindexChanged) {
                    setZindexChangedClickListener(google.maps.event.addListener(infoBox, 'zindex_changed', onZindexChanged));
                }
                infoBox.setContent(containerElementRef.current);
                if (anchor) {
                    infoBox.open(map, anchor);
                } else if (infoBox.getPosition()) {
                    infoBox.open(map);
                } else {
                    invariant(false, 'You must provide either an anchor or a position prop for <InfoBox>.');
                }
                if (onLoad) {
                    onLoad(infoBox);
                }
            }
            return ({
                "InfoBoxFunctional.useEffect": function() {
                    if (instance !== null) {
                        if (closeClickListener) {
                            google.maps.event.removeListener(closeClickListener);
                        }
                        if (contentChangedClickListener) {
                            google.maps.event.removeListener(contentChangedClickListener);
                        }
                        if (domReadyClickListener) {
                            google.maps.event.removeListener(domReadyClickListener);
                        }
                        if (positionChangedClickListener) {
                            google.maps.event.removeListener(positionChangedClickListener);
                        }
                        if (zIndexChangedClickListener) {
                            google.maps.event.removeListener(zIndexChangedClickListener);
                        }
                        if (onUnmount) {
                            onUnmount(instance);
                        }
                        instance.close();
                    }
                }
            })["InfoBoxFunctional.useEffect"];
        }
    }["InfoBoxFunctional.useEffect"], []);
    return containerElementRef.current ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2d$dom$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createPortal"])(__TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Children"].only(children), containerElementRef.current) : null;
}
var InfoBoxF = (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["memo"])(InfoBoxFunctional);
var InfoBoxComponent = /*#__PURE__*/ function(PureComponent) {
    "use strict";
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_inherits$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(InfoBoxComponent, PureComponent);
    function InfoBoxComponent() {
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_class_call_check$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(this, InfoBoxComponent);
        var _this;
        _this = (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_call_super$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(this, InfoBoxComponent, arguments);
        _defineProperty(_this, "registeredEvents", []);
        _defineProperty(_this, "containerElement", null);
        _defineProperty(_this, "state", {
            infoBox: null
        });
        _defineProperty(_this, "open", function(infoBox, anchor) {
            if (anchor) {
                if (_this.context !== null) {
                    infoBox.open(_this.context, anchor);
                }
            } else if (infoBox.getPosition()) {
                if (_this.context !== null) {
                    infoBox.open(_this.context);
                }
            } else {
                invariant(false, 'You must provide either an anchor or a position prop for <InfoBox>.');
            }
        });
        _defineProperty(_this, "setInfoBoxCallback", function() {
            if (_this.state.infoBox !== null && _this.containerElement !== null) {
                _this.state.infoBox.setContent(_this.containerElement);
                _this.open(_this.state.infoBox, _this.props.anchor);
                if (_this.props.onLoad) {
                    _this.props.onLoad(_this.state.infoBox);
                }
            }
        });
        return _this;
    }
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_create_class$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(InfoBoxComponent, [
        {
            key: "componentDidMount",
            value: function componentDidMount() {
                var _ref3 = this.props.options || {}, position = _ref3.position, infoBoxOptions = _objectWithoutProperties(_ref3, _excluded2);
                var positionLatLng;
                if (position && !(0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_instanceof$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(position, google.maps.LatLng)) {
                    // eslint-disable-next-line @typescript-eslint/ban-ts-comment
                    // @ts-ignore
                    positionLatLng = new google.maps.LatLng(position.lat, position.lng);
                }
                var infoBox = new InfoBox(_objectSpread$b(_objectSpread$b({}, infoBoxOptions), positionLatLng ? {
                    position: positionLatLng
                } : {}));
                this.containerElement = document.createElement('div');
                this.registeredEvents = applyUpdatersToPropsAndRegisterEvents({
                    updaterMap: updaterMap$d,
                    eventMap: eventMap$d,
                    prevProps: {},
                    nextProps: this.props,
                    instance: infoBox
                });
                this.setState({
                    infoBox: infoBox
                }, this.setInfoBoxCallback);
            }
        },
        {
            key: "componentDidUpdate",
            value: function componentDidUpdate(prevProps) {
                var infoBox = this.state.infoBox;
                if (infoBox !== null) {
                    unregisterEvents(this.registeredEvents);
                    this.registeredEvents = applyUpdatersToPropsAndRegisterEvents({
                        updaterMap: updaterMap$d,
                        eventMap: eventMap$d,
                        prevProps: prevProps,
                        nextProps: this.props,
                        instance: infoBox
                    });
                }
            }
        },
        {
            key: "componentWillUnmount",
            value: function componentWillUnmount() {
                var onUnmount = this.props.onUnmount;
                var infoBox = this.state.infoBox;
                if (infoBox !== null) {
                    if (onUnmount) {
                        onUnmount(infoBox);
                    }
                    unregisterEvents(this.registeredEvents);
                    infoBox.close();
                }
            }
        },
        {
            key: "render",
            value: function render() {
                return this.containerElement ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2d$dom$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createPortal"])(__TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Children"].only(this.props.children), this.containerElement) : null;
            }
        }
    ]);
    return InfoBoxComponent;
}(__TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["PureComponent"]);
_defineProperty(InfoBoxComponent, "contextType", MapContext);
var fastDeepEqual;
var hasRequiredFastDeepEqual;
function requireFastDeepEqual() {
    if (hasRequiredFastDeepEqual) return fastDeepEqual;
    hasRequiredFastDeepEqual = 1;
    // do not edit .js files directly - edit src/index.jst
    fastDeepEqual = function equal(a, b) {
        if (a === b) return true;
        if (a && b && (typeof a === "undefined" ? "undefined" : (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_type_of$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(a)) == 'object' && (typeof b === "undefined" ? "undefined" : (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_type_of$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(b)) == 'object') {
            if (a.constructor !== b.constructor) return false;
            var length, i, keys;
            if (Array.isArray(a)) {
                length = a.length;
                if (length != b.length) return false;
                for(i = length; i-- !== 0;)if (!equal(a[i], b[i])) return false;
                return true;
            }
            if (a.constructor === RegExp) return a.source === b.source && a.flags === b.flags;
            if (a.valueOf !== Object.prototype.valueOf) return a.valueOf() === b.valueOf();
            if (a.toString !== Object.prototype.toString) return a.toString() === b.toString();
            keys = Object.keys(a);
            length = keys.length;
            if (length !== Object.keys(b).length) return false;
            for(i = length; i-- !== 0;)if (!Object.prototype.hasOwnProperty.call(b, keys[i])) return false;
            for(i = length; i-- !== 0;){
                var key = keys[i];
                if (!equal(a[key], b[key])) return false;
            }
            return true;
        }
        // true if both NaN, false otherwise
        return a !== a && b !== b;
    };
    return fastDeepEqual;
}
var fastDeepEqualExports = requireFastDeepEqual();
var equal = /*@__PURE__*/ getDefaultExportFromCjs$1(fastDeepEqualExports);
var ARRAY_TYPES = [
    Int8Array,
    Uint8Array,
    Uint8ClampedArray,
    Int16Array,
    Uint16Array,
    Int32Array,
    Uint32Array,
    Float32Array,
    Float64Array
];
/** @typedef {Int8ArrayConstructor | Uint8ArrayConstructor | Uint8ClampedArrayConstructor | Int16ArrayConstructor | Uint16ArrayConstructor | Int32ArrayConstructor | Uint32ArrayConstructor | Float32ArrayConstructor | Float64ArrayConstructor} TypedArrayConstructor */ var VERSION = 1; // serialized format version
var HEADER_SIZE = 8;
var KDBush = /*#__PURE__*/ function() {
    "use strict";
    function KDBush(numItems) {
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_class_call_check$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(this, KDBush);
        var nodeSize = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : 64;
        var ArrayType = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : Float64Array;
        var data = arguments.length > 3 ? arguments[3] : undefined;
        if (isNaN(numItems) || numItems < 0) throw new Error("Unpexpected numItems value: ".concat(numItems, "."));
        this.numItems = +numItems;
        this.nodeSize = Math.min(Math.max(+nodeSize, 2), 65535);
        this.ArrayType = ArrayType;
        this.IndexArrayType = numItems < 65536 ? Uint16Array : Uint32Array;
        var arrayTypeIndex = ARRAY_TYPES.indexOf(this.ArrayType);
        var coordsByteSize = numItems * 2 * this.ArrayType.BYTES_PER_ELEMENT;
        var idsByteSize = numItems * this.IndexArrayType.BYTES_PER_ELEMENT;
        var padCoords = (8 - idsByteSize % 8) % 8;
        if (arrayTypeIndex < 0) {
            throw new Error("Unexpected typed array class: ".concat(ArrayType, "."));
        }
        if (data && (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_instanceof$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(data, ArrayBuffer)) {
            // reconstruct an index from a buffer
            this.data = data;
            this.ids = new this.IndexArrayType(this.data, HEADER_SIZE, numItems);
            this.coords = new this.ArrayType(this.data, HEADER_SIZE + idsByteSize + padCoords, numItems * 2);
            this._pos = numItems * 2;
            this._finished = true;
        } else {
            // initialize a new index
            this.data = new ArrayBuffer(HEADER_SIZE + coordsByteSize + idsByteSize + padCoords);
            this.ids = new this.IndexArrayType(this.data, HEADER_SIZE, numItems);
            this.coords = new this.ArrayType(this.data, HEADER_SIZE + idsByteSize + padCoords, numItems * 2);
            this._pos = 0;
            this._finished = false;
            // set header
            new Uint8Array(this.data, 0, 2).set([
                0xdb,
                (VERSION << 4) + arrayTypeIndex
            ]);
            new Uint16Array(this.data, 2, 1)[0] = nodeSize;
            new Uint32Array(this.data, 4, 1)[0] = numItems;
        }
    }
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_create_class$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(KDBush, [
        {
            /**
   * Add a point to the index.
   * @param {number} x
   * @param {number} y
   * @returns {number} An incremental index associated with the added item (starting from `0`).
   */ key: "add",
            value: function add(x, y) {
                var index = this._pos >> 1;
                this.ids[index] = index;
                this.coords[this._pos++] = x;
                this.coords[this._pos++] = y;
                return index;
            }
        },
        {
            /**
   * Perform indexing of the added points.
   */ key: "finish",
            value: function finish() {
                var numAdded = this._pos >> 1;
                if (numAdded !== this.numItems) {
                    throw new Error("Added ".concat(numAdded, " items when expected ").concat(this.numItems, "."));
                }
                // kd-sort both arrays for efficient search
                sort(this.ids, this.coords, this.nodeSize, 0, this.numItems - 1, 0);
                this._finished = true;
                return this;
            }
        },
        {
            /**
   * Search the index for items within a given bounding box.
   * @param {number} minX
   * @param {number} minY
   * @param {number} maxX
   * @param {number} maxY
   * @returns {number[]} An array of indices correponding to the found items.
   */ key: "range",
            value: function range(minX, minY, maxX, maxY) {
                if (!this._finished) throw new Error('Data not yet indexed - call index.finish().');
                var _this = this, ids = _this.ids, coords = _this.coords, nodeSize = _this.nodeSize;
                var stack = [
                    0,
                    ids.length - 1,
                    0
                ];
                var result = [];
                // recursively search for items in range in the kd-sorted arrays
                while(stack.length){
                    var axis = stack.pop() || 0;
                    var right = stack.pop() || 0;
                    var left = stack.pop() || 0;
                    // if we reached "tree node", search linearly
                    if (right - left <= nodeSize) {
                        for(var i = left; i <= right; i++){
                            var _x = coords[2 * i];
                            var _y = coords[2 * i + 1];
                            if (_x >= minX && _x <= maxX && _y >= minY && _y <= maxY) result.push(ids[i]);
                        }
                        continue;
                    }
                    // otherwise find the middle index
                    var m = left + right >> 1;
                    // include the middle item if it's in range
                    var x = coords[2 * m];
                    var y = coords[2 * m + 1];
                    if (x >= minX && x <= maxX && y >= minY && y <= maxY) result.push(ids[m]);
                    // queue search in halves that intersect the query
                    if (axis === 0 ? minX <= x : minY <= y) {
                        stack.push(left);
                        stack.push(m - 1);
                        stack.push(1 - axis);
                    }
                    if (axis === 0 ? maxX >= x : maxY >= y) {
                        stack.push(m + 1);
                        stack.push(right);
                        stack.push(1 - axis);
                    }
                }
                return result;
            }
        },
        {
            /**
   * Search the index for items within a given radius.
   * @param {number} qx
   * @param {number} qy
   * @param {number} r Query radius.
   * @returns {number[]} An array of indices correponding to the found items.
   */ key: "within",
            value: function within(qx, qy, r) {
                if (!this._finished) throw new Error('Data not yet indexed - call index.finish().');
                var _this = this, ids = _this.ids, coords = _this.coords, nodeSize = _this.nodeSize;
                var stack = [
                    0,
                    ids.length - 1,
                    0
                ];
                var result = [];
                var r2 = r * r;
                // recursively search for items within radius in the kd-sorted arrays
                while(stack.length){
                    var axis = stack.pop() || 0;
                    var right = stack.pop() || 0;
                    var left = stack.pop() || 0;
                    // if we reached "tree node", search linearly
                    if (right - left <= nodeSize) {
                        for(var i = left; i <= right; i++){
                            if (sqDist(coords[2 * i], coords[2 * i + 1], qx, qy) <= r2) result.push(ids[i]);
                        }
                        continue;
                    }
                    // otherwise find the middle index
                    var m = left + right >> 1;
                    // include the middle item if it's in range
                    var x = coords[2 * m];
                    var y = coords[2 * m + 1];
                    if (sqDist(x, y, qx, qy) <= r2) result.push(ids[m]);
                    // queue search in halves that intersect the query
                    if (axis === 0 ? qx - r <= x : qy - r <= y) {
                        stack.push(left);
                        stack.push(m - 1);
                        stack.push(1 - axis);
                    }
                    if (axis === 0 ? qx + r >= x : qy + r >= y) {
                        stack.push(m + 1);
                        stack.push(right);
                        stack.push(1 - axis);
                    }
                }
                return result;
            }
        }
    ], [
        {
            key: "from",
            value: /**
   * Creates an index from raw `ArrayBuffer` data.
   * @param {ArrayBuffer} data
   */ function from(data) {
                if (!(0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_instanceof$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(data, ArrayBuffer)) {
                    throw new Error('Data must be an instance of ArrayBuffer.');
                }
                var _ref = (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_sliced_to_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(new Uint8Array(data, 0, 2), 2), magic = _ref[0], versionAndType = _ref[1];
                if (magic !== 0xdb) {
                    throw new Error('Data does not appear to be in a KDBush format.');
                }
                var version = versionAndType >> 4;
                if (version !== VERSION) {
                    throw new Error("Got v".concat(version, " data when expected v").concat(VERSION, "."));
                }
                var ArrayType = ARRAY_TYPES[versionAndType & 0x0f];
                if (!ArrayType) {
                    throw new Error('Unrecognized array type.');
                }
                var _ref1 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_sliced_to_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(new Uint16Array(data, 2, 1), 1), nodeSize = _ref1[0];
                var _ref2 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_sliced_to_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(new Uint32Array(data, 4, 1), 1), numItems = _ref2[0];
                return new KDBush(numItems, nodeSize, ArrayType, data);
            }
        }
    ]);
    return KDBush;
}();
/**
 * @param {Uint16Array | Uint32Array} ids
 * @param {InstanceType<TypedArrayConstructor>} coords
 * @param {number} nodeSize
 * @param {number} left
 * @param {number} right
 * @param {number} axis
 */ function sort(ids, coords, nodeSize, left, right, axis) {
    if (right - left <= nodeSize) return;
    var m = left + right >> 1; // middle index
    // sort ids and coords around the middle index so that the halves lie
    // either left/right or top/bottom correspondingly (taking turns)
    select(ids, coords, m, left, right, axis);
    // recursively kd-sort first half and second half on the opposite axis
    sort(ids, coords, nodeSize, left, m - 1, 1 - axis);
    sort(ids, coords, nodeSize, m + 1, right, 1 - axis);
}
/**
 * Custom Floyd-Rivest selection algorithm: sort ids and coords so that
 * [left..k-1] items are smaller than k-th item (on either x or y axis)
 * @param {Uint16Array | Uint32Array} ids
 * @param {InstanceType<TypedArrayConstructor>} coords
 * @param {number} k
 * @param {number} left
 * @param {number} right
 * @param {number} axis
 */ function select(ids, coords, k, left, right, axis) {
    while(right > left){
        if (right - left > 600) {
            var n = right - left + 1;
            var m = k - left + 1;
            var z = Math.log(n);
            var s = 0.5 * Math.exp(2 * z / 3);
            var sd = 0.5 * Math.sqrt(z * s * (n - s) / n) * (m - n / 2 < 0 ? -1 : 1);
            var newLeft = Math.max(left, Math.floor(k - m * s / n + sd));
            var newRight = Math.min(right, Math.floor(k + (n - m) * s / n + sd));
            select(ids, coords, k, newLeft, newRight, axis);
        }
        var t = coords[2 * k + axis];
        var i = left;
        var j = right;
        swapItem(ids, coords, left, k);
        if (coords[2 * right + axis] > t) swapItem(ids, coords, left, right);
        while(i < j){
            swapItem(ids, coords, i, j);
            i++;
            j--;
            while(coords[2 * i + axis] < t)i++;
            while(coords[2 * j + axis] > t)j--;
        }
        if (coords[2 * left + axis] === t) swapItem(ids, coords, left, j);
        else {
            j++;
            swapItem(ids, coords, j, right);
        }
        if (j <= k) left = j + 1;
        if (k <= j) right = j - 1;
    }
}
/**
 * @param {Uint16Array | Uint32Array} ids
 * @param {InstanceType<TypedArrayConstructor>} coords
 * @param {number} i
 * @param {number} j
 */ function swapItem(ids, coords, i, j) {
    swap(ids, i, j);
    swap(coords, 2 * i, 2 * j);
    swap(coords, 2 * i + 1, 2 * j + 1);
}
/**
 * @param {InstanceType<TypedArrayConstructor>} arr
 * @param {number} i
 * @param {number} j
 */ function swap(arr, i, j) {
    var tmp = arr[i];
    arr[i] = arr[j];
    arr[j] = tmp;
}
/**
 * @param {number} ax
 * @param {number} ay
 * @param {number} bx
 * @param {number} by
 */ function sqDist(ax, ay, bx, by) {
    var dx = ax - bx;
    var dy = ay - by;
    return dx * dx + dy * dy;
}
var defaultOptions$2 = {
    minZoom: 0,
    // min zoom to generate clusters on
    maxZoom: 16,
    // max zoom level to cluster the points on
    minPoints: 2,
    // minimum points to form a cluster
    radius: 40,
    // cluster radius in pixels
    extent: 512,
    // tile extent (radius is calculated relative to it)
    nodeSize: 64,
    // size of the KD-tree leaf node, affects performance
    log: false,
    // whether to log timing info
    // whether to generate numeric ids for input features (in vector tiles)
    generateId: false,
    // a reduce function for calculating custom cluster properties
    reduce: null,
    // (accumulated, props) => { accumulated.sum += props.sum; }
    // properties to use for individual points when running the reducer
    map: function(props) {
        return props // props => ({sum: props.my_value})
        ;
    }
};
var fround = Math.fround || function(tmp) {
    return function(x) {
        tmp[0] = +x;
        return tmp[0];
    };
}(new Float32Array(1));
var OFFSET_ZOOM = 2;
var OFFSET_ID = 3;
var OFFSET_PARENT = 4;
var OFFSET_NUM = 5;
var OFFSET_PROP = 6;
var Supercluster = /*#__PURE__*/ function() {
    "use strict";
    function Supercluster(options) {
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_class_call_check$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(this, Supercluster);
        this.options = Object.assign(Object.create(defaultOptions$2), options);
        this.trees = new Array(this.options.maxZoom + 1);
        this.stride = this.options.reduce ? 7 : 6;
        this.clusterProps = [];
    }
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_create_class$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(Supercluster, [
        {
            key: "load",
            value: function load(points) {
                var _this_options = this.options, log = _this_options.log, minZoom = _this_options.minZoom, maxZoom = _this_options.maxZoom;
                if (log) console.time('total time');
                var timerId = "prepare ".concat(points.length, " points");
                if (log) console.time(timerId);
                this.points = points;
                // generate a cluster object for each point and index input points into a KD-tree
                var data = [];
                for(var i = 0; i < points.length; i++){
                    var p = points[i];
                    if (!p.geometry) continue;
                    var _p_geometry_coordinates = (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_sliced_to_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(p.geometry.coordinates, 2), lng = _p_geometry_coordinates[0], lat = _p_geometry_coordinates[1];
                    var x = fround(lngX(lng));
                    var y = fround(latY(lat));
                    // store internal point/cluster data in flat numeric arrays for performance
                    data.push(x, y, // projected point coordinates
                    Infinity, // the last zoom the point was processed at
                    i, // index of the source feature in the original input array
                    -1, // parent cluster id
                    1 // number of points in a cluster
                    );
                    if (this.options.reduce) data.push(0); // noop
                }
                var tree = this.trees[maxZoom + 1] = this._createTree(data);
                if (log) console.timeEnd(timerId);
                // cluster points on max zoom, then cluster the results on previous zoom, etc.;
                // results in a cluster hierarchy across zoom levels
                for(var z = maxZoom; z >= minZoom; z--){
                    var now = +Date.now();
                    // create a new set of clusters for the zoom and index them with a KD-tree
                    tree = this.trees[z] = this._createTree(this._cluster(tree, z));
                    if (log) console.log('z%d: %d clusters in %dms', z, tree.numItems, +Date.now() - now);
                }
                if (log) console.timeEnd('total time');
                return this;
            }
        },
        {
            key: "getClusters",
            value: function getClusters(bbox, zoom) {
                var minLng = ((bbox[0] + 180) % 360 + 360) % 360 - 180;
                var minLat = Math.max(-90, Math.min(90, bbox[1]));
                var maxLng = bbox[2] === 180 ? 180 : ((bbox[2] + 180) % 360 + 360) % 360 - 180;
                var maxLat = Math.max(-90, Math.min(90, bbox[3]));
                if (bbox[2] - bbox[0] >= 360) {
                    minLng = -180;
                    maxLng = 180;
                } else if (minLng > maxLng) {
                    var easternHem = this.getClusters([
                        minLng,
                        minLat,
                        180,
                        maxLat
                    ], zoom);
                    var westernHem = this.getClusters([
                        -180,
                        minLat,
                        maxLng,
                        maxLat
                    ], zoom);
                    return easternHem.concat(westernHem);
                }
                var tree = this.trees[this._limitZoom(zoom)];
                var ids = tree.range(lngX(minLng), latY(maxLat), lngX(maxLng), latY(minLat));
                var data = tree.data;
                var clusters = [];
                var _iteratorNormalCompletion = true, _didIteratorError = false, _iteratorError = undefined;
                try {
                    for(var _iterator = ids[Symbol.iterator](), _step; !(_iteratorNormalCompletion = (_step = _iterator.next()).done); _iteratorNormalCompletion = true){
                        var id = _step.value;
                        var k = this.stride * id;
                        clusters.push(data[k + OFFSET_NUM] > 1 ? getClusterJSON(data, k, this.clusterProps) : this.points[data[k + OFFSET_ID]]);
                    }
                } catch (err) {
                    _didIteratorError = true;
                    _iteratorError = err;
                } finally{
                    try {
                        if (!_iteratorNormalCompletion && _iterator["return"] != null) {
                            _iterator["return"]();
                        }
                    } finally{
                        if (_didIteratorError) {
                            throw _iteratorError;
                        }
                    }
                }
                return clusters;
            }
        },
        {
            key: "getChildren",
            value: function getChildren(clusterId) {
                var originId = this._getOriginId(clusterId);
                var originZoom = this._getOriginZoom(clusterId);
                var errorMsg = 'No cluster with the specified id.';
                var tree = this.trees[originZoom];
                if (!tree) throw new Error(errorMsg);
                var data = tree.data;
                if (originId * this.stride >= data.length) throw new Error(errorMsg);
                var r = this.options.radius / (this.options.extent * Math.pow(2, originZoom - 1));
                var x = data[originId * this.stride];
                var y = data[originId * this.stride + 1];
                var ids = tree.within(x, y, r);
                var children = [];
                var _iteratorNormalCompletion = true, _didIteratorError = false, _iteratorError = undefined;
                try {
                    for(var _iterator = ids[Symbol.iterator](), _step; !(_iteratorNormalCompletion = (_step = _iterator.next()).done); _iteratorNormalCompletion = true){
                        var id = _step.value;
                        var k = id * this.stride;
                        if (data[k + OFFSET_PARENT] === clusterId) {
                            children.push(data[k + OFFSET_NUM] > 1 ? getClusterJSON(data, k, this.clusterProps) : this.points[data[k + OFFSET_ID]]);
                        }
                    }
                } catch (err) {
                    _didIteratorError = true;
                    _iteratorError = err;
                } finally{
                    try {
                        if (!_iteratorNormalCompletion && _iterator["return"] != null) {
                            _iterator["return"]();
                        }
                    } finally{
                        if (_didIteratorError) {
                            throw _iteratorError;
                        }
                    }
                }
                if (children.length === 0) throw new Error(errorMsg);
                return children;
            }
        },
        {
            key: "getLeaves",
            value: function getLeaves(clusterId, limit, offset) {
                limit = limit || 10;
                offset = offset || 0;
                var leaves = [];
                this._appendLeaves(leaves, clusterId, limit, offset, 0);
                return leaves;
            }
        },
        {
            key: "getTile",
            value: function getTile(z, x, y) {
                var tree = this.trees[this._limitZoom(z)];
                var z2 = Math.pow(2, z);
                var _this_options = this.options, extent = _this_options.extent, radius = _this_options.radius;
                var p = radius / extent;
                var top = (y - p) / z2;
                var bottom = (y + 1 + p) / z2;
                var tile = {
                    features: []
                };
                this._addTileFeatures(tree.range((x - p) / z2, top, (x + 1 + p) / z2, bottom), tree.data, x, y, z2, tile);
                if (x === 0) {
                    this._addTileFeatures(tree.range(1 - p / z2, top, 1, bottom), tree.data, z2, y, z2, tile);
                }
                if (x === z2 - 1) {
                    this._addTileFeatures(tree.range(0, top, p / z2, bottom), tree.data, -1, y, z2, tile);
                }
                return tile.features.length ? tile : null;
            }
        },
        {
            key: "getClusterExpansionZoom",
            value: function getClusterExpansionZoom(clusterId) {
                var expansionZoom = this._getOriginZoom(clusterId) - 1;
                while(expansionZoom <= this.options.maxZoom){
                    var children = this.getChildren(clusterId);
                    expansionZoom++;
                    if (children.length !== 1) break;
                    clusterId = children[0].properties.cluster_id;
                }
                return expansionZoom;
            }
        },
        {
            key: "_appendLeaves",
            value: function _appendLeaves(result, clusterId, limit, offset, skipped) {
                var children = this.getChildren(clusterId);
                var _iteratorNormalCompletion = true, _didIteratorError = false, _iteratorError = undefined;
                try {
                    for(var _iterator = children[Symbol.iterator](), _step; !(_iteratorNormalCompletion = (_step = _iterator.next()).done); _iteratorNormalCompletion = true){
                        var child = _step.value;
                        var props = child.properties;
                        if (props && props.cluster) {
                            if (skipped + props.point_count <= offset) {
                                // skip the whole cluster
                                skipped += props.point_count;
                            } else {
                                // enter the cluster
                                skipped = this._appendLeaves(result, props.cluster_id, limit, offset, skipped);
                            // exit the cluster
                            }
                        } else if (skipped < offset) {
                            // skip a single point
                            skipped++;
                        } else {
                            // add a single point
                            result.push(child);
                        }
                        if (result.length === limit) break;
                    }
                } catch (err) {
                    _didIteratorError = true;
                    _iteratorError = err;
                } finally{
                    try {
                        if (!_iteratorNormalCompletion && _iterator["return"] != null) {
                            _iterator["return"]();
                        }
                    } finally{
                        if (_didIteratorError) {
                            throw _iteratorError;
                        }
                    }
                }
                return skipped;
            }
        },
        {
            key: "_createTree",
            value: function _createTree(data) {
                var tree = new KDBush(data.length / this.stride | 0, this.options.nodeSize, Float32Array);
                for(var i = 0; i < data.length; i += this.stride)tree.add(data[i], data[i + 1]);
                tree.finish();
                tree.data = data;
                return tree;
            }
        },
        {
            key: "_addTileFeatures",
            value: function _addTileFeatures(ids, data, x, y, z2, tile) {
                var _iteratorNormalCompletion = true, _didIteratorError = false, _iteratorError = undefined;
                try {
                    for(var _iterator = ids[Symbol.iterator](), _step; !(_iteratorNormalCompletion = (_step = _iterator.next()).done); _iteratorNormalCompletion = true){
                        var i = _step.value;
                        var k = i * this.stride;
                        var isCluster = data[k + OFFSET_NUM] > 1;
                        var tags = void 0, px = void 0, py = void 0;
                        if (isCluster) {
                            tags = getClusterProperties(data, k, this.clusterProps);
                            px = data[k];
                            py = data[k + 1];
                        } else {
                            var p = this.points[data[k + OFFSET_ID]];
                            tags = p.properties;
                            var _p_geometry_coordinates = (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_sliced_to_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(p.geometry.coordinates, 2), lng = _p_geometry_coordinates[0], lat = _p_geometry_coordinates[1];
                            px = lngX(lng);
                            py = latY(lat);
                        }
                        var f = {
                            type: 1,
                            geometry: [
                                [
                                    Math.round(this.options.extent * (px * z2 - x)),
                                    Math.round(this.options.extent * (py * z2 - y))
                                ]
                            ],
                            tags: tags
                        };
                        // assign id
                        var id = void 0;
                        if (isCluster || this.options.generateId) {
                            // optionally generate id for points
                            id = data[k + OFFSET_ID];
                        } else {
                            // keep id if already assigned
                            id = this.points[data[k + OFFSET_ID]].id;
                        }
                        if (id !== undefined) f.id = id;
                        tile.features.push(f);
                    }
                } catch (err) {
                    _didIteratorError = true;
                    _iteratorError = err;
                } finally{
                    try {
                        if (!_iteratorNormalCompletion && _iterator["return"] != null) {
                            _iterator["return"]();
                        }
                    } finally{
                        if (_didIteratorError) {
                            throw _iteratorError;
                        }
                    }
                }
            }
        },
        {
            key: "_limitZoom",
            value: function _limitZoom(z) {
                return Math.max(this.options.minZoom, Math.min(Math.floor(+z), this.options.maxZoom + 1));
            }
        },
        {
            key: "_cluster",
            value: function _cluster(tree, zoom) {
                var _this_options = this.options, radius = _this_options.radius, extent = _this_options.extent, reduce = _this_options.reduce, minPoints = _this_options.minPoints;
                var r = radius / (extent * Math.pow(2, zoom));
                var data = tree.data;
                var nextData = [];
                var stride = this.stride;
                // loop through each point
                for(var i = 0; i < data.length; i += stride){
                    // if we've already visited the point at this zoom level, skip it
                    if (data[i + OFFSET_ZOOM] <= zoom) continue;
                    data[i + OFFSET_ZOOM] = zoom;
                    // find all nearby points
                    var x = data[i];
                    var y = data[i + 1];
                    var neighborIds = tree.within(data[i], data[i + 1], r);
                    var numPointsOrigin = data[i + OFFSET_NUM];
                    var numPoints = numPointsOrigin;
                    var _iteratorNormalCompletion = true, _didIteratorError = false, _iteratorError = undefined;
                    try {
                        // count the number of points in a potential cluster
                        for(var _iterator = neighborIds[Symbol.iterator](), _step; !(_iteratorNormalCompletion = (_step = _iterator.next()).done); _iteratorNormalCompletion = true){
                            var neighborId = _step.value;
                            var k = neighborId * stride;
                            // filter out neighbors that are already processed
                            if (data[k + OFFSET_ZOOM] > zoom) numPoints += data[k + OFFSET_NUM];
                        }
                    } catch (err) {
                        _didIteratorError = true;
                        _iteratorError = err;
                    } finally{
                        try {
                            if (!_iteratorNormalCompletion && _iterator["return"] != null) {
                                _iterator["return"]();
                            }
                        } finally{
                            if (_didIteratorError) {
                                throw _iteratorError;
                            }
                        }
                    }
                    // if there were neighbors to merge, and there are enough points to form a cluster
                    if (numPoints > numPointsOrigin && numPoints >= minPoints) {
                        var wx = x * numPointsOrigin;
                        var wy = y * numPointsOrigin;
                        var clusterProperties = void 0;
                        var clusterPropIndex = -1;
                        // encode both zoom and point index on which the cluster originated -- offset by total length of features
                        var id = ((i / stride | 0) << 5) + (zoom + 1) + this.points.length;
                        var _iteratorNormalCompletion1 = true, _didIteratorError1 = false, _iteratorError1 = undefined;
                        try {
                            for(var _iterator1 = neighborIds[Symbol.iterator](), _step1; !(_iteratorNormalCompletion1 = (_step1 = _iterator1.next()).done); _iteratorNormalCompletion1 = true){
                                var _neighborId = _step1.value;
                                var _k = _neighborId * stride;
                                if (data[_k + OFFSET_ZOOM] <= zoom) continue;
                                data[_k + OFFSET_ZOOM] = zoom; // save the zoom (so it doesn't get processed twice)
                                var numPoints2 = data[_k + OFFSET_NUM];
                                wx += data[_k] * numPoints2; // accumulate coordinates for calculating weighted center
                                wy += data[_k + 1] * numPoints2;
                                data[_k + OFFSET_PARENT] = id;
                                if (reduce) {
                                    if (!clusterProperties) {
                                        clusterProperties = this._map(data, i, true);
                                        clusterPropIndex = this.clusterProps.length;
                                        this.clusterProps.push(clusterProperties);
                                    }
                                    reduce(clusterProperties, this._map(data, _k));
                                }
                            }
                        } catch (err) {
                            _didIteratorError1 = true;
                            _iteratorError1 = err;
                        } finally{
                            try {
                                if (!_iteratorNormalCompletion1 && _iterator1["return"] != null) {
                                    _iterator1["return"]();
                                }
                            } finally{
                                if (_didIteratorError1) {
                                    throw _iteratorError1;
                                }
                            }
                        }
                        data[i + OFFSET_PARENT] = id;
                        nextData.push(wx / numPoints, wy / numPoints, Infinity, id, -1, numPoints);
                        if (reduce) nextData.push(clusterPropIndex);
                    } else {
                        // left points as unclustered
                        for(var j = 0; j < stride; j++)nextData.push(data[i + j]);
                        if (numPoints > 1) {
                            var _iteratorNormalCompletion2 = true, _didIteratorError2 = false, _iteratorError2 = undefined;
                            try {
                                for(var _iterator2 = neighborIds[Symbol.iterator](), _step2; !(_iteratorNormalCompletion2 = (_step2 = _iterator2.next()).done); _iteratorNormalCompletion2 = true){
                                    var _neighborId2 = _step2.value;
                                    var _k2 = _neighborId2 * stride;
                                    if (data[_k2 + OFFSET_ZOOM] <= zoom) continue;
                                    data[_k2 + OFFSET_ZOOM] = zoom;
                                    for(var _j = 0; _j < stride; _j++)nextData.push(data[_k2 + _j]);
                                }
                            } catch (err) {
                                _didIteratorError2 = true;
                                _iteratorError2 = err;
                            } finally{
                                try {
                                    if (!_iteratorNormalCompletion2 && _iterator2["return"] != null) {
                                        _iterator2["return"]();
                                    }
                                } finally{
                                    if (_didIteratorError2) {
                                        throw _iteratorError2;
                                    }
                                }
                            }
                        }
                    }
                }
                return nextData;
            }
        },
        {
            // get index of the point from which the cluster originated
            key: "_getOriginId",
            value: function _getOriginId(clusterId) {
                return clusterId - this.points.length >> 5;
            }
        },
        {
            // get zoom of the point from which the cluster originated
            key: "_getOriginZoom",
            value: function _getOriginZoom(clusterId) {
                return (clusterId - this.points.length) % 32;
            }
        },
        {
            key: "_map",
            value: function _map(data, i, clone) {
                if (data[i + OFFSET_NUM] > 1) {
                    var props = this.clusterProps[data[i + OFFSET_PROP]];
                    return clone ? Object.assign({}, props) : props;
                }
                var original = this.points[data[i + OFFSET_ID]].properties;
                var result = this.options.map(original);
                return clone && result === original ? Object.assign({}, result) : result;
            }
        }
    ]);
    return Supercluster;
}();
function getClusterJSON(data, i, clusterProps) {
    return {
        type: 'Feature',
        id: data[i + OFFSET_ID],
        properties: getClusterProperties(data, i, clusterProps),
        geometry: {
            type: 'Point',
            coordinates: [
                xLng(data[i]),
                yLat(data[i + 1])
            ]
        }
    };
}
function getClusterProperties(data, i, clusterProps) {
    var count = data[i + OFFSET_NUM];
    var abbrev = count >= 10000 ? "".concat(Math.round(count / 1000), "k") : count >= 1000 ? "".concat(Math.round(count / 100) / 10, "k") : count;
    var propIndex = data[i + OFFSET_PROP];
    var properties = propIndex === -1 ? {} : Object.assign({}, clusterProps[propIndex]);
    return Object.assign(properties, {
        cluster: true,
        cluster_id: data[i + OFFSET_ID],
        point_count: count,
        point_count_abbreviated: abbrev
    });
}
// longitude/latitude to spherical mercator in [0..1] range
function lngX(lng) {
    return lng / 360 + 0.5;
}
function latY(lat) {
    var sin = Math.sin(lat * Math.PI / 180);
    var y = 0.5 - 0.25 * Math.log((1 + sin) / (1 - sin)) / Math.PI;
    return y < 0 ? 0 : y > 1 ? 1 : y;
}
// spherical mercator to longitude/latitude
function xLng(x) {
    return (x - 0.5) * 360;
}
function yLat(y) {
    var y2 = (180 - y * 360) * Math.PI / 180;
    return 360 * Math.atan(Math.exp(y2)) / Math.PI - 90;
}
/*! *****************************************************************************
Copyright (c) Microsoft Corporation.

Permission to use, copy, modify, and/or distribute this software for any
purpose with or without fee is hereby granted.

THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES WITH
REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF MERCHANTABILITY
AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR ANY SPECIAL, DIRECT,
INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES WHATSOEVER RESULTING FROM
LOSS OF USE, DATA OR PROFITS, WHETHER IN AN ACTION OF CONTRACT, NEGLIGENCE OR
OTHER TORTIOUS ACTION, ARISING OUT OF OR IN CONNECTION WITH THE USE OR
PERFORMANCE OF THIS SOFTWARE.
***************************************************************************** */ function __rest(s, e) {
    var t = {};
    for(var p in s)if (Object.prototype.hasOwnProperty.call(s, p) && e.indexOf(p) < 0) t[p] = s[p];
    if (s != null && typeof Object.getOwnPropertySymbols === "function") for(var i = 0, p = Object.getOwnPropertySymbols(s); i < p.length; i++){
        if (e.indexOf(p[i]) < 0 && Object.prototype.propertyIsEnumerable.call(s, p[i])) t[p[i]] = s[p[i]];
    }
    return t;
}
/**
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *      http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */ /**
 * util class that creates a common set of convenience functions to wrap
 * shared behavior of Advanced Markers and Markers.
 */ var MarkerUtils = /*#__PURE__*/ function() {
    "use strict";
    function MarkerUtils() {
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_class_call_check$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(this, MarkerUtils);
    }
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_create_class$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(MarkerUtils, null, [
        {
            key: "isAdvancedMarkerAvailable",
            value: function isAdvancedMarkerAvailable(map) {
                return google.maps.marker && map.getMapCapabilities().isAdvancedMarkersAvailable === true;
            }
        },
        {
            key: "isAdvancedMarker",
            value: function isAdvancedMarker(marker) {
                return google.maps.marker && (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_instanceof$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(marker, google.maps.marker.AdvancedMarkerElement);
            }
        },
        {
            key: "setMap",
            value: function setMap(marker, map) {
                if (this.isAdvancedMarker(marker)) {
                    marker.map = map;
                } else {
                    marker.setMap(map);
                }
            }
        },
        {
            key: "getPosition",
            value: function getPosition(marker) {
                // SuperClusterAlgorithm.calculate expects a LatLng instance so we fake it for Adv Markers
                if (this.isAdvancedMarker(marker)) {
                    if (marker.position) {
                        if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_instanceof$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(marker.position, google.maps.LatLng)) {
                            return marker.position;
                        }
                        // since we can't cast to LatLngLiteral for reasons =(
                        if (marker.position.lat && marker.position.lng) {
                            return new google.maps.LatLng(marker.position.lat, marker.position.lng);
                        }
                    }
                    return new google.maps.LatLng(null);
                }
                return marker.getPosition();
            }
        },
        {
            key: "getVisible",
            value: function getVisible(marker) {
                if (this.isAdvancedMarker(marker)) {
                    /**
       * Always return true for Advanced Markers because the clusterer
       * uses getVisible as a way to count legacy markers not as an actual
       * indicator of visibility for some reason. Even when markers are hidden
       * Marker.getVisible returns `true` and this is used to set the marker count
       * on the cluster. See the behavior of Cluster.count
       */ return true;
                }
                return marker.getVisible();
            }
        }
    ]);
    return MarkerUtils;
}();
/**
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *      http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */ var Cluster = /*#__PURE__*/ function() {
    "use strict";
    function Cluster(_ref) {
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_class_call_check$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(this, Cluster);
        var markers = _ref.markers, position = _ref.position;
        this.markers = markers;
        if (position) {
            if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_instanceof$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(position, google.maps.LatLng)) {
                this._position = position;
            } else {
                this._position = new google.maps.LatLng(position);
            }
        }
    }
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_create_class$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(Cluster, [
        {
            key: "bounds",
            get: function get() {
                if (this.markers.length === 0 && !this._position) {
                    return;
                }
                var bounds = new google.maps.LatLngBounds(this._position, this._position);
                var _iteratorNormalCompletion = true, _didIteratorError = false, _iteratorError = undefined;
                try {
                    for(var _iterator = this.markers[Symbol.iterator](), _step; !(_iteratorNormalCompletion = (_step = _iterator.next()).done); _iteratorNormalCompletion = true){
                        var marker = _step.value;
                        bounds.extend(MarkerUtils.getPosition(marker));
                    }
                } catch (err) {
                    _didIteratorError = true;
                    _iteratorError = err;
                } finally{
                    try {
                        if (!_iteratorNormalCompletion && _iterator["return"] != null) {
                            _iterator["return"]();
                        }
                    } finally{
                        if (_didIteratorError) {
                            throw _iteratorError;
                        }
                    }
                }
                return bounds;
            }
        },
        {
            key: "position",
            get: function get() {
                return this._position || this.bounds.getCenter();
            }
        },
        {
            key: "count",
            get: /**
   * Get the count of **visible** markers.
   */ function get() {
                return this.markers.filter(function(m) {
                    return MarkerUtils.getVisible(m);
                }).length;
            }
        },
        {
            /**
   * Add a marker to the cluster.
   */ key: "push",
            value: function push(marker) {
                this.markers.push(marker);
            }
        },
        {
            /**
   * Cleanup references and remove marker from map.
   */ key: "delete",
            value: function _delete() {
                if (this.marker) {
                    MarkerUtils.setMap(this.marker, null);
                    this.marker = undefined;
                }
                this.markers.length = 0;
            }
        }
    ]);
    return Cluster;
}();
/**
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *      http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */ /**
 * Returns the markers visible in a padded map viewport
 *
 * @param map
 * @param mapCanvasProjection
 * @param markers The list of marker to filter
 * @param viewportPaddingPixels The padding in pixel
 * @returns The list of markers in the padded viewport
 */ var filterMarkersToPaddedViewport = function(map, mapCanvasProjection, markers, viewportPaddingPixels) {
    var extendedMapBounds = extendBoundsToPaddedViewport(map.getBounds(), mapCanvasProjection, viewportPaddingPixels);
    return markers.filter(function(marker) {
        return extendedMapBounds.contains(MarkerUtils.getPosition(marker));
    });
};
/**
 * Extends a bounds by a number of pixels in each direction
 */ var extendBoundsToPaddedViewport = function(bounds, projection, numPixels) {
    var _latLngBoundsToPixelBounds = latLngBoundsToPixelBounds(bounds, projection), northEast = _latLngBoundsToPixelBounds.northEast, southWest = _latLngBoundsToPixelBounds.southWest;
    var extendedPixelBounds = extendPixelBounds({
        northEast: northEast,
        southWest: southWest
    }, numPixels);
    return pixelBoundsToLatLngBounds(extendedPixelBounds, projection);
};
/**
 * Gets the extended bounds as a bbox [westLng, southLat, eastLng, northLat]
 */ var getPaddedViewport = function(bounds, projection, pixels) {
    var extended = extendBoundsToPaddedViewport(bounds, projection, pixels);
    var ne = extended.getNorthEast();
    var sw = extended.getSouthWest();
    return [
        sw.lng(),
        sw.lat(),
        ne.lng(),
        ne.lat()
    ];
};
/**
 * Returns the distance between 2 positions.
 *
 * @hidden
 */ var distanceBetweenPoints = function(p1, p2) {
    var R = 6371; // Radius of the Earth in km
    var dLat = (p2.lat - p1.lat) * Math.PI / 180;
    var dLon = (p2.lng - p1.lng) * Math.PI / 180;
    var sinDLat = Math.sin(dLat / 2);
    var sinDLon = Math.sin(dLon / 2);
    var a = sinDLat * sinDLat + Math.cos(p1.lat * Math.PI / 180) * Math.cos(p2.lat * Math.PI / 180) * sinDLon * sinDLon;
    var c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c;
};
/**
 * Converts a LatLng bound to pixels.
 *
 * @hidden
 */ var latLngBoundsToPixelBounds = function(bounds, projection) {
    return {
        northEast: projection.fromLatLngToDivPixel(bounds.getNorthEast()),
        southWest: projection.fromLatLngToDivPixel(bounds.getSouthWest())
    };
};
/**
 * Extends a pixel bounds by numPixels in all directions.
 *
 * @hidden
 */ var extendPixelBounds = function(_ref2, numPixels) {
    var northEast = _ref2.northEast, southWest = _ref2.southWest;
    northEast.x += numPixels;
    northEast.y -= numPixels;
    southWest.x -= numPixels;
    southWest.y += numPixels;
    return {
        northEast: northEast,
        southWest: southWest
    };
};
/**
 * @hidden
 */ var pixelBoundsToLatLngBounds = function(_ref3, projection) {
    var northEast = _ref3.northEast, southWest = _ref3.southWest;
    var sw = projection.fromDivPixelToLatLng(southWest);
    var ne = projection.fromDivPixelToLatLng(northEast);
    return new google.maps.LatLngBounds(sw, ne);
};
/**
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *      http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */ /**
 * @hidden
 */ var AbstractAlgorithm = /*#__PURE__*/ function() {
    "use strict";
    function AbstractAlgorithm(_ref4) {
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_class_call_check$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(this, AbstractAlgorithm);
        var _ref4_maxZoom = _ref4.maxZoom, maxZoom = _ref4_maxZoom === void 0 ? 16 : _ref4_maxZoom;
        this.maxZoom = maxZoom;
    }
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_create_class$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(AbstractAlgorithm, [
        {
            /**
   * Helper function to bypass clustering based upon some map state such as
   * zoom, number of markers, etc.
   *
   * ```typescript
   *  cluster({markers, map}: AlgorithmInput): Cluster[] {
   *    if (shouldBypassClustering(map)) {
   *      return this.noop({markers})
   *    }
   * }
   * ```
   */ key: "noop",
            value: function noop(_ref5) {
                var markers = _ref5.markers;
                return noop$1(markers);
            }
        }
    ]);
    return AbstractAlgorithm;
}();
/**
 * Abstract viewport algorithm proves a class to filter markers by a padded
 * viewport. This is a common optimization.
 *
 * @hidden
 */ var AbstractViewportAlgorithm = /*#__PURE__*/ function(AbstractAlgorithm) {
    "use strict";
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_inherits$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(AbstractViewportAlgorithm, AbstractAlgorithm);
    function AbstractViewportAlgorithm(_a) {
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_class_call_check$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(this, AbstractViewportAlgorithm);
        var _this;
        var _a_viewportPadding = _a.viewportPadding, viewportPadding = _a_viewportPadding === void 0 ? 60 : _a_viewportPadding, options = __rest(_a, [
            "viewportPadding"
        ]);
        _this = (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_call_super$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(this, AbstractViewportAlgorithm, [
            options
        ]);
        _this.viewportPadding = 60;
        _this.viewportPadding = viewportPadding;
        return _this;
    }
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_create_class$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(AbstractViewportAlgorithm, [
        {
            key: "calculate",
            value: function calculate(_ref6) {
                var markers = _ref6.markers, map = _ref6.map, mapCanvasProjection = _ref6.mapCanvasProjection;
                if (map.getZoom() >= this.maxZoom) {
                    return {
                        clusters: this.noop({
                            markers: markers
                        }),
                        changed: false
                    };
                }
                return {
                    clusters: this.cluster({
                        markers: filterMarkersToPaddedViewport(map, mapCanvasProjection, markers, this.viewportPadding),
                        map: map,
                        mapCanvasProjection: mapCanvasProjection
                    })
                };
            }
        }
    ]);
    return AbstractViewportAlgorithm;
}(AbstractAlgorithm);
/**
 * @hidden
 */ var noop$1 = function(markers) {
    var clusters = markers.map(function(marker) {
        return new Cluster({
            position: MarkerUtils.getPosition(marker),
            markers: [
                marker
            ]
        });
    });
    return clusters;
};
/**
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *      http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */ /**
 * The default Grid algorithm historically used in Google Maps marker
 * clustering.
 *
 * The Grid algorithm does not implement caching and markers may flash as the
 * viewport changes. Instead use {@link SuperClusterAlgorithm}.
 */ var GridAlgorithm = /*#__PURE__*/ function(AbstractViewportAlgorithm) {
    "use strict";
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_inherits$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(GridAlgorithm, AbstractViewportAlgorithm);
    function GridAlgorithm(_a) {
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_class_call_check$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(this, GridAlgorithm);
        var _this;
        var _a_maxDistance = _a.maxDistance, maxDistance = _a_maxDistance === void 0 ? 40000 : _a_maxDistance, _a_gridSize = _a.gridSize, gridSize = _a_gridSize === void 0 ? 40 : _a_gridSize, options = __rest(_a, [
            "maxDistance",
            "gridSize"
        ]);
        _this = (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_call_super$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(this, GridAlgorithm, [
            options
        ]);
        _this.clusters = [];
        _this.state = {
            zoom: -1
        };
        _this.maxDistance = maxDistance;
        _this.gridSize = gridSize;
        return _this;
    }
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_create_class$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(GridAlgorithm, [
        {
            key: "calculate",
            value: function calculate(_ref7) {
                var markers = _ref7.markers, map = _ref7.map, mapCanvasProjection = _ref7.mapCanvasProjection;
                var state = {
                    zoom: map.getZoom()
                };
                var changed = false;
                if (this.state.zoom >= this.maxZoom && state.zoom >= this.maxZoom) ;
                else {
                    changed = !equal(this.state, state);
                }
                this.state = state;
                if (map.getZoom() >= this.maxZoom) {
                    return {
                        clusters: this.noop({
                            markers: markers
                        }),
                        changed: changed
                    };
                }
                return {
                    clusters: this.cluster({
                        markers: filterMarkersToPaddedViewport(map, mapCanvasProjection, markers, this.viewportPadding),
                        map: map,
                        mapCanvasProjection: mapCanvasProjection
                    })
                };
            }
        },
        {
            key: "cluster",
            value: function cluster(_ref8) {
                var _this = this;
                var markers = _ref8.markers, map = _ref8.map, mapCanvasProjection = _ref8.mapCanvasProjection;
                this.clusters = [];
                markers.forEach(function(marker) {
                    _this.addToClosestCluster(marker, map, mapCanvasProjection);
                });
                return this.clusters;
            }
        },
        {
            key: "addToClosestCluster",
            value: function addToClosestCluster(marker, map, projection) {
                var maxDistance = this.maxDistance; // Some large number
                var cluster = null;
                for(var i = 0; i < this.clusters.length; i++){
                    var candidate = this.clusters[i];
                    var distance = distanceBetweenPoints(candidate.bounds.getCenter().toJSON(), MarkerUtils.getPosition(marker).toJSON());
                    if (distance < maxDistance) {
                        maxDistance = distance;
                        cluster = candidate;
                    }
                }
                if (cluster && extendBoundsToPaddedViewport(cluster.bounds, projection, this.gridSize).contains(MarkerUtils.getPosition(marker))) {
                    cluster.push(marker);
                } else {
                    var _cluster = new Cluster({
                        markers: [
                            marker
                        ]
                    });
                    this.clusters.push(_cluster);
                }
            }
        }
    ]);
    return GridAlgorithm;
}(AbstractViewportAlgorithm);
/**
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *      http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */ /**
 * Noop algorithm does not generate any clusters or filter markers by the an extended viewport.
 */ var NoopAlgorithm = /*#__PURE__*/ function(AbstractAlgorithm) {
    "use strict";
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_inherits$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(NoopAlgorithm, AbstractAlgorithm);
    function NoopAlgorithm(_a) {
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_class_call_check$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(this, NoopAlgorithm);
        var options = __rest(_a, []);
        return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_call_super$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(this, NoopAlgorithm, [
            options
        ]);
    }
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_create_class$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(NoopAlgorithm, [
        {
            key: "calculate",
            value: function calculate(_ref9) {
                var markers = _ref9.markers, map = _ref9.map, mapCanvasProjection = _ref9.mapCanvasProjection;
                return {
                    clusters: this.cluster({
                        markers: markers,
                        map: map,
                        mapCanvasProjection: mapCanvasProjection
                    }),
                    changed: false
                };
            }
        },
        {
            key: "cluster",
            value: function cluster(input) {
                return this.noop(input);
            }
        }
    ]);
    return NoopAlgorithm;
}(AbstractAlgorithm);
/**
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *      http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */ /**
 * A very fast JavaScript algorithm for geospatial point clustering using KD trees.
 *
 * @see https://www.npmjs.com/package/supercluster for more information on options.
 */ var SuperClusterAlgorithm = /*#__PURE__*/ function(AbstractAlgorithm) {
    "use strict";
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_inherits$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(SuperClusterAlgorithm, AbstractAlgorithm);
    function SuperClusterAlgorithm(_a) {
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_class_call_check$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(this, SuperClusterAlgorithm);
        var _this;
        var maxZoom = _a.maxZoom, _a_radius = _a.radius, radius = _a_radius === void 0 ? 60 : _a_radius, options = __rest(_a, [
            "maxZoom",
            "radius"
        ]);
        _this = (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_call_super$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(this, SuperClusterAlgorithm, [
            {
                maxZoom: maxZoom
            }
        ]);
        _this.state = {
            zoom: -1
        };
        _this.superCluster = new Supercluster(Object.assign({
            maxZoom: _this.maxZoom,
            radius: radius
        }, options));
        return _this;
    }
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_create_class$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(SuperClusterAlgorithm, [
        {
            key: "calculate",
            value: function calculate(input) {
                var changed = false;
                var state = {
                    zoom: input.map.getZoom()
                };
                if (!equal(input.markers, this.markers)) {
                    changed = true;
                    // TODO use proxy to avoid copy?
                    this.markers = (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_to_consumable_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(input.markers);
                    var points = this.markers.map(function(marker) {
                        var position = MarkerUtils.getPosition(marker);
                        var coordinates = [
                            position.lng(),
                            position.lat()
                        ];
                        return {
                            type: "Feature",
                            geometry: {
                                type: "Point",
                                coordinates: coordinates
                            },
                            properties: {
                                marker: marker
                            }
                        };
                    });
                    this.superCluster.load(points);
                }
                if (!changed) {
                    if (this.state.zoom <= this.maxZoom || state.zoom <= this.maxZoom) {
                        changed = !equal(this.state, state);
                    }
                }
                this.state = state;
                if (changed) {
                    this.clusters = this.cluster(input);
                }
                return {
                    clusters: this.clusters,
                    changed: changed
                };
            }
        },
        {
            key: "cluster",
            value: function cluster(_ref10) {
                var _this = this;
                var map = _ref10.map;
                return this.superCluster.getClusters([
                    -180,
                    -90,
                    180,
                    90
                ], Math.round(map.getZoom())).map(function(feature) {
                    return _this.transformCluster(feature);
                });
            }
        },
        {
            key: "transformCluster",
            value: function transformCluster(_ref11) {
                var _ref11_geometry = _ref11.geometry, _ref11_geometry_coordinates = (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_sliced_to_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(_ref11_geometry.coordinates, 2), lng = _ref11_geometry_coordinates[0], lat = _ref11_geometry_coordinates[1], properties = _ref11.properties;
                if (properties.cluster) {
                    return new Cluster({
                        markers: this.superCluster.getLeaves(properties.cluster_id, Infinity).map(function(leaf) {
                            return leaf.properties.marker;
                        }),
                        position: {
                            lat: lat,
                            lng: lng
                        }
                    });
                }
                var marker = properties.marker;
                return new Cluster({
                    markers: [
                        marker
                    ],
                    position: MarkerUtils.getPosition(marker)
                });
            }
        }
    ]);
    return SuperClusterAlgorithm;
}(AbstractAlgorithm);
/**
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *      http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */ /**
 * A very fast JavaScript algorithm for geospatial point clustering using KD trees.
 *
 * @see https://www.npmjs.com/package/supercluster for more information on options.
 */ var SuperClusterViewportAlgorithm = /*#__PURE__*/ function(AbstractViewportAlgorithm) {
    "use strict";
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_inherits$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(SuperClusterViewportAlgorithm, AbstractViewportAlgorithm);
    function SuperClusterViewportAlgorithm(_a) {
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_class_call_check$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(this, SuperClusterViewportAlgorithm);
        var _this;
        var maxZoom = _a.maxZoom, _a_radius = _a.radius, radius = _a_radius === void 0 ? 60 : _a_radius, _a_viewportPadding = _a.viewportPadding, viewportPadding = _a_viewportPadding === void 0 ? 60 : _a_viewportPadding, options = __rest(_a, [
            "maxZoom",
            "radius",
            "viewportPadding"
        ]);
        _this = (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_call_super$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(this, SuperClusterViewportAlgorithm, [
            {
                maxZoom: maxZoom,
                viewportPadding: viewportPadding
            }
        ]);
        _this.superCluster = new Supercluster(Object.assign({
            maxZoom: _this.maxZoom,
            radius: radius
        }, options));
        _this.state = {
            zoom: -1,
            view: [
                0,
                0,
                0,
                0
            ]
        };
        return _this;
    }
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_create_class$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(SuperClusterViewportAlgorithm, [
        {
            key: "calculate",
            value: function calculate(input) {
                var state = {
                    zoom: Math.round(input.map.getZoom()),
                    view: getPaddedViewport(input.map.getBounds(), input.mapCanvasProjection, this.viewportPadding)
                };
                var changed = !equal(this.state, state);
                if (!equal(input.markers, this.markers)) {
                    changed = true;
                    // TODO use proxy to avoid copy?
                    this.markers = (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_to_consumable_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(input.markers);
                    var points = this.markers.map(function(marker) {
                        var position = MarkerUtils.getPosition(marker);
                        var coordinates = [
                            position.lng(),
                            position.lat()
                        ];
                        return {
                            type: "Feature",
                            geometry: {
                                type: "Point",
                                coordinates: coordinates
                            },
                            properties: {
                                marker: marker
                            }
                        };
                    });
                    this.superCluster.load(points);
                }
                if (changed) {
                    this.clusters = this.cluster(input);
                    this.state = state;
                }
                return {
                    clusters: this.clusters,
                    changed: changed
                };
            }
        },
        {
            key: "cluster",
            value: function cluster(_ref12) {
                var _this = this;
                var map = _ref12.map, mapCanvasProjection = _ref12.mapCanvasProjection;
                /* recalculate new state because we can't use the cached version. */ var state = {
                    zoom: Math.round(map.getZoom()),
                    view: getPaddedViewport(map.getBounds(), mapCanvasProjection, this.viewportPadding)
                };
                return this.superCluster.getClusters(state.view, state.zoom).map(function(feature) {
                    return _this.transformCluster(feature);
                });
            }
        },
        {
            key: "transformCluster",
            value: function transformCluster(_ref13) {
                var _ref13_geometry = _ref13.geometry, _ref13_geometry_coordinates = (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_sliced_to_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(_ref13_geometry.coordinates, 2), lng = _ref13_geometry_coordinates[0], lat = _ref13_geometry_coordinates[1], properties = _ref13.properties;
                if (properties.cluster) {
                    return new Cluster({
                        markers: this.superCluster.getLeaves(properties.cluster_id, Infinity).map(function(leaf) {
                            return leaf.properties.marker;
                        }),
                        position: {
                            lat: lat,
                            lng: lng
                        }
                    });
                }
                var marker = properties.marker;
                return new Cluster({
                    markers: [
                        marker
                    ],
                    position: MarkerUtils.getPosition(marker)
                });
            }
        }
    ]);
    return SuperClusterViewportAlgorithm;
}(AbstractViewportAlgorithm);
/**
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *      http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */ /**
 * Provides statistics on all clusters in the current render cycle for use in {@link Renderer.render}.
 */ var ClusterStats = function ClusterStats(markers, clusters) {
    "use strict";
    var _Math, _Math1;
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_class_call_check$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(this, ClusterStats);
    this.markers = {
        sum: markers.length
    };
    var clusterMarkerCounts = clusters.map(function(a) {
        return a.count;
    });
    var clusterMarkerSum = clusterMarkerCounts.reduce(function(a, b) {
        return a + b;
    }, 0);
    this.clusters = {
        count: clusters.length,
        markers: {
            mean: clusterMarkerSum / clusters.length,
            sum: clusterMarkerSum,
            min: (_Math = Math).min.apply(_Math, (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_to_consumable_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(clusterMarkerCounts)),
            max: (_Math1 = Math).max.apply(_Math1, (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_to_consumable_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(clusterMarkerCounts))
        }
    };
};
var DefaultRenderer = /*#__PURE__*/ function() {
    "use strict";
    function DefaultRenderer() {
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_class_call_check$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(this, DefaultRenderer);
    }
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_create_class$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(DefaultRenderer, [
        {
            /**
   * The default render function for the library used by {@link MarkerClusterer}.
   *
   * Currently set to use the following:
   *
   * ```typescript
   * // change color if this cluster has more markers than the mean cluster
   * const color =
   *   count > Math.max(10, stats.clusters.markers.mean)
   *     ? "#ff0000"
   *     : "#0000ff";
   *
   * // create svg url with fill color
   * const svg = window.btoa(`
   * <svg fill="${color}" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 240">
   *   <circle cx="120" cy="120" opacity=".6" r="70" />
   *   <circle cx="120" cy="120" opacity=".3" r="90" />
   *   <circle cx="120" cy="120" opacity=".2" r="110" />
   *   <circle cx="120" cy="120" opacity=".1" r="130" />
   * </svg>`);
   *
   * // create marker using svg icon
   * return new google.maps.Marker({
   *   position,
   *   icon: {
   *     url: `data:image/svg+xml;base64,${svg}`,
   *     scaledSize: new google.maps.Size(45, 45),
   *   },
   *   label: {
   *     text: String(count),
   *     color: "rgba(255,255,255,0.9)",
   *     fontSize: "12px",
   *   },
   *   // adjust zIndex to be above other markers
   *   zIndex: 1000 + count,
   * });
   * ```
   */ key: "render",
            value: function render(_ref14, stats, map) {
                var count = _ref14.count, position = _ref14.position;
                // change color if this cluster has more markers than the mean cluster
                var color = count > Math.max(10, stats.clusters.markers.mean) ? "#ff0000" : "#0000ff";
                // create svg literal with fill color
                var svg = "<svg fill=\"".concat(color, "\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 240 240\" width=\"50\" height=\"50\">\n<circle cx=\"120\" cy=\"120\" opacity=\".6\" r=\"70\" />\n<circle cx=\"120\" cy=\"120\" opacity=\".3\" r=\"90\" />\n<circle cx=\"120\" cy=\"120\" opacity=\".2\" r=\"110\" />\n<text x=\"50%\" y=\"50%\" style=\"fill:#fff\" text-anchor=\"middle\" font-size=\"50\" dominant-baseline=\"middle\" font-family=\"roboto,arial,sans-serif\">").concat(count, "</text>\n</svg>");
                var title = "Cluster of ".concat(count, " markers"), // adjust zIndex to be above other markers
                zIndex = Number(google.maps.Marker.MAX_ZINDEX) + count;
                if (MarkerUtils.isAdvancedMarkerAvailable(map)) {
                    // create cluster SVG element
                    var parser = new DOMParser();
                    var svgEl = parser.parseFromString(svg, "image/svg+xml").documentElement;
                    svgEl.setAttribute("transform", "translate(0 25)");
                    var _clusterOptions = {
                        map: map,
                        position: position,
                        zIndex: zIndex,
                        title: title,
                        content: svgEl
                    };
                    return new google.maps.marker.AdvancedMarkerElement(_clusterOptions);
                }
                var clusterOptions = {
                    position: position,
                    zIndex: zIndex,
                    title: title,
                    icon: {
                        url: "data:image/svg+xml;base64,".concat(btoa(svg)),
                        anchor: new google.maps.Point(25, 25)
                    }
                };
                return new google.maps.Marker(clusterOptions);
            }
        }
    ]);
    return DefaultRenderer;
}();
/**
 * Copyright 2019 Google LLC. All Rights Reserved.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *      http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */ /**
 * Extends an object's prototype by another's.
 *
 * @param type1 The Type to be extended.
 * @param type2 The Type to extend with.
 * @ignore
 */ // eslint-disable-next-line @typescript-eslint/no-explicit-any
function extend(type1, type2) {
    /* istanbul ignore next */ // eslint-disable-next-line prefer-const
    for(var property in type2.prototype){
        type1.prototype[property] = type2.prototype[property];
    }
}
/**
 * @ignore
 */ var OverlayViewSafe = function OverlayViewSafe() {
    "use strict";
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_class_call_check$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(this, OverlayViewSafe);
    // MarkerClusterer implements google.maps.OverlayView interface. We use the
    // extend function to extend MarkerClusterer with google.maps.OverlayView
    // because it might not always be available when the code is defined so we
    // look for it at the last possible moment. If it doesn't exist now then
    // there is no point going ahead :)
    extend(OverlayViewSafe, google.maps.OverlayView);
};
/**
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *      http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */ var MarkerClustererEvents;
(function(MarkerClustererEvents) {
    MarkerClustererEvents["CLUSTERING_BEGIN"] = "clusteringbegin";
    MarkerClustererEvents["CLUSTERING_END"] = "clusteringend";
    MarkerClustererEvents["CLUSTER_CLICK"] = "click";
})(MarkerClustererEvents || (MarkerClustererEvents = {}));
var defaultOnClusterClickHandler = function(_, cluster, map) {
    map.fitBounds(cluster.bounds);
};
/**
 * MarkerClusterer creates and manages per-zoom-level clusters for large amounts
 * of markers. See {@link MarkerClustererOptions} for more details.
 *
 */ var MarkerClusterer = /*#__PURE__*/ function(OverlayViewSafe) {
    "use strict";
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_inherits$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(MarkerClusterer, OverlayViewSafe);
    function MarkerClusterer(_ref15) {
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_class_call_check$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(this, MarkerClusterer);
        var _this;
        var map = _ref15.map, _ref15_markers = _ref15.markers, markers = _ref15_markers === void 0 ? [] : _ref15_markers, _ref15_algorithmOptions = _ref15.algorithmOptions, algorithmOptions = _ref15_algorithmOptions === void 0 ? {} : _ref15_algorithmOptions, _ref15_algorithm = _ref15.algorithm, algorithm = _ref15_algorithm === void 0 ? new SuperClusterAlgorithm(algorithmOptions) : _ref15_algorithm, _ref15_renderer = _ref15.renderer, renderer = _ref15_renderer === void 0 ? new DefaultRenderer() : _ref15_renderer, _ref15_onClusterClick = _ref15.onClusterClick, onClusterClick = _ref15_onClusterClick === void 0 ? defaultOnClusterClickHandler : _ref15_onClusterClick;
        _this = (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_call_super$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(this, MarkerClusterer);
        _this.markers = (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_to_consumable_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(markers);
        _this.clusters = [];
        _this.algorithm = algorithm;
        _this.renderer = renderer;
        _this.onClusterClick = onClusterClick;
        if (map) {
            _this.setMap(map);
        }
        return _this;
    }
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_create_class$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(MarkerClusterer, [
        {
            key: "addMarker",
            value: function addMarker(marker, noDraw) {
                if (this.markers.includes(marker)) {
                    return;
                }
                this.markers.push(marker);
                if (!noDraw) {
                    this.render();
                }
            }
        },
        {
            key: "addMarkers",
            value: function addMarkers(markers, noDraw) {
                var _this = this;
                markers.forEach(function(marker) {
                    _this.addMarker(marker, true);
                });
                if (!noDraw) {
                    this.render();
                }
            }
        },
        {
            key: "removeMarker",
            value: function removeMarker(marker, noDraw) {
                var index = this.markers.indexOf(marker);
                if (index === -1) {
                    // Marker is not in our list of markers, so do nothing:
                    return false;
                }
                MarkerUtils.setMap(marker, null);
                this.markers.splice(index, 1); // Remove the marker from the list of managed markers
                if (!noDraw) {
                    this.render();
                }
                return true;
            }
        },
        {
            key: "removeMarkers",
            value: function removeMarkers(markers, noDraw) {
                var _this = this;
                var removed = false;
                markers.forEach(function(marker) {
                    removed = _this.removeMarker(marker, true) || removed;
                });
                if (removed && !noDraw) {
                    this.render();
                }
                return removed;
            }
        },
        {
            key: "clearMarkers",
            value: function clearMarkers(noDraw) {
                this.markers.length = 0;
                if (!noDraw) {
                    this.render();
                }
            }
        },
        {
            /**
   * Recalculates and draws all the marker clusters.
   */ key: "render",
            value: function render() {
                var map = this.getMap();
                if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_instanceof$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(map, google.maps.Map) && map.getProjection()) {
                    google.maps.event.trigger(this, MarkerClustererEvents.CLUSTERING_BEGIN, this);
                    var _this_algorithm_calculate = this.algorithm.calculate({
                        markers: this.markers,
                        map: map,
                        mapCanvasProjection: this.getProjection()
                    }), clusters = _this_algorithm_calculate.clusters, changed = _this_algorithm_calculate.changed;
                    // Allow algorithms to return flag on whether the clusters/markers have changed.
                    if (changed || changed == undefined) {
                        // Accumulate the markers of the clusters composed of a single marker.
                        // Those clusters directly use the marker.
                        // Clusters with more than one markers use a group marker generated by a renderer.
                        var singleMarker = new Set();
                        var _iteratorNormalCompletion = true, _didIteratorError = false, _iteratorError = undefined;
                        try {
                            for(var _iterator = clusters[Symbol.iterator](), _step; !(_iteratorNormalCompletion = (_step = _iterator.next()).done); _iteratorNormalCompletion = true){
                                var cluster = _step.value;
                                if (cluster.markers.length == 1) {
                                    singleMarker.add(cluster.markers[0]);
                                }
                            }
                        } catch (err) {
                            _didIteratorError = true;
                            _iteratorError = err;
                        } finally{
                            try {
                                if (!_iteratorNormalCompletion && _iterator["return"] != null) {
                                    _iterator["return"]();
                                }
                            } finally{
                                if (_didIteratorError) {
                                    throw _iteratorError;
                                }
                            }
                        }
                        var groupMarkers = [];
                        var _iteratorNormalCompletion1 = true, _didIteratorError1 = false, _iteratorError1 = undefined;
                        try {
                            // Iterate the clusters that are currently rendered.
                            for(var _iterator1 = this.clusters[Symbol.iterator](), _step1; !(_iteratorNormalCompletion1 = (_step1 = _iterator1.next()).done); _iteratorNormalCompletion1 = true){
                                var _cluster2 = _step1.value;
                                if (_cluster2.marker == null) {
                                    continue;
                                }
                                if (_cluster2.markers.length == 1) {
                                    if (!singleMarker.has(_cluster2.marker)) {
                                        // The marker:
                                        // - was previously rendered because it is from a cluster with 1 marker,
                                        // - should no more be rendered as it is not in singleMarker.
                                        MarkerUtils.setMap(_cluster2.marker, null);
                                    }
                                } else {
                                    // Delay the removal of old group markers to avoid flickering.
                                    groupMarkers.push(_cluster2.marker);
                                }
                            }
                        } catch (err) {
                            _didIteratorError1 = true;
                            _iteratorError1 = err;
                        } finally{
                            try {
                                if (!_iteratorNormalCompletion1 && _iterator1["return"] != null) {
                                    _iterator1["return"]();
                                }
                            } finally{
                                if (_didIteratorError1) {
                                    throw _iteratorError1;
                                }
                            }
                        }
                        this.clusters = clusters;
                        this.renderClusters();
                        // Delayed removal of the markers of the former groups.
                        requestAnimationFrame(function() {
                            return groupMarkers.forEach(function(marker) {
                                return MarkerUtils.setMap(marker, null);
                            });
                        });
                    }
                    google.maps.event.trigger(this, MarkerClustererEvents.CLUSTERING_END, this);
                }
            }
        },
        {
            key: "onAdd",
            value: function onAdd() {
                this.idleListener = this.getMap().addListener("idle", this.render.bind(this));
                this.render();
            }
        },
        {
            key: "onRemove",
            value: function onRemove() {
                google.maps.event.removeListener(this.idleListener);
                this.reset();
            }
        },
        {
            key: "reset",
            value: function reset() {
                this.markers.forEach(function(marker) {
                    return MarkerUtils.setMap(marker, null);
                });
                this.clusters.forEach(function(cluster) {
                    return cluster["delete"]();
                });
                this.clusters = [];
            }
        },
        {
            key: "renderClusters",
            value: function renderClusters() {
                var _this = this;
                // Generate stats to pass to renderers.
                var stats = new ClusterStats(this.markers, this.clusters);
                var map = this.getMap();
                this.clusters.forEach(function(cluster) {
                    if (cluster.markers.length === 1) {
                        cluster.marker = cluster.markers[0];
                    } else {
                        // Generate the marker to represent the group.
                        cluster.marker = _this.renderer.render(cluster, stats, map);
                        // Make sure all individual markers are removed from the map.
                        cluster.markers.forEach(function(marker) {
                            return MarkerUtils.setMap(marker, null);
                        });
                        if (_this.onClusterClick) {
                            cluster.marker.addListener("click", /* istanbul ignore next */ function(event) {
                                google.maps.event.trigger(_this, MarkerClustererEvents.CLUSTER_CLICK, cluster);
                                _this.onClusterClick(event, cluster, map);
                            });
                        }
                    }
                    MarkerUtils.setMap(cluster.marker, map);
                });
            }
        }
    ]);
    return MarkerClusterer;
}(OverlayViewSafe);
var index_esm = /*#__PURE__*/ Object.freeze({
    __proto__: null,
    AbstractAlgorithm: AbstractAlgorithm,
    AbstractViewportAlgorithm: AbstractViewportAlgorithm,
    Cluster: Cluster,
    ClusterStats: ClusterStats,
    DefaultRenderer: DefaultRenderer,
    GridAlgorithm: GridAlgorithm,
    MarkerClusterer: MarkerClusterer,
    get MarkerClustererEvents () {
        return MarkerClustererEvents;
    },
    MarkerUtils: MarkerUtils,
    NoopAlgorithm: NoopAlgorithm,
    SuperClusterAlgorithm: SuperClusterAlgorithm,
    SuperClusterViewportAlgorithm: SuperClusterViewportAlgorithm,
    defaultOnClusterClickHandler: defaultOnClusterClickHandler,
    distanceBetweenPoints: distanceBetweenPoints,
    extendBoundsToPaddedViewport: extendBoundsToPaddedViewport,
    extendPixelBounds: extendPixelBounds,
    filterMarkersToPaddedViewport: filterMarkersToPaddedViewport,
    getPaddedViewport: getPaddedViewport,
    noop: noop$1,
    pixelBoundsToLatLngBounds: pixelBoundsToLatLngBounds
});
function ownKeys$a(e, r) {
    var t = Object.keys(e);
    if (Object.getOwnPropertySymbols) {
        var o = Object.getOwnPropertySymbols(e);
        r && (o = o.filter(function(r) {
            return Object.getOwnPropertyDescriptor(e, r).enumerable;
        })), t.push.apply(t, o);
    }
    return t;
}
function _objectSpread$a(e) {
    for(var r = 1; r < arguments.length; r++){
        var t = null != arguments[r] ? arguments[r] : {};
        r % 2 ? ownKeys$a(Object(t), !0).forEach(function(r) {
            _defineProperty(e, r, t[r]);
        }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys$a(Object(t)).forEach(function(r) {
            Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r));
        });
    }
    return e;
}
function useGoogleMarkerClusterer(options) {
    var map = useGoogleMap();
    var _useState = (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_sliced_to_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null), 2), markerClusterer = _useState[0], setMarkerClusterer = _useState[1];
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "useGoogleMarkerClusterer.useEffect": function() {
            if (map && markerClusterer === null) {
                var markerCluster = new MarkerClusterer(_objectSpread$a(_objectSpread$a({}, options), {}, {
                    map: map
                }));
                setMarkerClusterer(markerCluster);
            }
        }
    }["useGoogleMarkerClusterer.useEffect"], [
        map
    ]);
    return markerClusterer;
}
/** Wrapper around [@googlemaps/markerclusterer](https://github.com/googlemaps/js-markerclusterer)
 *
 * Accepts {@link  MarkerClustererOptionsSubset} which is a subset of  {@link MarkerClustererOptions}
 */ function GoogleMarkerClusterer(_ref) {
    var children = _ref.children, options = _ref.options;
    var markerClusterer = useGoogleMarkerClusterer(options);
    return markerClusterer !== null ? children(markerClusterer) : null;
}
var GoogleMarkerClusterer$1 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["memo"])(GoogleMarkerClusterer);
var eventMap$c = {
    onCloseClick: 'closeclick',
    onContentChanged: 'content_changed',
    onDomReady: 'domready',
    onPositionChanged: 'position_changed',
    onZindexChanged: 'zindex_changed'
};
var updaterMap$c = {
    options: function options(instance, _options) {
        instance.setOptions(_options);
    },
    position: function position(instance, _position1) {
        instance.setPosition(_position1);
    },
    zIndex: function zIndex(instance, _zIndex) {
        instance.setZIndex(_zIndex);
    }
};
function InfoWindowFunctional(_ref) {
    var children = _ref.children, anchor = _ref.anchor, options = _ref.options, position = _ref.position, zIndex = _ref.zIndex, onCloseClick = _ref.onCloseClick, onDomReady = _ref.onDomReady, onContentChanged = _ref.onContentChanged, onPositionChanged = _ref.onPositionChanged, onZindexChanged = _ref.onZindexChanged, onLoad = _ref.onLoad, onUnmount = _ref.onUnmount;
    var map = (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useContext"])(MapContext);
    var _useState = (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_sliced_to_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null), 2), instance = _useState[0], setInstance = _useState[1];
    var _useState1 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_sliced_to_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null), 2), closeclickListener = _useState1[0], setCloseClickListener = _useState1[1];
    var _useState2 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_sliced_to_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null), 2), domreadyclickListener = _useState2[0], setDomReadyClickListener = _useState2[1];
    var _useState3 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_sliced_to_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null), 2), contentchangedclickListener = _useState3[0], setContentChangedClickListener = _useState3[1];
    var _useState4 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_sliced_to_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null), 2), positionchangedclickListener = _useState4[0], setPositionChangedClickListener = _useState4[1];
    var _useState5 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_sliced_to_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null), 2), zindexchangedclickListener = _useState5[0], setZindexChangedClickListener = _useState5[1];
    var containerElementRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    // Order does matter
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "InfoWindowFunctional.useEffect": function() {
            if (instance !== null) {
                instance.close();
                if (anchor) {
                    instance.open(map, anchor);
                } else if (instance.getPosition()) {
                    instance.open(map);
                }
            }
        }
    }["InfoWindowFunctional.useEffect"], [
        map,
        instance,
        anchor
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "InfoWindowFunctional.useEffect": function() {
            if (options && instance !== null) {
                instance.setOptions(options);
            }
        }
    }["InfoWindowFunctional.useEffect"], [
        instance,
        options
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "InfoWindowFunctional.useEffect": function() {
            if (position && instance !== null) {
                instance.setPosition(position);
            }
        }
    }["InfoWindowFunctional.useEffect"], [
        position
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "InfoWindowFunctional.useEffect": function() {
            if (typeof zIndex === 'number' && instance !== null) {
                instance.setZIndex(zIndex);
            }
        }
    }["InfoWindowFunctional.useEffect"], [
        zIndex
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "InfoWindowFunctional.useEffect": function() {
            if (instance && onCloseClick) {
                if (closeclickListener !== null) {
                    google.maps.event.removeListener(closeclickListener);
                }
                setCloseClickListener(google.maps.event.addListener(instance, 'closeclick', onCloseClick));
            }
        }
    }["InfoWindowFunctional.useEffect"], [
        onCloseClick
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "InfoWindowFunctional.useEffect": function() {
            if (instance && onDomReady) {
                if (domreadyclickListener !== null) {
                    google.maps.event.removeListener(domreadyclickListener);
                }
                setDomReadyClickListener(google.maps.event.addListener(instance, 'domready', onDomReady));
            }
        }
    }["InfoWindowFunctional.useEffect"], [
        onDomReady
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "InfoWindowFunctional.useEffect": function() {
            if (instance && onContentChanged) {
                if (contentchangedclickListener !== null) {
                    google.maps.event.removeListener(contentchangedclickListener);
                }
                setContentChangedClickListener(google.maps.event.addListener(instance, 'content_changed', onContentChanged));
            }
        }
    }["InfoWindowFunctional.useEffect"], [
        onContentChanged
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "InfoWindowFunctional.useEffect": function() {
            if (instance && onPositionChanged) {
                if (positionchangedclickListener !== null) {
                    google.maps.event.removeListener(positionchangedclickListener);
                }
                setPositionChangedClickListener(google.maps.event.addListener(instance, 'position_changed', onPositionChanged));
            }
        }
    }["InfoWindowFunctional.useEffect"], [
        onPositionChanged
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "InfoWindowFunctional.useEffect": function() {
            if (instance && onZindexChanged) {
                if (zindexchangedclickListener !== null) {
                    google.maps.event.removeListener(zindexchangedclickListener);
                }
                setZindexChangedClickListener(google.maps.event.addListener(instance, 'zindex_changed', onZindexChanged));
            }
        }
    }["InfoWindowFunctional.useEffect"], [
        onZindexChanged
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "InfoWindowFunctional.useEffect": function() {
            var infoWindow = new google.maps.InfoWindow(options);
            setInstance(infoWindow);
            containerElementRef.current = document.createElement('div');
            if (onCloseClick) {
                setCloseClickListener(google.maps.event.addListener(infoWindow, 'closeclick', onCloseClick));
            }
            if (onDomReady) {
                setDomReadyClickListener(google.maps.event.addListener(infoWindow, 'domready', onDomReady));
            }
            if (onContentChanged) {
                setContentChangedClickListener(google.maps.event.addListener(infoWindow, 'content_changed', onContentChanged));
            }
            if (onPositionChanged) {
                setPositionChangedClickListener(google.maps.event.addListener(infoWindow, 'position_changed', onPositionChanged));
            }
            if (onZindexChanged) {
                setZindexChangedClickListener(google.maps.event.addListener(infoWindow, 'zindex_changed', onZindexChanged));
            }
            infoWindow.setContent(containerElementRef.current);
            if (position) {
                infoWindow.setPosition(position);
            }
            if (zIndex) {
                infoWindow.setZIndex(zIndex);
            }
            if (anchor) {
                infoWindow.open(map, anchor);
            } else if (infoWindow.getPosition()) {
                infoWindow.open(map);
            } else {
                invariant(false, "You must provide either an anchor (typically render it inside a <Marker>) or a position props for <InfoWindow>.");
            }
            if (onLoad) {
                onLoad(infoWindow);
            }
            return ({
                "InfoWindowFunctional.useEffect": function() {
                    if (closeclickListener) {
                        google.maps.event.removeListener(closeclickListener);
                    }
                    if (contentchangedclickListener) {
                        google.maps.event.removeListener(contentchangedclickListener);
                    }
                    if (domreadyclickListener) {
                        google.maps.event.removeListener(domreadyclickListener);
                    }
                    if (positionchangedclickListener) {
                        google.maps.event.removeListener(positionchangedclickListener);
                    }
                    if (zindexchangedclickListener) {
                        google.maps.event.removeListener(zindexchangedclickListener);
                    }
                    if (onUnmount) {
                        onUnmount(infoWindow);
                    }
                    infoWindow.close();
                }
            })["InfoWindowFunctional.useEffect"];
        }
    }["InfoWindowFunctional.useEffect"], []);
    return containerElementRef.current ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2d$dom$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createPortal"])(__TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Children"].only(children), containerElementRef.current) : null;
}
var InfoWindowF = (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["memo"])(InfoWindowFunctional);
var InfoWindow = /*#__PURE__*/ function(PureComponent) {
    "use strict";
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_inherits$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(InfoWindow, PureComponent);
    function InfoWindow() {
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_class_call_check$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(this, InfoWindow);
        var _this;
        _this = (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_call_super$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(this, InfoWindow, arguments);
        _defineProperty(_this, "registeredEvents", []);
        _defineProperty(_this, "containerElement", null);
        _defineProperty(_this, "state", {
            infoWindow: null
        });
        _defineProperty(_this, "open", function(infoWindow, anchor) {
            if (anchor) {
                infoWindow.open(_this.context, anchor);
            } else if (infoWindow.getPosition()) {
                infoWindow.open(_this.context);
            } else {
                invariant(false, "You must provide either an anchor (typically render it inside a <Marker>) or a position props for <InfoWindow>.");
            }
        });
        _defineProperty(_this, "setInfoWindowCallback", function() {
            if (_this.state.infoWindow !== null && _this.containerElement !== null) {
                _this.state.infoWindow.setContent(_this.containerElement);
                _this.open(_this.state.infoWindow, _this.props.anchor);
                if (_this.props.onLoad) {
                    _this.props.onLoad(_this.state.infoWindow);
                }
            }
        });
        return _this;
    }
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_create_class$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(InfoWindow, [
        {
            key: "componentDidMount",
            value: function componentDidMount() {
                var infoWindow = new google.maps.InfoWindow(this.props.options);
                this.containerElement = document.createElement('div');
                this.registeredEvents = applyUpdatersToPropsAndRegisterEvents({
                    updaterMap: updaterMap$c,
                    eventMap: eventMap$c,
                    prevProps: {},
                    nextProps: this.props,
                    instance: infoWindow
                });
                this.setState(function() {
                    return {
                        infoWindow: infoWindow
                    };
                }, this.setInfoWindowCallback);
            }
        },
        {
            key: "componentDidUpdate",
            value: function componentDidUpdate(prevProps) {
                if (this.state.infoWindow !== null) {
                    unregisterEvents(this.registeredEvents);
                    this.registeredEvents = applyUpdatersToPropsAndRegisterEvents({
                        updaterMap: updaterMap$c,
                        eventMap: eventMap$c,
                        prevProps: prevProps,
                        nextProps: this.props,
                        instance: this.state.infoWindow
                    });
                }
            }
        },
        {
            key: "componentWillUnmount",
            value: function componentWillUnmount() {
                if (this.state.infoWindow !== null) {
                    unregisterEvents(this.registeredEvents);
                    if (this.props.onUnmount) {
                        this.props.onUnmount(this.state.infoWindow);
                    }
                    this.state.infoWindow.close();
                }
            }
        },
        {
            key: "render",
            value: function render() {
                return this.containerElement ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2d$dom$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createPortal"])(__TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Children"].only(this.props.children), this.containerElement) : null;
            }
        }
    ]);
    return InfoWindow;
}(__TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["PureComponent"]);
_defineProperty(InfoWindow, "contextType", MapContext);
function ownKeys$9(e, r) {
    var t = Object.keys(e);
    if (Object.getOwnPropertySymbols) {
        var o = Object.getOwnPropertySymbols(e);
        r && (o = o.filter(function(r) {
            return Object.getOwnPropertyDescriptor(e, r).enumerable;
        })), t.push.apply(t, o);
    }
    return t;
}
function _objectSpread$9(e) {
    for(var r = 1; r < arguments.length; r++){
        var t = null != arguments[r] ? arguments[r] : {};
        r % 2 ? ownKeys$9(Object(t), !0).forEach(function(r) {
            _defineProperty(e, r, t[r]);
        }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys$9(Object(t)).forEach(function(r) {
            Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r));
        });
    }
    return e;
}
var eventMap$b = {
    onClick: 'click',
    onDblClick: 'dblclick',
    onDrag: 'drag',
    onDragEnd: 'dragend',
    onDragStart: 'dragstart',
    onMouseDown: 'mousedown',
    onMouseMove: 'mousemove',
    onMouseOut: 'mouseout',
    onMouseOver: 'mouseover',
    onMouseUp: 'mouseup',
    onRightClick: 'rightclick'
};
var updaterMap$b = {
    draggable: function draggable(instance, _draggable) {
        instance.setDraggable(_draggable);
    },
    editable: function editable(instance, _editable) {
        instance.setEditable(_editable);
    },
    map: function map(instance, _map) {
        instance.setMap(_map);
    },
    options: function options(instance, _options) {
        instance.setOptions(_options);
    },
    path: function path(instance, _path) {
        instance.setPath(_path);
    },
    visible: function visible(instance, _visible) {
        instance.setVisible(_visible);
    }
};
var defaultOptions$1 = {};
function PolylineFunctional(_ref) {
    var options = _ref.options, draggable = _ref.draggable, editable = _ref.editable, visible = _ref.visible, path = _ref.path, onDblClick = _ref.onDblClick, onDragEnd = _ref.onDragEnd, onDragStart = _ref.onDragStart, onMouseDown = _ref.onMouseDown, onMouseMove = _ref.onMouseMove, onMouseOut = _ref.onMouseOut, onMouseOver = _ref.onMouseOver, onMouseUp = _ref.onMouseUp, onRightClick = _ref.onRightClick, onClick = _ref.onClick, onDrag = _ref.onDrag, onLoad = _ref.onLoad, onUnmount = _ref.onUnmount;
    var map = (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useContext"])(MapContext);
    var _useState = (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_sliced_to_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null), 2), instance = _useState[0], setInstance = _useState[1];
    var _useState1 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_sliced_to_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null), 2), dblclickListener = _useState1[0], setDblclickListener = _useState1[1];
    var _useState2 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_sliced_to_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null), 2), dragendListener = _useState2[0], setDragendListener = _useState2[1];
    var _useState3 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_sliced_to_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null), 2), dragstartListener = _useState3[0], setDragstartListener = _useState3[1];
    var _useState4 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_sliced_to_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null), 2), mousedownListener = _useState4[0], setMousedownListener = _useState4[1];
    var _useState5 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_sliced_to_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null), 2), mousemoveListener = _useState5[0], setMousemoveListener = _useState5[1];
    var _useState6 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_sliced_to_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null), 2), mouseoutListener = _useState6[0], setMouseoutListener = _useState6[1];
    var _useState7 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_sliced_to_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null), 2), mouseoverListener = _useState7[0], setMouseoverListener = _useState7[1];
    var _useState8 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_sliced_to_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null), 2), mouseupListener = _useState8[0], setMouseupListener = _useState8[1];
    var _useState9 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_sliced_to_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null), 2), rightclickListener = _useState9[0], setRightclickListener = _useState9[1];
    var _useState10 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_sliced_to_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null), 2), clickListener = _useState10[0], setClickListener = _useState10[1];
    var _useState11 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_sliced_to_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null), 2), dragListener = _useState11[0], setDragListener = _useState11[1];
    // Order does matter
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "PolylineFunctional.useEffect": function() {
            if (instance !== null) {
                instance.setMap(map);
            }
        }
    }["PolylineFunctional.useEffect"], [
        map
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "PolylineFunctional.useEffect": function() {
            if (typeof options !== 'undefined' && instance !== null) {
                instance.setOptions(options);
            }
        }
    }["PolylineFunctional.useEffect"], [
        instance,
        options
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "PolylineFunctional.useEffect": function() {
            if (typeof draggable !== 'undefined' && instance !== null) {
                instance.setDraggable(draggable);
            }
        }
    }["PolylineFunctional.useEffect"], [
        instance,
        draggable
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "PolylineFunctional.useEffect": function() {
            if (typeof editable !== 'undefined' && instance !== null) {
                instance.setEditable(editable);
            }
        }
    }["PolylineFunctional.useEffect"], [
        instance,
        editable
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "PolylineFunctional.useEffect": function() {
            if (typeof visible !== 'undefined' && instance !== null) {
                instance.setVisible(visible);
            }
        }
    }["PolylineFunctional.useEffect"], [
        instance,
        visible
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "PolylineFunctional.useEffect": function() {
            if (typeof path !== 'undefined' && instance !== null) {
                instance.setPath(path);
            }
        }
    }["PolylineFunctional.useEffect"], [
        instance,
        path
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "PolylineFunctional.useEffect": function() {
            if (instance && onDblClick) {
                if (dblclickListener !== null) {
                    google.maps.event.removeListener(dblclickListener);
                }
                setDblclickListener(google.maps.event.addListener(instance, 'dblclick', onDblClick));
            }
        }
    }["PolylineFunctional.useEffect"], [
        onDblClick
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "PolylineFunctional.useEffect": function() {
            if (instance && onDragEnd) {
                if (dragendListener !== null) {
                    google.maps.event.removeListener(dragendListener);
                }
                setDragendListener(google.maps.event.addListener(instance, 'dragend', onDragEnd));
            }
        }
    }["PolylineFunctional.useEffect"], [
        onDragEnd
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "PolylineFunctional.useEffect": function() {
            if (instance && onDragStart) {
                if (dragstartListener !== null) {
                    google.maps.event.removeListener(dragstartListener);
                }
                setDragstartListener(google.maps.event.addListener(instance, 'dragstart', onDragStart));
            }
        }
    }["PolylineFunctional.useEffect"], [
        onDragStart
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "PolylineFunctional.useEffect": function() {
            if (instance && onMouseDown) {
                if (mousedownListener !== null) {
                    google.maps.event.removeListener(mousedownListener);
                }
                setMousedownListener(google.maps.event.addListener(instance, 'mousedown', onMouseDown));
            }
        }
    }["PolylineFunctional.useEffect"], [
        onMouseDown
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "PolylineFunctional.useEffect": function() {
            if (instance && onMouseMove) {
                if (mousemoveListener !== null) {
                    google.maps.event.removeListener(mousemoveListener);
                }
                setMousemoveListener(google.maps.event.addListener(instance, 'mousemove', onMouseMove));
            }
        }
    }["PolylineFunctional.useEffect"], [
        onMouseMove
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "PolylineFunctional.useEffect": function() {
            if (instance && onMouseOut) {
                if (mouseoutListener !== null) {
                    google.maps.event.removeListener(mouseoutListener);
                }
                setMouseoutListener(google.maps.event.addListener(instance, 'mouseout', onMouseOut));
            }
        }
    }["PolylineFunctional.useEffect"], [
        onMouseOut
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "PolylineFunctional.useEffect": function() {
            if (instance && onMouseOver) {
                if (mouseoverListener !== null) {
                    google.maps.event.removeListener(mouseoverListener);
                }
                setMouseoverListener(google.maps.event.addListener(instance, 'mouseover', onMouseOver));
            }
        }
    }["PolylineFunctional.useEffect"], [
        onMouseOver
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "PolylineFunctional.useEffect": function() {
            if (instance && onMouseUp) {
                if (mouseupListener !== null) {
                    google.maps.event.removeListener(mouseupListener);
                }
                setMouseupListener(google.maps.event.addListener(instance, 'mouseup', onMouseUp));
            }
        }
    }["PolylineFunctional.useEffect"], [
        onMouseUp
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "PolylineFunctional.useEffect": function() {
            if (instance && onRightClick) {
                if (rightclickListener !== null) {
                    google.maps.event.removeListener(rightclickListener);
                }
                setRightclickListener(google.maps.event.addListener(instance, 'rightclick', onRightClick));
            }
        }
    }["PolylineFunctional.useEffect"], [
        onRightClick
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "PolylineFunctional.useEffect": function() {
            if (instance && onClick) {
                if (clickListener !== null) {
                    google.maps.event.removeListener(clickListener);
                }
                setClickListener(google.maps.event.addListener(instance, 'click', onClick));
            }
        }
    }["PolylineFunctional.useEffect"], [
        onClick
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "PolylineFunctional.useEffect": function() {
            if (instance && onDrag) {
                if (dragListener !== null) {
                    google.maps.event.removeListener(dragListener);
                }
                setDragListener(google.maps.event.addListener(instance, 'drag', onDrag));
            }
        }
    }["PolylineFunctional.useEffect"], [
        onDrag
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "PolylineFunctional.useEffect": function() {
            var polyline = new google.maps.Polyline(_objectSpread$9(_objectSpread$9({}, options || defaultOptions$1), {}, {
                map: map
            }));
            if (path) {
                polyline.setPath(path);
            }
            if (typeof visible !== 'undefined') {
                polyline.setVisible(visible);
            }
            if (typeof editable !== 'undefined') {
                polyline.setEditable(editable);
            }
            if (typeof draggable !== 'undefined') {
                polyline.setDraggable(draggable);
            }
            if (onDblClick) {
                setDblclickListener(google.maps.event.addListener(polyline, 'dblclick', onDblClick));
            }
            if (onDragEnd) {
                setDragendListener(google.maps.event.addListener(polyline, 'dragend', onDragEnd));
            }
            if (onDragStart) {
                setDragstartListener(google.maps.event.addListener(polyline, 'dragstart', onDragStart));
            }
            if (onMouseDown) {
                setMousedownListener(google.maps.event.addListener(polyline, 'mousedown', onMouseDown));
            }
            if (onMouseMove) {
                setMousemoveListener(google.maps.event.addListener(polyline, 'mousemove', onMouseMove));
            }
            if (onMouseOut) {
                setMouseoutListener(google.maps.event.addListener(polyline, 'mouseout', onMouseOut));
            }
            if (onMouseOver) {
                setMouseoverListener(google.maps.event.addListener(polyline, 'mouseover', onMouseOver));
            }
            if (onMouseUp) {
                setMouseupListener(google.maps.event.addListener(polyline, 'mouseup', onMouseUp));
            }
            if (onRightClick) {
                setRightclickListener(google.maps.event.addListener(polyline, 'rightclick', onRightClick));
            }
            if (onClick) {
                setClickListener(google.maps.event.addListener(polyline, 'click', onClick));
            }
            if (onDrag) {
                setDragListener(google.maps.event.addListener(polyline, 'drag', onDrag));
            }
            setInstance(polyline);
            if (onLoad) {
                onLoad(polyline);
            }
            return ({
                "PolylineFunctional.useEffect": function() {
                    if (dblclickListener !== null) {
                        google.maps.event.removeListener(dblclickListener);
                    }
                    if (dragendListener !== null) {
                        google.maps.event.removeListener(dragendListener);
                    }
                    if (dragstartListener !== null) {
                        google.maps.event.removeListener(dragstartListener);
                    }
                    if (mousedownListener !== null) {
                        google.maps.event.removeListener(mousedownListener);
                    }
                    if (mousemoveListener !== null) {
                        google.maps.event.removeListener(mousemoveListener);
                    }
                    if (mouseoutListener !== null) {
                        google.maps.event.removeListener(mouseoutListener);
                    }
                    if (mouseoverListener !== null) {
                        google.maps.event.removeListener(mouseoverListener);
                    }
                    if (mouseupListener !== null) {
                        google.maps.event.removeListener(mouseupListener);
                    }
                    if (rightclickListener !== null) {
                        google.maps.event.removeListener(rightclickListener);
                    }
                    if (clickListener !== null) {
                        google.maps.event.removeListener(clickListener);
                    }
                    if (onUnmount) {
                        onUnmount(polyline);
                    }
                    polyline.setMap(null);
                }
            })["PolylineFunctional.useEffect"];
        }
    }["PolylineFunctional.useEffect"], []);
    return null;
}
var PolylineF = (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["memo"])(PolylineFunctional);
var Polyline = /*#__PURE__*/ function(PureComponent) {
    "use strict";
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_inherits$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(Polyline, PureComponent);
    function Polyline() {
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_class_call_check$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(this, Polyline);
        var _this;
        _this = (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_call_super$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(this, Polyline, arguments);
        _defineProperty(_this, "registeredEvents", []);
        _defineProperty(_this, "state", {
            polyline: null
        });
        _defineProperty(_this, "setPolylineCallback", function() {
            if (_this.state.polyline !== null && _this.props.onLoad) {
                _this.props.onLoad(_this.state.polyline);
            }
        });
        return _this;
    }
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_create_class$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(Polyline, [
        {
            key: "componentDidMount",
            value: function componentDidMount() {
                var polyline = new google.maps.Polyline(_objectSpread$9(_objectSpread$9({}, this.props.options), {}, {
                    map: this.context
                }));
                this.registeredEvents = applyUpdatersToPropsAndRegisterEvents({
                    updaterMap: updaterMap$b,
                    eventMap: eventMap$b,
                    prevProps: {},
                    nextProps: this.props,
                    instance: polyline
                });
                this.setState(function setPolyline() {
                    return {
                        polyline: polyline
                    };
                }, this.setPolylineCallback);
            }
        },
        {
            key: "componentDidUpdate",
            value: function componentDidUpdate(prevProps) {
                if (this.state.polyline !== null) {
                    unregisterEvents(this.registeredEvents);
                    this.registeredEvents = applyUpdatersToPropsAndRegisterEvents({
                        updaterMap: updaterMap$b,
                        eventMap: eventMap$b,
                        prevProps: prevProps,
                        nextProps: this.props,
                        instance: this.state.polyline
                    });
                }
            }
        },
        {
            key: "componentWillUnmount",
            value: function componentWillUnmount() {
                if (this.state.polyline === null) {
                    return;
                }
                if (this.props.onUnmount) {
                    this.props.onUnmount(this.state.polyline);
                }
                unregisterEvents(this.registeredEvents);
                this.state.polyline.setMap(null);
            }
        },
        {
            key: "render",
            value: function render() {
                return null;
            }
        }
    ]);
    return Polyline;
}(__TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["PureComponent"]);
_defineProperty(Polyline, "contextType", MapContext);
function ownKeys$8(e, r) {
    var t = Object.keys(e);
    if (Object.getOwnPropertySymbols) {
        var o = Object.getOwnPropertySymbols(e);
        r && (o = o.filter(function(r) {
            return Object.getOwnPropertyDescriptor(e, r).enumerable;
        })), t.push.apply(t, o);
    }
    return t;
}
function _objectSpread$8(e) {
    for(var r = 1; r < arguments.length; r++){
        var t = null != arguments[r] ? arguments[r] : {};
        r % 2 ? ownKeys$8(Object(t), !0).forEach(function(r) {
            _defineProperty(e, r, t[r]);
        }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys$8(Object(t)).forEach(function(r) {
            Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r));
        });
    }
    return e;
}
var eventMap$a = {
    onClick: 'click',
    onDblClick: 'dblclick',
    onDrag: 'drag',
    onDragEnd: 'dragend',
    onDragStart: 'dragstart',
    onMouseDown: 'mousedown',
    onMouseMove: 'mousemove',
    onMouseOut: 'mouseout',
    onMouseOver: 'mouseover',
    onMouseUp: 'mouseup',
    onRightClick: 'rightclick'
};
var updaterMap$a = {
    draggable: function draggable(instance, _draggable) {
        instance.setDraggable(_draggable);
    },
    editable: function editable(instance, _editable) {
        instance.setEditable(_editable);
    },
    map: function map(instance, _map) {
        instance.setMap(_map);
    },
    options: function options(instance, _options) {
        instance.setOptions(_options);
    },
    path: function path(instance, _path) {
        instance.setPath(_path);
    },
    paths: function paths(instance, _paths) {
        instance.setPaths(_paths);
    },
    visible: function visible(instance, _visible) {
        instance.setVisible(_visible);
    }
};
function PolygonFunctional(_ref) {
    var options = _ref.options, draggable = _ref.draggable, editable = _ref.editable, visible = _ref.visible, path = _ref.path, paths = _ref.paths, onDblClick = _ref.onDblClick, onDragEnd = _ref.onDragEnd, onDragStart = _ref.onDragStart, onMouseDown = _ref.onMouseDown, onMouseMove = _ref.onMouseMove, onMouseOut = _ref.onMouseOut, onMouseOver = _ref.onMouseOver, onMouseUp = _ref.onMouseUp, onRightClick = _ref.onRightClick, onClick = _ref.onClick, onDrag = _ref.onDrag, onLoad = _ref.onLoad, onUnmount = _ref.onUnmount, onEdit = _ref.onEdit;
    var map = (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useContext"])(MapContext);
    var _useState = (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_sliced_to_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null), 2), instance = _useState[0], setInstance = _useState[1];
    var _useState1 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_sliced_to_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null), 2), dblclickListener = _useState1[0], setDblclickListener = _useState1[1];
    var _useState2 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_sliced_to_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null), 2), dragendListener = _useState2[0], setDragendListener = _useState2[1];
    var _useState3 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_sliced_to_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null), 2), dragstartListener = _useState3[0], setDragstartListener = _useState3[1];
    var _useState4 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_sliced_to_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null), 2), mousedownListener = _useState4[0], setMousedownListener = _useState4[1];
    var _useState5 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_sliced_to_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null), 2), mousemoveListener = _useState5[0], setMousemoveListener = _useState5[1];
    var _useState6 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_sliced_to_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null), 2), mouseoutListener = _useState6[0], setMouseoutListener = _useState6[1];
    var _useState7 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_sliced_to_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null), 2), mouseoverListener = _useState7[0], setMouseoverListener = _useState7[1];
    var _useState8 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_sliced_to_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null), 2), mouseupListener = _useState8[0], setMouseupListener = _useState8[1];
    var _useState9 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_sliced_to_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null), 2), rightclickListener = _useState9[0], setRightclickListener = _useState9[1];
    var _useState10 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_sliced_to_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null), 2), clickListener = _useState10[0], setClickListener = _useState10[1];
    var _useState11 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_sliced_to_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null), 2), dragListener = _useState11[0], setDragListener = _useState11[1];
    // Order does matter
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "PolygonFunctional.useEffect": function() {
            if (instance !== null) {
                instance.setMap(map);
            }
        }
    }["PolygonFunctional.useEffect"], [
        map
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "PolygonFunctional.useEffect": function() {
            if (typeof options !== 'undefined' && instance !== null) {
                instance.setOptions(options);
            }
        }
    }["PolygonFunctional.useEffect"], [
        instance,
        options
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "PolygonFunctional.useEffect": function() {
            if (typeof draggable !== 'undefined' && instance !== null) {
                instance.setDraggable(draggable);
            }
        }
    }["PolygonFunctional.useEffect"], [
        instance,
        draggable
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "PolygonFunctional.useEffect": function() {
            if (typeof editable !== 'undefined' && instance !== null) {
                instance.setEditable(editable);
            }
        }
    }["PolygonFunctional.useEffect"], [
        instance,
        editable
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "PolygonFunctional.useEffect": function() {
            if (typeof visible !== 'undefined' && instance !== null) {
                instance.setVisible(visible);
            }
        }
    }["PolygonFunctional.useEffect"], [
        instance,
        visible
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "PolygonFunctional.useEffect": function() {
            if (typeof path !== 'undefined' && instance !== null) {
                instance.setPath(path);
            }
        }
    }["PolygonFunctional.useEffect"], [
        instance,
        path
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "PolygonFunctional.useEffect": function() {
            if (typeof paths !== 'undefined' && instance !== null) {
                instance.setPaths(paths);
            }
        }
    }["PolygonFunctional.useEffect"], [
        instance,
        paths
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "PolygonFunctional.useEffect": function() {
            if (instance && typeof onDblClick === 'function') {
                if (dblclickListener !== null) {
                    google.maps.event.removeListener(dblclickListener);
                }
                setDblclickListener(google.maps.event.addListener(instance, 'dblclick', onDblClick));
            }
        }
    }["PolygonFunctional.useEffect"], [
        onDblClick
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "PolygonFunctional.useEffect": function() {
            if (!instance) {
                return;
            }
            google.maps.event.addListener(instance.getPath(), 'insert_at', {
                "PolygonFunctional.useEffect": function() {
                    onEdit === null || onEdit === void 0 || onEdit(instance);
                }
            }["PolygonFunctional.useEffect"]);
            google.maps.event.addListener(instance.getPath(), 'set_at', {
                "PolygonFunctional.useEffect": function() {
                    onEdit === null || onEdit === void 0 || onEdit(instance);
                }
            }["PolygonFunctional.useEffect"]);
            google.maps.event.addListener(instance.getPath(), 'remove_at', {
                "PolygonFunctional.useEffect": function() {
                    onEdit === null || onEdit === void 0 || onEdit(instance);
                }
            }["PolygonFunctional.useEffect"]);
        }
    }["PolygonFunctional.useEffect"], [
        instance,
        onEdit
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "PolygonFunctional.useEffect": function() {
            if (instance && typeof onDragEnd === 'function') {
                if (dragendListener !== null) {
                    google.maps.event.removeListener(dragendListener);
                }
                setDragendListener(google.maps.event.addListener(instance, 'dragend', onDragEnd));
            }
        }
    }["PolygonFunctional.useEffect"], [
        onDragEnd
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "PolygonFunctional.useEffect": function() {
            if (instance && typeof onDragStart === 'function') {
                if (dragstartListener !== null) {
                    google.maps.event.removeListener(dragstartListener);
                }
                setDragstartListener(google.maps.event.addListener(instance, 'dragstart', onDragStart));
            }
        }
    }["PolygonFunctional.useEffect"], [
        onDragStart
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "PolygonFunctional.useEffect": function() {
            if (instance && typeof onMouseDown === 'function') {
                if (mousedownListener !== null) {
                    google.maps.event.removeListener(mousedownListener);
                }
                setMousedownListener(google.maps.event.addListener(instance, 'mousedown', onMouseDown));
            }
        }
    }["PolygonFunctional.useEffect"], [
        onMouseDown
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "PolygonFunctional.useEffect": function() {
            if (instance && typeof onMouseMove === 'function') {
                if (mousemoveListener !== null) {
                    google.maps.event.removeListener(mousemoveListener);
                }
                setMousemoveListener(google.maps.event.addListener(instance, 'mousemove', onMouseMove));
            }
        }
    }["PolygonFunctional.useEffect"], [
        onMouseMove
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "PolygonFunctional.useEffect": function() {
            if (instance && typeof onMouseOut === 'function') {
                if (mouseoutListener !== null) {
                    google.maps.event.removeListener(mouseoutListener);
                }
                setMouseoutListener(google.maps.event.addListener(instance, 'mouseout', onMouseOut));
            }
        }
    }["PolygonFunctional.useEffect"], [
        onMouseOut
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "PolygonFunctional.useEffect": function() {
            if (instance && typeof onMouseOver === 'function') {
                if (mouseoverListener !== null) {
                    google.maps.event.removeListener(mouseoverListener);
                }
                setMouseoverListener(google.maps.event.addListener(instance, 'mouseover', onMouseOver));
            }
        }
    }["PolygonFunctional.useEffect"], [
        onMouseOver
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "PolygonFunctional.useEffect": function() {
            if (instance && typeof onMouseUp === 'function') {
                if (mouseupListener !== null) {
                    google.maps.event.removeListener(mouseupListener);
                }
                setMouseupListener(google.maps.event.addListener(instance, 'mouseup', onMouseUp));
            }
        }
    }["PolygonFunctional.useEffect"], [
        onMouseUp
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "PolygonFunctional.useEffect": function() {
            if (instance && typeof onRightClick === 'function') {
                if (rightclickListener !== null) {
                    google.maps.event.removeListener(rightclickListener);
                }
                setRightclickListener(google.maps.event.addListener(instance, 'rightclick', onRightClick));
            }
        }
    }["PolygonFunctional.useEffect"], [
        onRightClick
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "PolygonFunctional.useEffect": function() {
            if (instance && typeof onClick === 'function') {
                if (clickListener !== null) {
                    google.maps.event.removeListener(clickListener);
                }
                setClickListener(google.maps.event.addListener(instance, 'click', onClick));
            }
        }
    }["PolygonFunctional.useEffect"], [
        onClick
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "PolygonFunctional.useEffect": function() {
            if (instance && typeof onDrag === 'function') {
                if (dragListener !== null) {
                    google.maps.event.removeListener(dragListener);
                }
                setDragListener(google.maps.event.addListener(instance, 'drag', onDrag));
            }
        }
    }["PolygonFunctional.useEffect"], [
        onDrag
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "PolygonFunctional.useEffect": function() {
            var polygon = new google.maps.Polygon(_objectSpread$8(_objectSpread$8({}, options), {}, {
                map: map
            }));
            if (path) {
                polygon.setPath(path);
            }
            if (paths) {
                polygon.setPaths(paths);
            }
            if (typeof visible !== 'undefined') {
                polygon.setVisible(visible);
            }
            if (typeof editable !== 'undefined') {
                polygon.setEditable(editable);
            }
            if (typeof draggable !== 'undefined') {
                polygon.setDraggable(draggable);
            }
            if (onDblClick) {
                setDblclickListener(google.maps.event.addListener(polygon, 'dblclick', onDblClick));
            }
            if (onDragEnd) {
                setDragendListener(google.maps.event.addListener(polygon, 'dragend', onDragEnd));
            }
            if (onDragStart) {
                setDragstartListener(google.maps.event.addListener(polygon, 'dragstart', onDragStart));
            }
            if (onMouseDown) {
                setMousedownListener(google.maps.event.addListener(polygon, 'mousedown', onMouseDown));
            }
            if (onMouseMove) {
                setMousemoveListener(google.maps.event.addListener(polygon, 'mousemove', onMouseMove));
            }
            if (onMouseOut) {
                setMouseoutListener(google.maps.event.addListener(polygon, 'mouseout', onMouseOut));
            }
            if (onMouseOver) {
                setMouseoverListener(google.maps.event.addListener(polygon, 'mouseover', onMouseOver));
            }
            if (onMouseUp) {
                setMouseupListener(google.maps.event.addListener(polygon, 'mouseup', onMouseUp));
            }
            if (onRightClick) {
                setRightclickListener(google.maps.event.addListener(polygon, 'rightclick', onRightClick));
            }
            if (onClick) {
                setClickListener(google.maps.event.addListener(polygon, 'click', onClick));
            }
            if (onDrag) {
                setDragListener(google.maps.event.addListener(polygon, 'drag', onDrag));
            }
            setInstance(polygon);
            if (onLoad) {
                onLoad(polygon);
            }
            return ({
                "PolygonFunctional.useEffect": function() {
                    if (dblclickListener !== null) {
                        google.maps.event.removeListener(dblclickListener);
                    }
                    if (dragendListener !== null) {
                        google.maps.event.removeListener(dragendListener);
                    }
                    if (dragstartListener !== null) {
                        google.maps.event.removeListener(dragstartListener);
                    }
                    if (mousedownListener !== null) {
                        google.maps.event.removeListener(mousedownListener);
                    }
                    if (mousemoveListener !== null) {
                        google.maps.event.removeListener(mousemoveListener);
                    }
                    if (mouseoutListener !== null) {
                        google.maps.event.removeListener(mouseoutListener);
                    }
                    if (mouseoverListener !== null) {
                        google.maps.event.removeListener(mouseoverListener);
                    }
                    if (mouseupListener !== null) {
                        google.maps.event.removeListener(mouseupListener);
                    }
                    if (rightclickListener !== null) {
                        google.maps.event.removeListener(rightclickListener);
                    }
                    if (clickListener !== null) {
                        google.maps.event.removeListener(clickListener);
                    }
                    if (onUnmount) {
                        onUnmount(polygon);
                    }
                    polygon.setMap(null);
                }
            })["PolygonFunctional.useEffect"];
        }
    }["PolygonFunctional.useEffect"], []);
    return null;
}
var PolygonF = (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["memo"])(PolygonFunctional);
var Polygon = /*#__PURE__*/ function(PureComponent) {
    "use strict";
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_inherits$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(Polygon, PureComponent);
    function Polygon() {
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_class_call_check$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(this, Polygon);
        var _this;
        _this = (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_call_super$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(this, Polygon, arguments);
        _defineProperty(_this, "registeredEvents", []);
        return _this;
    }
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_create_class$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(Polygon, [
        {
            key: "componentDidMount",
            value: function componentDidMount() {
                var polygonOptions = this.props.options || {};
                this.polygon = new google.maps.Polygon(polygonOptions);
                this.polygon.setMap(this.context);
                this.registeredEvents = applyUpdatersToPropsAndRegisterEvents({
                    updaterMap: updaterMap$a,
                    eventMap: eventMap$a,
                    prevProps: {},
                    nextProps: this.props,
                    instance: this.polygon
                });
                if (this.props.onLoad) {
                    this.props.onLoad(this.polygon);
                }
            }
        },
        {
            key: "componentDidUpdate",
            value: function componentDidUpdate(prevProps) {
                if (this.polygon) {
                    unregisterEvents(this.registeredEvents);
                    this.registeredEvents = applyUpdatersToPropsAndRegisterEvents({
                        updaterMap: updaterMap$a,
                        eventMap: eventMap$a,
                        prevProps: prevProps,
                        nextProps: this.props,
                        instance: this.polygon
                    });
                }
            }
        },
        {
            key: "componentWillUnmount",
            value: function componentWillUnmount() {
                if (this.polygon) {
                    if (this.props.onUnmount) {
                        this.props.onUnmount(this.polygon);
                    }
                    unregisterEvents(this.registeredEvents);
                    if (this.polygon) {
                        this.polygon.setMap(null);
                    }
                }
            }
        },
        {
            key: "render",
            value: function render() {
                return null;
            }
        }
    ]);
    return Polygon;
}(__TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["PureComponent"]);
_defineProperty(Polygon, "contextType", MapContext);
function ownKeys$7(e, r) {
    var t = Object.keys(e);
    if (Object.getOwnPropertySymbols) {
        var o = Object.getOwnPropertySymbols(e);
        r && (o = o.filter(function(r) {
            return Object.getOwnPropertyDescriptor(e, r).enumerable;
        })), t.push.apply(t, o);
    }
    return t;
}
function _objectSpread$7(e) {
    for(var r = 1; r < arguments.length; r++){
        var t = null != arguments[r] ? arguments[r] : {};
        r % 2 ? ownKeys$7(Object(t), !0).forEach(function(r) {
            _defineProperty(e, r, t[r]);
        }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys$7(Object(t)).forEach(function(r) {
            Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r));
        });
    }
    return e;
}
var eventMap$9 = {
    onBoundsChanged: 'bounds_changed',
    onClick: 'click',
    onDblClick: 'dblclick',
    onDrag: 'drag',
    onDragEnd: 'dragend',
    onDragStart: 'dragstart',
    onMouseDown: 'mousedown',
    onMouseMove: 'mousemove',
    onMouseOut: 'mouseout',
    onMouseOver: 'mouseover',
    onMouseUp: 'mouseup',
    onRightClick: 'rightclick'
};
var updaterMap$9 = {
    bounds: function bounds(instance, _bounds) {
        instance.setBounds(_bounds);
    },
    draggable: function draggable(instance, _draggable) {
        instance.setDraggable(_draggable);
    },
    editable: function editable(instance, _editable) {
        instance.setEditable(_editable);
    },
    map: function map(instance, _map) {
        instance.setMap(_map);
    },
    options: function options(instance, _options) {
        instance.setOptions(_options);
    },
    visible: function visible(instance, _visible) {
        instance.setVisible(_visible);
    }
};
function RectangleFunctional(_ref) {
    var options = _ref.options, bounds = _ref.bounds, draggable = _ref.draggable, editable = _ref.editable, visible = _ref.visible, onDblClick = _ref.onDblClick, onDragEnd = _ref.onDragEnd, onDragStart = _ref.onDragStart, onMouseDown = _ref.onMouseDown, onMouseMove = _ref.onMouseMove, onMouseOut = _ref.onMouseOut, onMouseOver = _ref.onMouseOver, onMouseUp = _ref.onMouseUp, onRightClick = _ref.onRightClick, onClick = _ref.onClick, onDrag = _ref.onDrag, onBoundsChanged = _ref.onBoundsChanged, onLoad = _ref.onLoad, onUnmount = _ref.onUnmount;
    var map = (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useContext"])(MapContext);
    var _useState = (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_sliced_to_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null), 2), instance = _useState[0], setInstance = _useState[1];
    var _useState1 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_sliced_to_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null), 2), dblclickListener = _useState1[0], setDblclickListener = _useState1[1];
    var _useState2 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_sliced_to_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null), 2), dragendListener = _useState2[0], setDragendListener = _useState2[1];
    var _useState3 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_sliced_to_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null), 2), dragstartListener = _useState3[0], setDragstartListener = _useState3[1];
    var _useState4 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_sliced_to_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null), 2), mousedownListener = _useState4[0], setMousedownListener = _useState4[1];
    var _useState5 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_sliced_to_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null), 2), mousemoveListener = _useState5[0], setMousemoveListener = _useState5[1];
    var _useState6 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_sliced_to_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null), 2), mouseoutListener = _useState6[0], setMouseoutListener = _useState6[1];
    var _useState7 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_sliced_to_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null), 2), mouseoverListener = _useState7[0], setMouseoverListener = _useState7[1];
    var _useState8 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_sliced_to_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null), 2), mouseupListener = _useState8[0], setMouseupListener = _useState8[1];
    var _useState9 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_sliced_to_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null), 2), rightClickListener = _useState9[0], setRightClickListener = _useState9[1];
    var _useState10 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_sliced_to_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null), 2), clickListener = _useState10[0], setClickListener = _useState10[1];
    var _useState11 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_sliced_to_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null), 2), dragListener = _useState11[0], setDragListener = _useState11[1];
    var _useState12 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_sliced_to_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null), 2), boundsChangedListener = _useState12[0], setBoundsChangedListener = _useState12[1];
    // Order does matter
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "RectangleFunctional.useEffect": function() {
            if (instance !== null) {
                instance.setMap(map);
            }
        }
    }["RectangleFunctional.useEffect"], [
        map
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "RectangleFunctional.useEffect": function() {
            if (typeof options !== 'undefined' && instance !== null) {
                instance.setOptions(options);
            }
        }
    }["RectangleFunctional.useEffect"], [
        instance,
        options
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "RectangleFunctional.useEffect": function() {
            if (typeof draggable !== 'undefined' && instance !== null) {
                instance.setDraggable(draggable);
            }
        }
    }["RectangleFunctional.useEffect"], [
        instance,
        draggable
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "RectangleFunctional.useEffect": function() {
            if (typeof editable !== 'undefined' && instance !== null) {
                instance.setEditable(editable);
            }
        }
    }["RectangleFunctional.useEffect"], [
        instance,
        editable
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "RectangleFunctional.useEffect": function() {
            if (typeof visible !== 'undefined' && instance !== null) {
                instance.setVisible(visible);
            }
        }
    }["RectangleFunctional.useEffect"], [
        instance,
        visible
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "RectangleFunctional.useEffect": function() {
            if (typeof bounds !== 'undefined' && instance !== null) {
                instance.setBounds(bounds);
            }
        }
    }["RectangleFunctional.useEffect"], [
        instance,
        bounds
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "RectangleFunctional.useEffect": function() {
            if (instance && onDblClick) {
                if (dblclickListener !== null) {
                    google.maps.event.removeListener(dblclickListener);
                }
                setDblclickListener(google.maps.event.addListener(instance, 'dblclick', onDblClick));
            }
        }
    }["RectangleFunctional.useEffect"], [
        onDblClick
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "RectangleFunctional.useEffect": function() {
            if (instance && onDragEnd) {
                if (dragendListener !== null) {
                    google.maps.event.removeListener(dragendListener);
                }
                setDragendListener(google.maps.event.addListener(instance, 'dragend', onDragEnd));
            }
        }
    }["RectangleFunctional.useEffect"], [
        onDragEnd
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "RectangleFunctional.useEffect": function() {
            if (instance && onDragStart) {
                if (dragstartListener !== null) {
                    google.maps.event.removeListener(dragstartListener);
                }
                setDragstartListener(google.maps.event.addListener(instance, 'dragstart', onDragStart));
            }
        }
    }["RectangleFunctional.useEffect"], [
        onDragStart
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "RectangleFunctional.useEffect": function() {
            if (instance && onMouseDown) {
                if (mousedownListener !== null) {
                    google.maps.event.removeListener(mousedownListener);
                }
                setMousedownListener(google.maps.event.addListener(instance, 'mousedown', onMouseDown));
            }
        }
    }["RectangleFunctional.useEffect"], [
        onMouseDown
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "RectangleFunctional.useEffect": function() {
            if (instance && onMouseMove) {
                if (mousemoveListener !== null) {
                    google.maps.event.removeListener(mousemoveListener);
                }
                setMousemoveListener(google.maps.event.addListener(instance, 'mousemove', onMouseMove));
            }
        }
    }["RectangleFunctional.useEffect"], [
        onMouseMove
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "RectangleFunctional.useEffect": function() {
            if (instance && onMouseOut) {
                if (mouseoutListener !== null) {
                    google.maps.event.removeListener(mouseoutListener);
                }
                setMouseoutListener(google.maps.event.addListener(instance, 'mouseout', onMouseOut));
            }
        }
    }["RectangleFunctional.useEffect"], [
        onMouseOut
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "RectangleFunctional.useEffect": function() {
            if (instance && onMouseOver) {
                if (mouseoverListener !== null) {
                    google.maps.event.removeListener(mouseoverListener);
                }
                setMouseoverListener(google.maps.event.addListener(instance, 'mouseover', onMouseOver));
            }
        }
    }["RectangleFunctional.useEffect"], [
        onMouseOver
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "RectangleFunctional.useEffect": function() {
            if (instance && onMouseUp) {
                if (mouseupListener !== null) {
                    google.maps.event.removeListener(mouseupListener);
                }
                setMouseupListener(google.maps.event.addListener(instance, 'mouseup', onMouseUp));
            }
        }
    }["RectangleFunctional.useEffect"], [
        onMouseUp
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "RectangleFunctional.useEffect": function() {
            if (instance && onRightClick) {
                if (rightClickListener !== null) {
                    google.maps.event.removeListener(rightClickListener);
                }
                setRightClickListener(google.maps.event.addListener(instance, 'rightclick', onRightClick));
            }
        }
    }["RectangleFunctional.useEffect"], [
        onRightClick
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "RectangleFunctional.useEffect": function() {
            if (instance && onClick) {
                if (clickListener !== null) {
                    google.maps.event.removeListener(clickListener);
                }
                setClickListener(google.maps.event.addListener(instance, 'click', onClick));
            }
        }
    }["RectangleFunctional.useEffect"], [
        onClick
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "RectangleFunctional.useEffect": function() {
            if (instance && onDrag) {
                if (dragListener !== null) {
                    google.maps.event.removeListener(dragListener);
                }
                setDragListener(google.maps.event.addListener(instance, 'drag', onDrag));
            }
        }
    }["RectangleFunctional.useEffect"], [
        onDrag
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "RectangleFunctional.useEffect": function() {
            if (instance && onBoundsChanged) {
                if (boundsChangedListener !== null) {
                    google.maps.event.removeListener(boundsChangedListener);
                }
                setBoundsChangedListener(google.maps.event.addListener(instance, 'bounds_changed', onBoundsChanged));
            }
        }
    }["RectangleFunctional.useEffect"], [
        onBoundsChanged
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "RectangleFunctional.useEffect": function() {
            var rectangle = new google.maps.Rectangle(_objectSpread$7(_objectSpread$7({}, options), {}, {
                map: map
            }));
            if (typeof visible !== 'undefined') {
                rectangle.setVisible(visible);
            }
            if (typeof editable !== 'undefined') {
                rectangle.setEditable(editable);
            }
            if (typeof draggable !== 'undefined') {
                rectangle.setDraggable(draggable);
            }
            if (typeof bounds !== 'undefined') {
                rectangle.setBounds(bounds);
            }
            if (onDblClick) {
                setDblclickListener(google.maps.event.addListener(rectangle, 'dblclick', onDblClick));
            }
            if (onDragEnd) {
                setDragendListener(google.maps.event.addListener(rectangle, 'dragend', onDragEnd));
            }
            if (onDragStart) {
                setDragstartListener(google.maps.event.addListener(rectangle, 'dragstart', onDragStart));
            }
            if (onMouseDown) {
                setMousedownListener(google.maps.event.addListener(rectangle, 'mousedown', onMouseDown));
            }
            if (onMouseMove) {
                setMousemoveListener(google.maps.event.addListener(rectangle, 'mousemove', onMouseMove));
            }
            if (onMouseOut) {
                setMouseoutListener(google.maps.event.addListener(rectangle, 'mouseout', onMouseOut));
            }
            if (onMouseOver) {
                setMouseoverListener(google.maps.event.addListener(rectangle, 'mouseover', onMouseOver));
            }
            if (onMouseUp) {
                setMouseupListener(google.maps.event.addListener(rectangle, 'mouseup', onMouseUp));
            }
            if (onRightClick) {
                setRightClickListener(google.maps.event.addListener(rectangle, 'rightclick', onRightClick));
            }
            if (onClick) {
                setClickListener(google.maps.event.addListener(rectangle, 'click', onClick));
            }
            if (onDrag) {
                setDragListener(google.maps.event.addListener(rectangle, 'drag', onDrag));
            }
            if (onBoundsChanged) {
                setBoundsChangedListener(google.maps.event.addListener(rectangle, 'bounds_changed', onBoundsChanged));
            }
            setInstance(rectangle);
            if (onLoad) {
                onLoad(rectangle);
            }
            return ({
                "RectangleFunctional.useEffect": function() {
                    if (dblclickListener !== null) {
                        google.maps.event.removeListener(dblclickListener);
                    }
                    if (dragendListener !== null) {
                        google.maps.event.removeListener(dragendListener);
                    }
                    if (dragstartListener !== null) {
                        google.maps.event.removeListener(dragstartListener);
                    }
                    if (mousedownListener !== null) {
                        google.maps.event.removeListener(mousedownListener);
                    }
                    if (mousemoveListener !== null) {
                        google.maps.event.removeListener(mousemoveListener);
                    }
                    if (mouseoutListener !== null) {
                        google.maps.event.removeListener(mouseoutListener);
                    }
                    if (mouseoverListener !== null) {
                        google.maps.event.removeListener(mouseoverListener);
                    }
                    if (mouseupListener !== null) {
                        google.maps.event.removeListener(mouseupListener);
                    }
                    if (rightClickListener !== null) {
                        google.maps.event.removeListener(rightClickListener);
                    }
                    if (clickListener !== null) {
                        google.maps.event.removeListener(clickListener);
                    }
                    if (dragListener !== null) {
                        google.maps.event.removeListener(dragListener);
                    }
                    if (boundsChangedListener !== null) {
                        google.maps.event.removeListener(boundsChangedListener);
                    }
                    if (onUnmount) {
                        onUnmount(rectangle);
                    }
                    rectangle.setMap(null);
                }
            })["RectangleFunctional.useEffect"];
        }
    }["RectangleFunctional.useEffect"], []);
    return null;
}
var RectangleF = (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["memo"])(RectangleFunctional);
var Rectangle = /*#__PURE__*/ function(PureComponent) {
    "use strict";
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_inherits$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(Rectangle, PureComponent);
    function Rectangle() {
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_class_call_check$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(this, Rectangle);
        var _this;
        _this = (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_call_super$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(this, Rectangle, arguments);
        _defineProperty(_this, "registeredEvents", []);
        _defineProperty(_this, "state", {
            rectangle: null
        });
        _defineProperty(_this, "setRectangleCallback", function() {
            if (_this.state.rectangle !== null && _this.props.onLoad) {
                _this.props.onLoad(_this.state.rectangle);
            }
        });
        return _this;
    }
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_create_class$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(Rectangle, [
        {
            key: "componentDidMount",
            value: function componentDidMount() {
                var rectangle = new google.maps.Rectangle(_objectSpread$7(_objectSpread$7({}, this.props.options), {}, {
                    map: this.context
                }));
                this.registeredEvents = applyUpdatersToPropsAndRegisterEvents({
                    updaterMap: updaterMap$9,
                    eventMap: eventMap$9,
                    prevProps: {},
                    nextProps: this.props,
                    instance: rectangle
                });
                this.setState(function setRectangle() {
                    return {
                        rectangle: rectangle
                    };
                }, this.setRectangleCallback);
            }
        },
        {
            key: "componentDidUpdate",
            value: function componentDidUpdate(prevProps) {
                if (this.state.rectangle !== null) {
                    unregisterEvents(this.registeredEvents);
                    this.registeredEvents = applyUpdatersToPropsAndRegisterEvents({
                        updaterMap: updaterMap$9,
                        eventMap: eventMap$9,
                        prevProps: prevProps,
                        nextProps: this.props,
                        instance: this.state.rectangle
                    });
                }
            }
        },
        {
            key: "componentWillUnmount",
            value: function componentWillUnmount() {
                if (this.state.rectangle !== null) {
                    if (this.props.onUnmount) {
                        this.props.onUnmount(this.state.rectangle);
                    }
                    unregisterEvents(this.registeredEvents);
                    this.state.rectangle.setMap(null);
                }
            }
        },
        {
            key: "render",
            value: function render() {
                return null;
            }
        }
    ]);
    return Rectangle;
}(__TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["PureComponent"]);
_defineProperty(Rectangle, "contextType", MapContext);
function ownKeys$6(e, r) {
    var t = Object.keys(e);
    if (Object.getOwnPropertySymbols) {
        var o = Object.getOwnPropertySymbols(e);
        r && (o = o.filter(function(r) {
            return Object.getOwnPropertyDescriptor(e, r).enumerable;
        })), t.push.apply(t, o);
    }
    return t;
}
function _objectSpread$6(e) {
    for(var r = 1; r < arguments.length; r++){
        var t = null != arguments[r] ? arguments[r] : {};
        r % 2 ? ownKeys$6(Object(t), !0).forEach(function(r) {
            _defineProperty(e, r, t[r]);
        }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys$6(Object(t)).forEach(function(r) {
            Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r));
        });
    }
    return e;
}
var eventMap$8 = {
    onCenterChanged: 'center_changed',
    onRadiusChanged: 'radius_changed',
    onClick: 'click',
    onDblClick: 'dblclick',
    onDrag: 'drag',
    onDragEnd: 'dragend',
    onDragStart: 'dragstart',
    onMouseDown: 'mousedown',
    onMouseMove: 'mousemove',
    onMouseOut: 'mouseout',
    onMouseOver: 'mouseover',
    onMouseUp: 'mouseup',
    onRightClick: 'rightclick'
};
var updaterMap$8 = {
    center: function center(instance, _center) {
        instance.setCenter(_center);
    },
    draggable: function draggable(instance, _draggable) {
        instance.setDraggable(_draggable);
    },
    editable: function editable(instance, _editable) {
        instance.setEditable(_editable);
    },
    map: function map(instance, _map) {
        instance.setMap(_map);
    },
    options: function options(instance, _options) {
        instance.setOptions(_options);
    },
    radius: function radius(instance, _radius) {
        instance.setRadius(_radius);
    },
    visible: function visible(instance, _visible) {
        instance.setVisible(_visible);
    }
};
var defaultOptions = {};
function CircleFunctional(_ref) {
    var options = _ref.options, center = _ref.center, radius = _ref.radius, draggable = _ref.draggable, editable = _ref.editable, visible = _ref.visible, onDblClick = _ref.onDblClick, onDragEnd = _ref.onDragEnd, onDragStart = _ref.onDragStart, onMouseDown = _ref.onMouseDown, onMouseMove = _ref.onMouseMove, onMouseOut = _ref.onMouseOut, onMouseOver = _ref.onMouseOver, onMouseUp = _ref.onMouseUp, onRightClick = _ref.onRightClick, onClick = _ref.onClick, onDrag = _ref.onDrag, onCenterChanged = _ref.onCenterChanged, onRadiusChanged = _ref.onRadiusChanged, onLoad = _ref.onLoad, onUnmount = _ref.onUnmount;
    var map = (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useContext"])(MapContext);
    var _useState = (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_sliced_to_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null), 2), instance = _useState[0], setInstance = _useState[1];
    var _useState1 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_sliced_to_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null), 2), dblclickListener = _useState1[0], setDblclickListener = _useState1[1];
    var _useState2 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_sliced_to_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null), 2), dragendListener = _useState2[0], setDragendListener = _useState2[1];
    var _useState3 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_sliced_to_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null), 2), dragstartListener = _useState3[0], setDragstartListener = _useState3[1];
    var _useState4 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_sliced_to_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null), 2), mousedownListener = _useState4[0], setMousedownListener = _useState4[1];
    var _useState5 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_sliced_to_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null), 2), mousemoveListener = _useState5[0], setMousemoveListener = _useState5[1];
    var _useState6 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_sliced_to_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null), 2), mouseoutListener = _useState6[0], setMouseoutListener = _useState6[1];
    var _useState7 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_sliced_to_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null), 2), mouseoverListener = _useState7[0], setMouseoverListener = _useState7[1];
    var _useState8 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_sliced_to_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null), 2), mouseupListener = _useState8[0], setMouseupListener = _useState8[1];
    var _useState9 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_sliced_to_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null), 2), rightclickListener = _useState9[0], setRightclickListener = _useState9[1];
    var _useState10 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_sliced_to_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null), 2), clickListener = _useState10[0], setClickListener = _useState10[1];
    var _useState11 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_sliced_to_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null), 2), dragListener = _useState11[0], setDragListener = _useState11[1];
    var _useState12 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_sliced_to_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null), 2), centerChangedListener = _useState12[0], setCenterChangedListener = _useState12[1];
    var _useState13 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_sliced_to_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null), 2), radiusChangedListener = _useState13[0], setRadiusChangedListener = _useState13[1];
    // Order does matter
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "CircleFunctional.useEffect": function() {
            if (instance !== null) {
                instance.setMap(map);
            }
        }
    }["CircleFunctional.useEffect"], [
        map
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "CircleFunctional.useEffect": function() {
            if (typeof options !== 'undefined' && instance !== null) {
                instance.setOptions(options);
            }
        }
    }["CircleFunctional.useEffect"], [
        instance,
        options
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "CircleFunctional.useEffect": function() {
            if (typeof draggable !== 'undefined' && instance !== null) {
                instance.setDraggable(draggable);
            }
        }
    }["CircleFunctional.useEffect"], [
        instance,
        draggable
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "CircleFunctional.useEffect": function() {
            if (typeof editable !== 'undefined' && instance !== null) {
                instance.setEditable(editable);
            }
        }
    }["CircleFunctional.useEffect"], [
        instance,
        editable
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "CircleFunctional.useEffect": function() {
            if (typeof visible !== 'undefined' && instance !== null) {
                instance.setVisible(visible);
            }
        }
    }["CircleFunctional.useEffect"], [
        instance,
        visible
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "CircleFunctional.useEffect": function() {
            if (typeof radius === 'number' && instance !== null) {
                instance.setRadius(radius);
            }
        }
    }["CircleFunctional.useEffect"], [
        instance,
        radius
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "CircleFunctional.useEffect": function() {
            if (typeof center !== 'undefined' && instance !== null) {
                instance.setCenter(center);
            }
        }
    }["CircleFunctional.useEffect"], [
        instance,
        center
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "CircleFunctional.useEffect": function() {
            if (instance && onDblClick) {
                if (dblclickListener !== null) {
                    google.maps.event.removeListener(dblclickListener);
                }
                setDblclickListener(google.maps.event.addListener(instance, 'dblclick', onDblClick));
            }
        }
    }["CircleFunctional.useEffect"], [
        onDblClick
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "CircleFunctional.useEffect": function() {
            if (instance && onDragEnd) {
                if (dragendListener !== null) {
                    google.maps.event.removeListener(dragendListener);
                }
                setDragendListener(google.maps.event.addListener(instance, 'dragend', onDragEnd));
            }
        }
    }["CircleFunctional.useEffect"], [
        onDragEnd
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "CircleFunctional.useEffect": function() {
            if (instance && onDragStart) {
                if (dragstartListener !== null) {
                    google.maps.event.removeListener(dragstartListener);
                }
                setDragstartListener(google.maps.event.addListener(instance, 'dragstart', onDragStart));
            }
        }
    }["CircleFunctional.useEffect"], [
        onDragStart
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "CircleFunctional.useEffect": function() {
            if (instance && onMouseDown) {
                if (mousedownListener !== null) {
                    google.maps.event.removeListener(mousedownListener);
                }
                setMousedownListener(google.maps.event.addListener(instance, 'mousedown', onMouseDown));
            }
        }
    }["CircleFunctional.useEffect"], [
        onMouseDown
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "CircleFunctional.useEffect": function() {
            if (instance && onMouseMove) {
                if (mousemoveListener !== null) {
                    google.maps.event.removeListener(mousemoveListener);
                }
                setMousemoveListener(google.maps.event.addListener(instance, 'mousemove', onMouseMove));
            }
        }
    }["CircleFunctional.useEffect"], [
        onMouseMove
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "CircleFunctional.useEffect": function() {
            if (instance && onMouseOut) {
                if (mouseoutListener !== null) {
                    google.maps.event.removeListener(mouseoutListener);
                }
                setMouseoutListener(google.maps.event.addListener(instance, 'mouseout', onMouseOut));
            }
        }
    }["CircleFunctional.useEffect"], [
        onMouseOut
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "CircleFunctional.useEffect": function() {
            if (instance && onMouseOver) {
                if (mouseoverListener !== null) {
                    google.maps.event.removeListener(mouseoverListener);
                }
                setMouseoverListener(google.maps.event.addListener(instance, 'mouseover', onMouseOver));
            }
        }
    }["CircleFunctional.useEffect"], [
        onMouseOver
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "CircleFunctional.useEffect": function() {
            if (instance && onMouseUp) {
                if (mouseupListener !== null) {
                    google.maps.event.removeListener(mouseupListener);
                }
                setMouseupListener(google.maps.event.addListener(instance, 'mouseup', onMouseUp));
            }
        }
    }["CircleFunctional.useEffect"], [
        onMouseUp
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "CircleFunctional.useEffect": function() {
            if (instance && onRightClick) {
                if (rightclickListener !== null) {
                    google.maps.event.removeListener(rightclickListener);
                }
                setRightclickListener(google.maps.event.addListener(instance, 'rightclick', onRightClick));
            }
        }
    }["CircleFunctional.useEffect"], [
        onRightClick
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "CircleFunctional.useEffect": function() {
            if (instance && onClick) {
                if (clickListener !== null) {
                    google.maps.event.removeListener(clickListener);
                }
                setClickListener(google.maps.event.addListener(instance, 'click', onClick));
            }
        }
    }["CircleFunctional.useEffect"], [
        onClick
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "CircleFunctional.useEffect": function() {
            if (instance && onDrag) {
                if (dragListener !== null) {
                    google.maps.event.removeListener(dragListener);
                }
                setDragListener(google.maps.event.addListener(instance, 'drag', onDrag));
            }
        }
    }["CircleFunctional.useEffect"], [
        onDrag
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "CircleFunctional.useEffect": function() {
            if (instance && onCenterChanged) {
                if (centerChangedListener !== null) {
                    google.maps.event.removeListener(centerChangedListener);
                }
                setCenterChangedListener(google.maps.event.addListener(instance, 'center_changed', onCenterChanged));
            }
        }
    }["CircleFunctional.useEffect"], [
        onClick
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "CircleFunctional.useEffect": function() {
            if (instance && onRadiusChanged) {
                if (radiusChangedListener !== null) {
                    google.maps.event.removeListener(radiusChangedListener);
                }
                setRadiusChangedListener(google.maps.event.addListener(instance, 'radius_changed', onRadiusChanged));
            }
        }
    }["CircleFunctional.useEffect"], [
        onRadiusChanged
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "CircleFunctional.useEffect": function() {
            var circle = new google.maps.Circle(_objectSpread$6(_objectSpread$6({}, options || defaultOptions), {}, {
                map: map
            }));
            if (typeof radius === 'number') {
                circle.setRadius(radius);
            }
            if (typeof center !== 'undefined') {
                circle.setCenter(center);
            }
            if (typeof radius === 'number') {
                circle.setRadius(radius);
            }
            if (typeof visible !== 'undefined') {
                circle.setVisible(visible);
            }
            if (typeof editable !== 'undefined') {
                circle.setEditable(editable);
            }
            if (typeof draggable !== 'undefined') {
                circle.setDraggable(draggable);
            }
            if (onDblClick) {
                setDblclickListener(google.maps.event.addListener(circle, 'dblclick', onDblClick));
            }
            if (onDragEnd) {
                setDragendListener(google.maps.event.addListener(circle, 'dragend', onDragEnd));
            }
            if (onDragStart) {
                setDragstartListener(google.maps.event.addListener(circle, 'dragstart', onDragStart));
            }
            if (onMouseDown) {
                setMousedownListener(google.maps.event.addListener(circle, 'mousedown', onMouseDown));
            }
            if (onMouseMove) {
                setMousemoveListener(google.maps.event.addListener(circle, 'mousemove', onMouseMove));
            }
            if (onMouseOut) {
                setMouseoutListener(google.maps.event.addListener(circle, 'mouseout', onMouseOut));
            }
            if (onMouseOver) {
                setMouseoverListener(google.maps.event.addListener(circle, 'mouseover', onMouseOver));
            }
            if (onMouseUp) {
                setMouseupListener(google.maps.event.addListener(circle, 'mouseup', onMouseUp));
            }
            if (onRightClick) {
                setRightclickListener(google.maps.event.addListener(circle, 'rightclick', onRightClick));
            }
            if (onClick) {
                setClickListener(google.maps.event.addListener(circle, 'click', onClick));
            }
            if (onDrag) {
                setDragListener(google.maps.event.addListener(circle, 'drag', onDrag));
            }
            if (onCenterChanged) {
                setCenterChangedListener(google.maps.event.addListener(circle, 'center_changed', onCenterChanged));
            }
            if (onRadiusChanged) {
                setRadiusChangedListener(google.maps.event.addListener(circle, 'radius_changed', onRadiusChanged));
            }
            setInstance(circle);
            if (onLoad) {
                onLoad(circle);
            }
            return ({
                "CircleFunctional.useEffect": function() {
                    if (dblclickListener !== null) {
                        google.maps.event.removeListener(dblclickListener);
                    }
                    if (dragendListener !== null) {
                        google.maps.event.removeListener(dragendListener);
                    }
                    if (dragstartListener !== null) {
                        google.maps.event.removeListener(dragstartListener);
                    }
                    if (mousedownListener !== null) {
                        google.maps.event.removeListener(mousedownListener);
                    }
                    if (mousemoveListener !== null) {
                        google.maps.event.removeListener(mousemoveListener);
                    }
                    if (mouseoutListener !== null) {
                        google.maps.event.removeListener(mouseoutListener);
                    }
                    if (mouseoverListener !== null) {
                        google.maps.event.removeListener(mouseoverListener);
                    }
                    if (mouseupListener !== null) {
                        google.maps.event.removeListener(mouseupListener);
                    }
                    if (rightclickListener !== null) {
                        google.maps.event.removeListener(rightclickListener);
                    }
                    if (clickListener !== null) {
                        google.maps.event.removeListener(clickListener);
                    }
                    if (centerChangedListener !== null) {
                        google.maps.event.removeListener(centerChangedListener);
                    }
                    if (radiusChangedListener !== null) {
                        google.maps.event.removeListener(radiusChangedListener);
                    }
                    if (onUnmount) {
                        onUnmount(circle);
                    }
                    circle.setMap(null);
                }
            })["CircleFunctional.useEffect"];
        }
    }["CircleFunctional.useEffect"], []);
    return null;
}
var CircleF = (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["memo"])(CircleFunctional);
var Circle = /*#__PURE__*/ function(PureComponent) {
    "use strict";
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_inherits$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(Circle, PureComponent);
    function Circle() {
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_class_call_check$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(this, Circle);
        var _this;
        _this = (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_call_super$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(this, Circle, arguments);
        _defineProperty(_this, "registeredEvents", []);
        _defineProperty(_this, "state", {
            circle: null
        });
        _defineProperty(_this, "setCircleCallback", function() {
            if (_this.state.circle !== null && _this.props.onLoad) {
                _this.props.onLoad(_this.state.circle);
            }
        });
        return _this;
    }
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_create_class$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(Circle, [
        {
            key: "componentDidMount",
            value: function componentDidMount() {
                var circle = new google.maps.Circle(_objectSpread$6(_objectSpread$6({}, this.props.options), {}, {
                    map: this.context
                }));
                this.registeredEvents = applyUpdatersToPropsAndRegisterEvents({
                    updaterMap: updaterMap$8,
                    eventMap: eventMap$8,
                    prevProps: {},
                    nextProps: this.props,
                    instance: circle
                });
                this.setState(function setCircle() {
                    return {
                        circle: circle
                    };
                }, this.setCircleCallback);
            }
        },
        {
            key: "componentDidUpdate",
            value: function componentDidUpdate(prevProps) {
                if (this.state.circle !== null) {
                    unregisterEvents(this.registeredEvents);
                    this.registeredEvents = applyUpdatersToPropsAndRegisterEvents({
                        updaterMap: updaterMap$8,
                        eventMap: eventMap$8,
                        prevProps: prevProps,
                        nextProps: this.props,
                        instance: this.state.circle
                    });
                }
            }
        },
        {
            key: "componentWillUnmount",
            value: function componentWillUnmount() {
                if (this.state.circle !== null) {
                    var _this$state$circle;
                    if (this.props.onUnmount) {
                        this.props.onUnmount(this.state.circle);
                    }
                    unregisterEvents(this.registeredEvents);
                    (_this$state$circle = this.state.circle) === null || _this$state$circle === void 0 || _this$state$circle.setMap(null);
                }
            }
        },
        {
            key: "render",
            value: function render() {
                return null;
            }
        }
    ]);
    return Circle;
}(__TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["PureComponent"]);
_defineProperty(Circle, "contextType", MapContext);
function ownKeys$5(e, r) {
    var t = Object.keys(e);
    if (Object.getOwnPropertySymbols) {
        var o = Object.getOwnPropertySymbols(e);
        r && (o = o.filter(function(r) {
            return Object.getOwnPropertyDescriptor(e, r).enumerable;
        })), t.push.apply(t, o);
    }
    return t;
}
function _objectSpread$5(e) {
    for(var r = 1; r < arguments.length; r++){
        var t = null != arguments[r] ? arguments[r] : {};
        r % 2 ? ownKeys$5(Object(t), !0).forEach(function(r) {
            _defineProperty(e, r, t[r]);
        }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys$5(Object(t)).forEach(function(r) {
            Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r));
        });
    }
    return e;
}
var eventMap$7 = {
    onClick: 'click',
    onDblClick: 'dblclick',
    onMouseDown: 'mousedown',
    onMouseOut: 'mouseout',
    onMouseOver: 'mouseover',
    onMouseUp: 'mouseup',
    onRightClick: 'rightclick',
    onAddFeature: 'addfeature',
    onRemoveFeature: 'removefeature',
    onRemoveProperty: 'removeproperty',
    onSetGeometry: 'setgeometry',
    onSetProperty: 'setproperty'
};
var updaterMap$7 = {
    add: function add(instance, feature) {
        instance.add(feature);
    },
    addgeojson: function addgeojson(instance, geojson, options) {
        instance.addGeoJson(geojson, options);
    },
    contains: function contains(instance, feature) {
        instance.contains(feature);
    },
    foreach: function foreach(instance, callback) {
        instance.forEach(callback);
    },
    loadgeojson: function loadgeojson(instance, url, options, callback) {
        instance.loadGeoJson(url, options, callback);
    },
    overridestyle: function overridestyle(instance, feature, style) {
        instance.overrideStyle(feature, style);
    },
    remove: function remove(instance, feature) {
        instance.remove(feature);
    },
    revertstyle: function revertstyle(instance, feature) {
        instance.revertStyle(feature);
    },
    controlposition: function controlposition(instance, controlPosition) {
        instance.setControlPosition(controlPosition);
    },
    controls: function controls(instance, _controls) {
        instance.setControls(_controls);
    },
    drawingmode: function drawingmode(instance, mode) {
        instance.setDrawingMode(mode);
    },
    map: function map(instance, _map) {
        instance.setMap(_map);
    },
    style: function style(instance, _style) {
        instance.setStyle(_style);
    },
    togeojson: function togeojson(instance, callback) {
        instance.toGeoJson(callback);
    }
};
function DataFunctional(_ref) {
    var options = _ref.options, onClick = _ref.onClick, onDblClick = _ref.onDblClick, onMouseDown = _ref.onMouseDown, onMouseMove = _ref.onMouseMove, onMouseOut = _ref.onMouseOut, onMouseOver = _ref.onMouseOver, onMouseUp = _ref.onMouseUp, onRightClick = _ref.onRightClick, onAddFeature = _ref.onAddFeature, onRemoveFeature = _ref.onRemoveFeature, onRemoveProperty = _ref.onRemoveProperty, onSetGeometry = _ref.onSetGeometry, onSetProperty = _ref.onSetProperty, onLoad = _ref.onLoad, onUnmount = _ref.onUnmount;
    var map = (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useContext"])(MapContext);
    var _useState = (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_sliced_to_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null), 2), instance = _useState[0], setInstance = _useState[1];
    var _useState1 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_sliced_to_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null), 2), dblclickListener = _useState1[0], setDblclickListener = _useState1[1];
    var _useState2 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_sliced_to_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null), 2), mousedownListener = _useState2[0], setMousedownListener = _useState2[1];
    var _useState3 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_sliced_to_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null), 2), mousemoveListener = _useState3[0], setMousemoveListener = _useState3[1];
    var _useState4 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_sliced_to_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null), 2), mouseoutListener = _useState4[0], setMouseoutListener = _useState4[1];
    var _useState5 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_sliced_to_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null), 2), mouseoverListener = _useState5[0], setMouseoverListener = _useState5[1];
    var _useState6 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_sliced_to_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null), 2), mouseupListener = _useState6[0], setMouseupListener = _useState6[1];
    var _useState7 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_sliced_to_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null), 2), rightclickListener = _useState7[0], setRightclickListener = _useState7[1];
    var _useState8 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_sliced_to_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null), 2), clickListener = _useState8[0], setClickListener = _useState8[1];
    var _useState9 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_sliced_to_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null), 2), addFeatureListener = _useState9[0], setAddFeatureListener = _useState9[1];
    var _useState10 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_sliced_to_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null), 2), removeFeatureListener = _useState10[0], setRemoveFeatureListener = _useState10[1];
    var _useState11 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_sliced_to_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null), 2), removePropertyListener = _useState11[0], setRemovePropertyListener = _useState11[1];
    var _useState12 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_sliced_to_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null), 2), setGeometryListener = _useState12[0], setSetGeometryListener = _useState12[1];
    var _useState13 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_sliced_to_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null), 2), setPropertyListener = _useState13[0], setSetPropertyListener = _useState13[1];
    // Order does matter
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "DataFunctional.useEffect": function() {
            if (instance !== null) {
                instance.setMap(map);
            }
        }
    }["DataFunctional.useEffect"], [
        map
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "DataFunctional.useEffect": function() {
            if (instance && onDblClick) {
                if (dblclickListener !== null) {
                    google.maps.event.removeListener(dblclickListener);
                }
                setDblclickListener(google.maps.event.addListener(instance, 'dblclick', onDblClick));
            }
        }
    }["DataFunctional.useEffect"], [
        onDblClick
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "DataFunctional.useEffect": function() {
            if (instance && onMouseDown) {
                if (mousedownListener !== null) {
                    google.maps.event.removeListener(mousedownListener);
                }
                setMousedownListener(google.maps.event.addListener(instance, 'mousedown', onMouseDown));
            }
        }
    }["DataFunctional.useEffect"], [
        onMouseDown
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "DataFunctional.useEffect": function() {
            if (instance && onMouseMove) {
                if (mousemoveListener !== null) {
                    google.maps.event.removeListener(mousemoveListener);
                }
                setMousemoveListener(google.maps.event.addListener(instance, 'mousemove', onMouseMove));
            }
        }
    }["DataFunctional.useEffect"], [
        onMouseMove
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "DataFunctional.useEffect": function() {
            if (instance && onMouseOut) {
                if (mouseoutListener !== null) {
                    google.maps.event.removeListener(mouseoutListener);
                }
                setMouseoutListener(google.maps.event.addListener(instance, 'mouseout', onMouseOut));
            }
        }
    }["DataFunctional.useEffect"], [
        onMouseOut
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "DataFunctional.useEffect": function() {
            if (instance && onMouseOver) {
                if (mouseoverListener !== null) {
                    google.maps.event.removeListener(mouseoverListener);
                }
                setMouseoverListener(google.maps.event.addListener(instance, 'mouseover', onMouseOver));
            }
        }
    }["DataFunctional.useEffect"], [
        onMouseOver
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "DataFunctional.useEffect": function() {
            if (instance && onMouseUp) {
                if (mouseupListener !== null) {
                    google.maps.event.removeListener(mouseupListener);
                }
                setMouseupListener(google.maps.event.addListener(instance, 'mouseup', onMouseUp));
            }
        }
    }["DataFunctional.useEffect"], [
        onMouseUp
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "DataFunctional.useEffect": function() {
            if (instance && onRightClick) {
                if (rightclickListener !== null) {
                    google.maps.event.removeListener(rightclickListener);
                }
                setRightclickListener(google.maps.event.addListener(instance, 'rightclick', onRightClick));
            }
        }
    }["DataFunctional.useEffect"], [
        onRightClick
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "DataFunctional.useEffect": function() {
            if (instance && onClick) {
                if (clickListener !== null) {
                    google.maps.event.removeListener(clickListener);
                }
                setClickListener(google.maps.event.addListener(instance, 'click', onClick));
            }
        }
    }["DataFunctional.useEffect"], [
        onClick
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "DataFunctional.useEffect": function() {
            if (instance && onAddFeature) {
                if (addFeatureListener !== null) {
                    google.maps.event.removeListener(addFeatureListener);
                }
                setAddFeatureListener(google.maps.event.addListener(instance, 'addfeature', onAddFeature));
            }
        }
    }["DataFunctional.useEffect"], [
        onAddFeature
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "DataFunctional.useEffect": function() {
            if (instance && onRemoveFeature) {
                if (removeFeatureListener !== null) {
                    google.maps.event.removeListener(removeFeatureListener);
                }
                setRemoveFeatureListener(google.maps.event.addListener(instance, 'removefeature', onRemoveFeature));
            }
        }
    }["DataFunctional.useEffect"], [
        onRemoveFeature
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "DataFunctional.useEffect": function() {
            if (instance && onRemoveProperty) {
                if (removePropertyListener !== null) {
                    google.maps.event.removeListener(removePropertyListener);
                }
                setRemovePropertyListener(google.maps.event.addListener(instance, 'removeproperty', onRemoveProperty));
            }
        }
    }["DataFunctional.useEffect"], [
        onRemoveProperty
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "DataFunctional.useEffect": function() {
            if (instance && onSetGeometry) {
                if (setGeometryListener !== null) {
                    google.maps.event.removeListener(setGeometryListener);
                }
                setSetGeometryListener(google.maps.event.addListener(instance, 'setgeometry', onSetGeometry));
            }
        }
    }["DataFunctional.useEffect"], [
        onSetGeometry
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "DataFunctional.useEffect": function() {
            if (instance && onSetProperty) {
                if (setPropertyListener !== null) {
                    google.maps.event.removeListener(setPropertyListener);
                }
                setSetPropertyListener(google.maps.event.addListener(instance, 'setproperty', onSetProperty));
            }
        }
    }["DataFunctional.useEffect"], [
        onSetProperty
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "DataFunctional.useEffect": function() {
            if (map !== null) {
                var data = new google.maps.Data(_objectSpread$5(_objectSpread$5({}, options), {}, {
                    map: map
                }));
                if (onDblClick) {
                    setDblclickListener(google.maps.event.addListener(data, 'dblclick', onDblClick));
                }
                if (onMouseDown) {
                    setMousedownListener(google.maps.event.addListener(data, 'mousedown', onMouseDown));
                }
                if (onMouseMove) {
                    setMousemoveListener(google.maps.event.addListener(data, 'mousemove', onMouseMove));
                }
                if (onMouseOut) {
                    setMouseoutListener(google.maps.event.addListener(data, 'mouseout', onMouseOut));
                }
                if (onMouseOver) {
                    setMouseoverListener(google.maps.event.addListener(data, 'mouseover', onMouseOver));
                }
                if (onMouseUp) {
                    setMouseupListener(google.maps.event.addListener(data, 'mouseup', onMouseUp));
                }
                if (onRightClick) {
                    setRightclickListener(google.maps.event.addListener(data, 'rightclick', onRightClick));
                }
                if (onClick) {
                    setClickListener(google.maps.event.addListener(data, 'click', onClick));
                }
                if (onAddFeature) {
                    setAddFeatureListener(google.maps.event.addListener(data, 'addfeature', onAddFeature));
                }
                if (onRemoveFeature) {
                    setRemoveFeatureListener(google.maps.event.addListener(data, 'removefeature', onRemoveFeature));
                }
                if (onRemoveProperty) {
                    setRemovePropertyListener(google.maps.event.addListener(data, 'removeproperty', onRemoveProperty));
                }
                if (onSetGeometry) {
                    setSetGeometryListener(google.maps.event.addListener(data, 'setgeometry', onSetGeometry));
                }
                if (onSetProperty) {
                    setSetPropertyListener(google.maps.event.addListener(data, 'setproperty', onSetProperty));
                }
                setInstance(data);
                if (onLoad) {
                    onLoad(data);
                }
            }
            return ({
                "DataFunctional.useEffect": function() {
                    if (instance) {
                        if (dblclickListener !== null) {
                            google.maps.event.removeListener(dblclickListener);
                        }
                        if (mousedownListener !== null) {
                            google.maps.event.removeListener(mousedownListener);
                        }
                        if (mousemoveListener !== null) {
                            google.maps.event.removeListener(mousemoveListener);
                        }
                        if (mouseoutListener !== null) {
                            google.maps.event.removeListener(mouseoutListener);
                        }
                        if (mouseoverListener !== null) {
                            google.maps.event.removeListener(mouseoverListener);
                        }
                        if (mouseupListener !== null) {
                            google.maps.event.removeListener(mouseupListener);
                        }
                        if (rightclickListener !== null) {
                            google.maps.event.removeListener(rightclickListener);
                        }
                        if (clickListener !== null) {
                            google.maps.event.removeListener(clickListener);
                        }
                        if (addFeatureListener !== null) {
                            google.maps.event.removeListener(addFeatureListener);
                        }
                        if (removeFeatureListener !== null) {
                            google.maps.event.removeListener(removeFeatureListener);
                        }
                        if (removePropertyListener !== null) {
                            google.maps.event.removeListener(removePropertyListener);
                        }
                        if (setGeometryListener !== null) {
                            google.maps.event.removeListener(setGeometryListener);
                        }
                        if (setPropertyListener !== null) {
                            google.maps.event.removeListener(setPropertyListener);
                        }
                        if (onUnmount) {
                            onUnmount(instance);
                        }
                        instance.setMap(null);
                    }
                }
            })["DataFunctional.useEffect"];
        }
    }["DataFunctional.useEffect"], []);
    return null;
}
var DataF = (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["memo"])(DataFunctional);
var Data = /*#__PURE__*/ function(PureComponent) {
    "use strict";
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_inherits$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(Data, PureComponent);
    function Data() {
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_class_call_check$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(this, Data);
        var _this;
        _this = (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_call_super$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(this, Data, arguments);
        _defineProperty(_this, "registeredEvents", []);
        _defineProperty(_this, "state", {
            data: null
        });
        _defineProperty(_this, "setDataCallback", function() {
            if (_this.state.data !== null && _this.props.onLoad) {
                _this.props.onLoad(_this.state.data);
            }
        });
        return _this;
    }
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_create_class$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(Data, [
        {
            key: "componentDidMount",
            value: function componentDidMount() {
                if (this.context !== null) {
                    var data = new google.maps.Data(_objectSpread$5(_objectSpread$5({}, this.props.options), {}, {
                        map: this.context
                    }));
                    this.registeredEvents = applyUpdatersToPropsAndRegisterEvents({
                        updaterMap: updaterMap$7,
                        eventMap: eventMap$7,
                        prevProps: {},
                        nextProps: this.props,
                        instance: data
                    });
                    this.setState(function() {
                        return {
                            data: data
                        };
                    }, this.setDataCallback);
                }
            }
        },
        {
            key: "componentDidUpdate",
            value: function componentDidUpdate(prevProps) {
                if (this.state.data !== null) {
                    unregisterEvents(this.registeredEvents);
                    this.registeredEvents = applyUpdatersToPropsAndRegisterEvents({
                        updaterMap: updaterMap$7,
                        eventMap: eventMap$7,
                        prevProps: prevProps,
                        nextProps: this.props,
                        instance: this.state.data
                    });
                }
            }
        },
        {
            key: "componentWillUnmount",
            value: function componentWillUnmount() {
                if (this.state.data !== null) {
                    if (this.props.onUnmount) {
                        this.props.onUnmount(this.state.data);
                    }
                    unregisterEvents(this.registeredEvents);
                    if (this.state.data) {
                        this.state.data.setMap(null);
                    }
                }
            }
        },
        {
            key: "render",
            value: function render() {
                return null;
            }
        }
    ]);
    return Data;
}(__TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["PureComponent"]);
_defineProperty(Data, "contextType", MapContext);
function ownKeys$4(e, r) {
    var t = Object.keys(e);
    if (Object.getOwnPropertySymbols) {
        var o = Object.getOwnPropertySymbols(e);
        r && (o = o.filter(function(r) {
            return Object.getOwnPropertyDescriptor(e, r).enumerable;
        })), t.push.apply(t, o);
    }
    return t;
}
function _objectSpread$4(e) {
    for(var r = 1; r < arguments.length; r++){
        var t = null != arguments[r] ? arguments[r] : {};
        r % 2 ? ownKeys$4(Object(t), !0).forEach(function(r) {
            _defineProperty(e, r, t[r]);
        }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys$4(Object(t)).forEach(function(r) {
            Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r));
        });
    }
    return e;
}
var eventMap$6 = {
    onClick: 'click',
    onDefaultViewportChanged: 'defaultviewport_changed',
    onStatusChanged: 'status_changed'
};
var updaterMap$6 = {
    options: function options(instance, _options) {
        instance.setOptions(_options);
    },
    url: function url(instance, _url) {
        instance.setUrl(_url);
    },
    zIndex: function zIndex(instance, _zIndex) {
        instance.setZIndex(_zIndex);
    }
};
var KmlLayer = /*#__PURE__*/ function(PureComponent) {
    "use strict";
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_inherits$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(KmlLayer, PureComponent);
    function KmlLayer() {
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_class_call_check$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(this, KmlLayer);
        var _this;
        _this = (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_call_super$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(this, KmlLayer, arguments);
        _defineProperty(_this, "registeredEvents", []);
        _defineProperty(_this, "state", {
            kmlLayer: null
        });
        _defineProperty(_this, "setKmlLayerCallback", function() {
            if (_this.state.kmlLayer !== null && _this.props.onLoad) {
                _this.props.onLoad(_this.state.kmlLayer);
            }
        });
        return _this;
    }
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_create_class$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(KmlLayer, [
        {
            key: "componentDidMount",
            value: function componentDidMount() {
                var kmlLayer = new google.maps.KmlLayer(_objectSpread$4(_objectSpread$4({}, this.props.options), {}, {
                    map: this.context
                }));
                this.registeredEvents = applyUpdatersToPropsAndRegisterEvents({
                    updaterMap: updaterMap$6,
                    eventMap: eventMap$6,
                    prevProps: {},
                    nextProps: this.props,
                    instance: kmlLayer
                });
                this.setState(function setLmlLayer() {
                    return {
                        kmlLayer: kmlLayer
                    };
                }, this.setKmlLayerCallback);
            }
        },
        {
            key: "componentDidUpdate",
            value: function componentDidUpdate(prevProps) {
                if (this.state.kmlLayer !== null) {
                    unregisterEvents(this.registeredEvents);
                    this.registeredEvents = applyUpdatersToPropsAndRegisterEvents({
                        updaterMap: updaterMap$6,
                        eventMap: eventMap$6,
                        prevProps: prevProps,
                        nextProps: this.props,
                        instance: this.state.kmlLayer
                    });
                }
            }
        },
        {
            key: "componentWillUnmount",
            value: function componentWillUnmount() {
                if (this.state.kmlLayer !== null) {
                    if (this.props.onUnmount) {
                        this.props.onUnmount(this.state.kmlLayer);
                    }
                    unregisterEvents(this.registeredEvents);
                    this.state.kmlLayer.setMap(null);
                }
            }
        },
        {
            key: "render",
            value: function render() {
                return null;
            }
        }
    ]);
    return KmlLayer;
}(__TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["PureComponent"]);
_defineProperty(KmlLayer, "contextType", MapContext);
function getOffsetOverride(containerElement, getPixelPositionOffset) {
    return typeof getPixelPositionOffset === 'function' ? getPixelPositionOffset(containerElement.offsetWidth, containerElement.offsetHeight) : {
        x: 0,
        y: 0
    };
}
// eslint-disable-next-line @typescript-eslint/no-explicit-any
function createLatLng(inst, Type) {
    return new Type(inst.lat, inst.lng);
}
// eslint-disable-next-line @typescript-eslint/no-explicit-any
function createLatLngBounds(inst, Type) {
    return new Type(new google.maps.LatLng(inst.ne.lat, inst.ne.lng), new google.maps.LatLng(inst.sw.lat, inst.sw.lng));
}
// eslint-disable-next-line @typescript-eslint/no-explicit-any
function ensureOfType(inst, // eslint-disable-next-line @typescript-eslint/no-explicit-any
type, // eslint-disable-next-line @typescript-eslint/no-explicit-any
factory) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_instanceof$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(inst, type) ? inst : factory(inst, type);
}
function ensureOfTypeBounds(inst, // eslint-disable-next-line @typescript-eslint/no-explicit-any
type, // eslint-disable-next-line @typescript-eslint/no-explicit-any
factory) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_instanceof$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(inst, type) ? inst : factory(inst, type);
}
function getLayoutStylesByBounds(mapCanvasProjection, offset, bounds) {
    var ne = mapCanvasProjection && mapCanvasProjection.fromLatLngToDivPixel(bounds.getNorthEast());
    var sw = mapCanvasProjection && mapCanvasProjection.fromLatLngToDivPixel(bounds.getSouthWest());
    if (ne && sw) {
        return {
            left: "".concat(sw.x + offset.x, "px"),
            top: "".concat(ne.y + offset.y, "px"),
            width: "".concat(ne.x - sw.x - offset.x, "px"),
            height: "".concat(sw.y - ne.y - offset.y, "px")
        };
    }
    return {
        left: '-9999px',
        top: '-9999px'
    };
}
function getLayoutStylesByPosition(mapCanvasProjection, offset, position) {
    var point = mapCanvasProjection && mapCanvasProjection.fromLatLngToDivPixel(position);
    if (point) {
        var x = point.x, y = point.y;
        return {
            left: "".concat(x + offset.x, "px"),
            top: "".concat(y + offset.y, "px")
        };
    }
    return {
        left: '-9999px',
        top: '-9999px'
    };
}
function getLayoutStyles(mapCanvasProjection, offset, bounds, position) {
    return bounds !== undefined ? getLayoutStylesByBounds(mapCanvasProjection, offset, ensureOfTypeBounds(bounds, google.maps.LatLngBounds, createLatLngBounds)) : getLayoutStylesByPosition(mapCanvasProjection, offset, ensureOfType(position, google.maps.LatLng, createLatLng));
}
function arePositionsEqual(currentPosition, previousPosition) {
    return currentPosition.left === previousPosition.left && currentPosition.top === previousPosition.top && currentPosition.width === previousPosition.height && currentPosition.height === previousPosition.height;
}
function ownKeys$3(e, r) {
    var t = Object.keys(e);
    if (Object.getOwnPropertySymbols) {
        var o = Object.getOwnPropertySymbols(e);
        r && (o = o.filter(function(r) {
            return Object.getOwnPropertyDescriptor(e, r).enumerable;
        })), t.push.apply(t, o);
    }
    return t;
}
function _objectSpread$3(e) {
    for(var r = 1; r < arguments.length; r++){
        var t = null != arguments[r] ? arguments[r] : {};
        r % 2 ? ownKeys$3(Object(t), !0).forEach(function(r) {
            _defineProperty(e, r, t[r]);
        }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys$3(Object(t)).forEach(function(r) {
            Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r));
        });
    }
    return e;
}
function createOverlay(container, pane, position, bounds, getPixelPositionOffset) {
    var Overlay = /*#__PURE__*/ function(_google_maps_OverlayView) {
        "use strict";
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_inherits$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(Overlay, _google_maps_OverlayView);
        function Overlay(container, pane, position, bounds) {
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_class_call_check$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(this, Overlay);
            var _this;
            _this = (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_call_super$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(this, Overlay);
            _this.container = container;
            _this.pane = pane;
            _this.position = position;
            _this.bounds = bounds;
            return _this;
        }
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_create_class$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(Overlay, [
            {
                key: "onAdd",
                value: function onAdd() {
                    var _this$getPanes;
                    var _$pane = (_this$getPanes = this.getPanes()) === null || _this$getPanes === void 0 ? void 0 : _this$getPanes[this.pane];
                    _$pane === null || _$pane === void 0 || _$pane.appendChild(this.container);
                }
            },
            {
                key: "draw",
                value: function draw() {
                    var projection = this.getProjection();
                    var offset = _objectSpread$3({}, this.container ? getOffsetOverride(this.container, getPixelPositionOffset) : {
                        x: 0,
                        y: 0
                    });
                    var layoutStyles = getLayoutStyles(projection, offset, this.bounds, this.position);
                    var _iteratorNormalCompletion = true, _didIteratorError = false, _iteratorError = undefined;
                    try {
                        for(var _iterator = Object.entries(layoutStyles)[Symbol.iterator](), _step; !(_iteratorNormalCompletion = (_step = _iterator.next()).done); _iteratorNormalCompletion = true){
                            var _step_value = (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_sliced_to_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(_step.value, 2), key = _step_value[0], value = _step_value[1];
                            // eslint-disable-next-line @typescript-eslint/ban-ts-comment
                            // @ts-ignore
                            this.container.style[key] = value;
                        }
                    } catch (err) {
                        _didIteratorError = true;
                        _iteratorError = err;
                    } finally{
                        try {
                            if (!_iteratorNormalCompletion && _iterator["return"] != null) {
                                _iterator["return"]();
                            }
                        } finally{
                            if (_didIteratorError) {
                                throw _iteratorError;
                            }
                        }
                    }
                }
            },
            {
                key: "onRemove",
                value: function onRemove() {
                    if (this.container.parentNode !== null) {
                        this.container.parentNode.removeChild(this.container);
                    }
                }
            }
        ]);
        return Overlay;
    }(google.maps.OverlayView);
    return new Overlay(container, pane, position, bounds);
}
function ownKeys$2(e, r) {
    var t = Object.keys(e);
    if (Object.getOwnPropertySymbols) {
        var o = Object.getOwnPropertySymbols(e);
        r && (o = o.filter(function(r) {
            return Object.getOwnPropertyDescriptor(e, r).enumerable;
        })), t.push.apply(t, o);
    }
    return t;
}
function _objectSpread$2(e) {
    for(var r = 1; r < arguments.length; r++){
        var t = null != arguments[r] ? arguments[r] : {};
        r % 2 ? ownKeys$2(Object(t), !0).forEach(function(r) {
            _defineProperty(e, r, t[r]);
        }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys$2(Object(t)).forEach(function(r) {
            Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r));
        });
    }
    return e;
}
function convertToLatLngString(latLngLike) {
    if (!latLngLike) {
        return '';
    }
    var latLng = (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_instanceof$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(latLngLike, google.maps.LatLng) ? latLngLike : new google.maps.LatLng(latLngLike.lat, latLngLike.lng);
    return latLng + '';
}
function convertToLatLngBoundsString(latLngBoundsLike) {
    if (!latLngBoundsLike) {
        return '';
    }
    var latLngBounds = (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_instanceof$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(latLngBoundsLike, google.maps.LatLngBounds) ? latLngBoundsLike : new google.maps.LatLngBounds(new google.maps.LatLng(latLngBoundsLike.south, latLngBoundsLike.east), new google.maps.LatLng(latLngBoundsLike.north, latLngBoundsLike.west));
    return latLngBounds + '';
}
var FLOAT_PANE = "floatPane";
var MAP_PANE = "mapPane";
var MARKER_LAYER = "markerLayer";
var OVERLAY_LAYER = "overlayLayer";
var OVERLAY_MOUSE_TARGET = "overlayMouseTarget";
function OverlayViewFunctional(_ref) {
    var position = _ref.position, bounds = _ref.bounds, mapPaneName = _ref.mapPaneName, zIndex = _ref.zIndex, onLoad = _ref.onLoad, onUnmount = _ref.onUnmount, getPixelPositionOffset = _ref.getPixelPositionOffset, children = _ref.children;
    var map = (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useContext"])(MapContext);
    var container = (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "OverlayViewFunctional.useMemo[container]": function() {
            var div = document.createElement('div');
            div.style.position = 'absolute';
            return div;
        }
    }["OverlayViewFunctional.useMemo[container]"], []);
    var overlay = (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "OverlayViewFunctional.useMemo[overlay]": function() {
            return createOverlay(container, mapPaneName, position, bounds, getPixelPositionOffset);
        }
    }["OverlayViewFunctional.useMemo[overlay]"], [
        container,
        mapPaneName,
        position,
        bounds
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "OverlayViewFunctional.useEffect": function() {
            onLoad === null || onLoad === void 0 || onLoad(overlay);
            overlay === null || overlay === void 0 || overlay.setMap(map);
            return ({
                "OverlayViewFunctional.useEffect": function() {
                    onUnmount === null || onUnmount === void 0 || onUnmount(overlay);
                    overlay === null || overlay === void 0 || overlay.setMap(null);
                }
            })["OverlayViewFunctional.useEffect"];
        }
    }["OverlayViewFunctional.useEffect"], [
        map,
        overlay
    ]);
    // to move the container to the foreground and background
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "OverlayViewFunctional.useEffect": function() {
            container.style.zIndex = "".concat(zIndex);
        }
    }["OverlayViewFunctional.useEffect"], [
        zIndex,
        container
    ]);
    return __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2d$dom$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createPortal"](children, container);
}
var OverlayViewF = (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["memo"])(OverlayViewFunctional);
var OverlayView = /*#__PURE__*/ function(PureComponent) {
    "use strict";
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_inherits$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(OverlayView, PureComponent);
    function OverlayView(props) {
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_class_call_check$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(this, OverlayView);
        var _this;
        _this = (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_call_super$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(this, OverlayView, [
            props
        ]);
        _defineProperty(_this, "state", {
            paneEl: null,
            containerStyle: {
                // set initial position
                position: 'absolute'
            }
        });
        _defineProperty(_this, "updatePane", function() {
            var mapPaneName = _this.props.mapPaneName;
            // https://developers.google.com/maps/documentation/javascript/3.exp/reference#MapPanes
            var mapPanes = _this.overlayView.getPanes();
            invariant(!!mapPaneName, "OverlayView requires props.mapPaneName but got %s", mapPaneName);
            if (mapPanes) {
                _this.setState({
                    paneEl: mapPanes[mapPaneName]
                });
            } else {
                _this.setState({
                    paneEl: null
                });
            }
        });
        _defineProperty(_this, "onAdd", function() {
            var _this$props$onLoad, _this$props;
            _this.updatePane();
            (_this$props$onLoad = (_this$props = _this.props).onLoad) === null || _this$props$onLoad === void 0 || _this$props$onLoad.call(_this$props, _this.overlayView);
        });
        _defineProperty(_this, "onPositionElement", function() {
            var mapCanvasProjection = _this.overlayView.getProjection();
            var offset = _objectSpread$2({
                x: 0,
                y: 0
            }, _this.containerRef.current ? getOffsetOverride(_this.containerRef.current, _this.props.getPixelPositionOffset) : {});
            var layoutStyles = getLayoutStyles(mapCanvasProjection, offset, _this.props.bounds, _this.props.position);
            if (!arePositionsEqual(layoutStyles, {
                // eslint-disable-next-line @typescript-eslint/ban-ts-comment
                // @ts-ignore
                left: _this.state.containerStyle.left,
                // eslint-disable-next-line @typescript-eslint/ban-ts-comment
                // @ts-ignore
                top: _this.state.containerStyle.top,
                // eslint-disable-next-line @typescript-eslint/ban-ts-comment
                // @ts-ignore
                width: _this.state.containerStyle.width,
                // eslint-disable-next-line @typescript-eslint/ban-ts-comment
                // @ts-ignore
                height: _this.state.containerStyle.height
            })) {
                var _layoutStyles$top, _layoutStyles$left, _layoutStyles$width, _layoutStyles$height;
                _this.setState({
                    containerStyle: {
                        top: (_layoutStyles$top = layoutStyles.top) !== null && _layoutStyles$top !== void 0 ? _layoutStyles$top : 0,
                        left: (_layoutStyles$left = layoutStyles.left) !== null && _layoutStyles$left !== void 0 ? _layoutStyles$left : 0,
                        width: (_layoutStyles$width = layoutStyles.width) !== null && _layoutStyles$width !== void 0 ? _layoutStyles$width : 0,
                        height: (_layoutStyles$height = layoutStyles.height) !== null && _layoutStyles$height !== void 0 ? _layoutStyles$height : 0,
                        position: 'absolute'
                    }
                });
            }
        });
        _defineProperty(_this, "draw", function() {
            _this.onPositionElement();
        });
        _defineProperty(_this, "onRemove", function() {
            var _this$props$onUnmount, _this$props2;
            _this.setState(function() {
                return {
                    paneEl: null
                };
            });
            (_this$props$onUnmount = (_this$props2 = _this.props).onUnmount) === null || _this$props$onUnmount === void 0 || _this$props$onUnmount.call(_this$props2, _this.overlayView);
        });
        _this.containerRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createRef"])();
        // You must implement three methods: onAdd(), draw(), and onRemove().
        var overlayView = new google.maps.OverlayView();
        overlayView.onAdd = _this.onAdd;
        overlayView.draw = _this.draw;
        overlayView.onRemove = _this.onRemove;
        _this.overlayView = overlayView;
        return _this;
    }
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_create_class$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(OverlayView, [
        {
            key: "componentDidMount",
            value: function componentDidMount() {
                this.overlayView.setMap(this.context);
            }
        },
        {
            key: "componentDidUpdate",
            value: function componentDidUpdate(prevProps) {
                var prevPositionString = convertToLatLngString(prevProps.position);
                var positionString = convertToLatLngString(this.props.position);
                var prevBoundsString = convertToLatLngBoundsString(prevProps.bounds);
                var boundsString = convertToLatLngBoundsString(this.props.bounds);
                if (prevPositionString !== positionString || prevBoundsString !== boundsString) {
                    this.overlayView.draw();
                }
                if (prevProps.mapPaneName !== this.props.mapPaneName) {
                    this.updatePane();
                }
            }
        },
        {
            key: "componentWillUnmount",
            value: function componentWillUnmount() {
                this.overlayView.setMap(null);
            }
        },
        {
            key: "render",
            value: function render() {
                var paneEl = this.state.paneEl;
                if (paneEl) {
                    return __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2d$dom$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createPortal"]((0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])("div", {
                        ref: this.containerRef,
                        style: this.state.containerStyle,
                        children: __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Children"].only(this.props.children)
                    }), paneEl);
                } else {
                    return null;
                }
            }
        }
    ]);
    return OverlayView;
}(__TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["PureComponent"]);
_defineProperty(OverlayView, "FLOAT_PANE", "floatPane");
_defineProperty(OverlayView, "MAP_PANE", "mapPane");
_defineProperty(OverlayView, "MARKER_LAYER", "markerLayer");
_defineProperty(OverlayView, "OVERLAY_LAYER", "overlayLayer");
_defineProperty(OverlayView, "OVERLAY_MOUSE_TARGET", "overlayMouseTarget");
_defineProperty(OverlayView, "contextType", MapContext);
function noop() {
    return;
}
function ownKeys$1(e, r) {
    var t = Object.keys(e);
    if (Object.getOwnPropertySymbols) {
        var o = Object.getOwnPropertySymbols(e);
        r && (o = o.filter(function(r) {
            return Object.getOwnPropertyDescriptor(e, r).enumerable;
        })), t.push.apply(t, o);
    }
    return t;
}
function _objectSpread$1(e) {
    for(var r = 1; r < arguments.length; r++){
        var t = null != arguments[r] ? arguments[r] : {};
        r % 2 ? ownKeys$1(Object(t), !0).forEach(function(r) {
            _defineProperty(e, r, t[r]);
        }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys$1(Object(t)).forEach(function(r) {
            Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r));
        });
    }
    return e;
}
var eventMap$5 = {
    onDblClick: 'dblclick',
    onClick: 'click'
};
var updaterMap$5 = {
    opacity: function opacity(instance, _opacity) {
        instance.setOpacity(_opacity);
    }
};
function GroundOverlayFunctional(_ref) {
    var url = _ref.url, bounds = _ref.bounds, options = _ref.options, visible = _ref.visible;
    var map = (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useContext"])(MapContext);
    var imageBounds = new google.maps.LatLngBounds(new google.maps.LatLng(bounds.south, bounds.west), new google.maps.LatLng(bounds.north, bounds.east));
    var groundOverlay = (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "GroundOverlayFunctional.useMemo[groundOverlay]": function() {
            return new google.maps.GroundOverlay(url, imageBounds, options);
        }
    }["GroundOverlayFunctional.useMemo[groundOverlay]"], []);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "GroundOverlayFunctional.useEffect": function() {
            if (groundOverlay !== null) {
                groundOverlay.setMap(map);
            }
        }
    }["GroundOverlayFunctional.useEffect"], [
        map
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "GroundOverlayFunctional.useEffect": function() {
            if (typeof url !== 'undefined' && groundOverlay !== null) {
                groundOverlay.set('url', url);
                groundOverlay.setMap(map);
            }
        }
    }["GroundOverlayFunctional.useEffect"], [
        groundOverlay,
        url
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "GroundOverlayFunctional.useEffect": function() {
            if (typeof visible !== 'undefined' && groundOverlay !== null) {
                groundOverlay.setOpacity(visible ? 1 : 0);
            }
        }
    }["GroundOverlayFunctional.useEffect"], [
        groundOverlay,
        visible
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "GroundOverlayFunctional.useEffect": function() {
            var newBounds = new google.maps.LatLngBounds(new google.maps.LatLng(bounds.south, bounds.west), new google.maps.LatLng(bounds.north, bounds.east));
            if (typeof bounds !== 'undefined' && groundOverlay !== null) {
                groundOverlay.set('bounds', newBounds);
                groundOverlay.setMap(map);
            }
        }
    }["GroundOverlayFunctional.useEffect"], [
        groundOverlay,
        bounds
    ]);
    return null;
}
var GroundOverlayF = (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["memo"])(GroundOverlayFunctional);
var GroundOverlay = /*#__PURE__*/ function(PureComponent) {
    "use strict";
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_inherits$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(GroundOverlay, PureComponent);
    function GroundOverlay() {
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_class_call_check$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(this, GroundOverlay);
        var _this;
        _this = (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_call_super$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(this, GroundOverlay, arguments);
        _defineProperty(_this, "registeredEvents", []);
        _defineProperty(_this, "state", {
            groundOverlay: null
        });
        _defineProperty(_this, "setGroundOverlayCallback", function() {
            if (_this.state.groundOverlay !== null && _this.props.onLoad) {
                _this.props.onLoad(_this.state.groundOverlay);
            }
        });
        return _this;
    }
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_create_class$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(GroundOverlay, [
        {
            key: "componentDidMount",
            value: function componentDidMount() {
                invariant(!!this.props.url || !!this.props.bounds, "For GroundOverlay, url and bounds are passed in to constructor and are immutable after instantiated. This is the behavior of Google Maps JavaScript API v3 ( See https://developers.google.com/maps/documentation/javascript/reference#GroundOverlay) Hence, use the corresponding two props provided by `react-google-maps-api`, url and bounds. In some cases, you'll need the GroundOverlay component to reflect the changes of url and bounds. You can leverage the React's key property to remount the component. Typically, just `key={url}` would serve your need. See https://github.com/tomchentw/react-google-maps/issues/655");
                var groundOverlay = new google.maps.GroundOverlay(this.props.url, this.props.bounds, _objectSpread$1(_objectSpread$1({}, this.props.options), {}, {
                    map: this.context
                }));
                this.registeredEvents = applyUpdatersToPropsAndRegisterEvents({
                    updaterMap: updaterMap$5,
                    eventMap: eventMap$5,
                    prevProps: {},
                    nextProps: this.props,
                    instance: groundOverlay
                });
                this.setState(function setGroundOverlay() {
                    return {
                        groundOverlay: groundOverlay
                    };
                }, this.setGroundOverlayCallback);
            }
        },
        {
            key: "componentDidUpdate",
            value: function componentDidUpdate(prevProps) {
                if (this.state.groundOverlay !== null) {
                    unregisterEvents(this.registeredEvents);
                    this.registeredEvents = applyUpdatersToPropsAndRegisterEvents({
                        updaterMap: updaterMap$5,
                        eventMap: eventMap$5,
                        prevProps: prevProps,
                        nextProps: this.props,
                        instance: this.state.groundOverlay
                    });
                }
            }
        },
        {
            key: "componentWillUnmount",
            value: function componentWillUnmount() {
                if (this.state.groundOverlay) {
                    if (this.props.onUnmount) {
                        this.props.onUnmount(this.state.groundOverlay);
                    }
                    this.state.groundOverlay.setMap(null);
                }
            }
        },
        {
            key: "render",
            value: function render() {
                return null;
            }
        }
    ]);
    return GroundOverlay;
}(__TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["PureComponent"]);
_defineProperty(GroundOverlay, "defaultProps", {
    onLoad: noop
});
_defineProperty(GroundOverlay, "contextType", MapContext);
function ownKeys(e, r) {
    var t = Object.keys(e);
    if (Object.getOwnPropertySymbols) {
        var o = Object.getOwnPropertySymbols(e);
        r && (o = o.filter(function(r) {
            return Object.getOwnPropertyDescriptor(e, r).enumerable;
        })), t.push.apply(t, o);
    }
    return t;
}
function _objectSpread(e) {
    for(var r = 1; r < arguments.length; r++){
        var t = null != arguments[r] ? arguments[r] : {};
        r % 2 ? ownKeys(Object(t), !0).forEach(function(r) {
            _defineProperty(e, r, t[r]);
        }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function(r) {
            Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r));
        });
    }
    return e;
}
var eventMap$4 = {};
var updaterMap$4 = {
    data: function data(instance, _data) {
        instance.setData(_data);
    },
    map: function map(instance, _map) {
        instance.setMap(_map);
    },
    options: function options(instance, _options) {
        instance.setOptions(_options);
    }
};
function HeatmapLayerFunctional(_ref) {
    var data = _ref.data, onLoad = _ref.onLoad, onUnmount = _ref.onUnmount, options = _ref.options;
    var map = (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useContext"])(MapContext);
    var _useState = (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_sliced_to_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null), 2), instance = _useState[0], setInstance = _useState[1];
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "HeatmapLayerFunctional.useEffect": function() {
            if (!google.maps.visualization) {
                invariant(!!google.maps.visualization, 'Did you include prop libraries={["visualization"]} in useJsApiScript? %s', google.maps.visualization);
            }
        }
    }["HeatmapLayerFunctional.useEffect"], []);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "HeatmapLayerFunctional.useEffect": function() {
            invariant(!!data, 'data property is required in HeatmapLayer %s', data);
        }
    }["HeatmapLayerFunctional.useEffect"], [
        data
    ]);
    // Order does matter
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "HeatmapLayerFunctional.useEffect": function() {
            if (instance !== null) {
                instance.setMap(map);
            }
        }
    }["HeatmapLayerFunctional.useEffect"], [
        map
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "HeatmapLayerFunctional.useEffect": function() {
            if (options && instance !== null) {
                instance.setOptions(options);
            }
        }
    }["HeatmapLayerFunctional.useEffect"], [
        instance,
        options
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "HeatmapLayerFunctional.useEffect": function() {
            var heatmapLayer = new google.maps.visualization.HeatmapLayer(_objectSpread(_objectSpread({}, options), {}, {
                data: data,
                map: map
            }));
            setInstance(heatmapLayer);
            if (onLoad) {
                onLoad(heatmapLayer);
            }
            return ({
                "HeatmapLayerFunctional.useEffect": function() {
                    if (instance !== null) {
                        if (onUnmount) {
                            onUnmount(instance);
                        }
                        instance.setMap(null);
                    }
                }
            })["HeatmapLayerFunctional.useEffect"];
        }
    }["HeatmapLayerFunctional.useEffect"], []);
    return null;
}
var HeatmapLayerF = (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["memo"])(HeatmapLayerFunctional);
var HeatmapLayer = /*#__PURE__*/ function(PureComponent) {
    "use strict";
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_inherits$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(HeatmapLayer, PureComponent);
    function HeatmapLayer() {
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_class_call_check$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(this, HeatmapLayer);
        var _this;
        _this = (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_call_super$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(this, HeatmapLayer, arguments);
        _defineProperty(_this, "registeredEvents", []);
        _defineProperty(_this, "state", {
            heatmapLayer: null
        });
        _defineProperty(_this, "setHeatmapLayerCallback", function() {
            if (_this.state.heatmapLayer !== null && _this.props.onLoad) {
                _this.props.onLoad(_this.state.heatmapLayer);
            }
        });
        return _this;
    }
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_create_class$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(HeatmapLayer, [
        {
            key: "componentDidMount",
            value: function componentDidMount() {
                invariant(!!google.maps.visualization, 'Did you include prop libraries={["visualization"]} to <LoadScript />? %s', google.maps.visualization);
                invariant(!!this.props.data, 'data property is required in HeatmapLayer %s', this.props.data);
                var heatmapLayer = new google.maps.visualization.HeatmapLayer(_objectSpread(_objectSpread({}, this.props.options), {}, {
                    data: this.props.data,
                    map: this.context
                }));
                this.registeredEvents = applyUpdatersToPropsAndRegisterEvents({
                    updaterMap: updaterMap$4,
                    eventMap: eventMap$4,
                    prevProps: {},
                    nextProps: this.props,
                    instance: heatmapLayer
                });
                this.setState(function setHeatmapLayer() {
                    return {
                        heatmapLayer: heatmapLayer
                    };
                }, this.setHeatmapLayerCallback);
            }
        },
        {
            key: "componentDidUpdate",
            value: function componentDidUpdate(prevProps) {
                unregisterEvents(this.registeredEvents);
                this.registeredEvents = applyUpdatersToPropsAndRegisterEvents({
                    updaterMap: updaterMap$4,
                    eventMap: eventMap$4,
                    prevProps: prevProps,
                    nextProps: this.props,
                    instance: this.state.heatmapLayer
                });
            }
        },
        {
            key: "componentWillUnmount",
            value: function componentWillUnmount() {
                if (this.state.heatmapLayer !== null) {
                    if (this.props.onUnmount) {
                        this.props.onUnmount(this.state.heatmapLayer);
                    }
                    unregisterEvents(this.registeredEvents);
                    this.state.heatmapLayer.setMap(null);
                }
            }
        },
        {
            key: "render",
            value: function render() {
                return null;
            }
        }
    ]);
    return HeatmapLayer;
}(__TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["PureComponent"]);
_defineProperty(HeatmapLayer, "contextType", MapContext);
var eventMap$3 = {
    onCloseClick: 'closeclick',
    onPanoChanged: 'pano_changed',
    onPositionChanged: 'position_changed',
    onPovChanged: 'pov_changed',
    onResize: 'resize',
    onStatusChanged: 'status_changed',
    onVisibleChanged: 'visible_changed',
    onZoomChanged: 'zoom_changed'
};
var updaterMap$3 = {
    register: function register(instance, provider, options) {
        instance.registerPanoProvider(provider, options);
    },
    links: function links(instance, _links) {
        instance.setLinks(_links);
    },
    motionTracking: function motionTracking(instance, _motionTracking) {
        instance.setMotionTracking(_motionTracking);
    },
    options: function options(instance, _options) {
        instance.setOptions(_options);
    },
    pano: function pano(instance, _pano) {
        instance.setPano(_pano);
    },
    position: function position(instance, _position1) {
        instance.setPosition(_position1);
    },
    pov: function pov(instance, _pov) {
        instance.setPov(_pov);
    },
    visible: function visible(instance, _visible) {
        instance.setVisible(_visible);
    },
    zoom: function zoom(instance, _zoom) {
        instance.setZoom(_zoom);
    }
};
var StreetViewPanorama = /*#__PURE__*/ function(PureComponent) {
    "use strict";
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_inherits$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(StreetViewPanorama, PureComponent);
    function StreetViewPanorama() {
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_class_call_check$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(this, StreetViewPanorama);
        var _this;
        _this = (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_call_super$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(this, StreetViewPanorama, arguments);
        _defineProperty(_this, "registeredEvents", []);
        _defineProperty(_this, "state", {
            streetViewPanorama: null
        });
        _defineProperty(_this, "setStreetViewPanoramaCallback", function() {
            if (_this.state.streetViewPanorama !== null && _this.props.onLoad) {
                _this.props.onLoad(_this.state.streetViewPanorama);
            }
        });
        return _this;
    }
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_create_class$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(StreetViewPanorama, [
        {
            key: "componentDidMount",
            value: function componentDidMount() {
                var _this$context$getStre, _this$context;
                var streetViewPanorama = (_this$context$getStre = (_this$context = this.context) === null || _this$context === void 0 ? void 0 : _this$context.getStreetView()) !== null && _this$context$getStre !== void 0 ? _this$context$getStre : null;
                this.registeredEvents = applyUpdatersToPropsAndRegisterEvents({
                    updaterMap: updaterMap$3,
                    eventMap: eventMap$3,
                    prevProps: {},
                    nextProps: this.props,
                    instance: streetViewPanorama
                });
                this.setState(function() {
                    return {
                        streetViewPanorama: streetViewPanorama
                    };
                }, this.setStreetViewPanoramaCallback);
            }
        },
        {
            key: "componentDidUpdate",
            value: function componentDidUpdate(prevProps) {
                if (this.state.streetViewPanorama !== null) {
                    unregisterEvents(this.registeredEvents);
                    this.registeredEvents = applyUpdatersToPropsAndRegisterEvents({
                        updaterMap: updaterMap$3,
                        eventMap: eventMap$3,
                        prevProps: prevProps,
                        nextProps: this.props,
                        instance: this.state.streetViewPanorama
                    });
                }
            }
        },
        {
            key: "componentWillUnmount",
            value: function componentWillUnmount() {
                if (this.state.streetViewPanorama !== null) {
                    if (this.props.onUnmount) {
                        this.props.onUnmount(this.state.streetViewPanorama);
                    }
                    unregisterEvents(this.registeredEvents);
                    this.state.streetViewPanorama.setVisible(false);
                }
            }
        },
        {
            key: "render",
            value: function render() {
                return null;
            }
        }
    ]);
    return StreetViewPanorama;
}(__TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["PureComponent"]);
_defineProperty(StreetViewPanorama, "contextType", MapContext);
var StreetViewService = /*#__PURE__*/ function(PureComponent) {
    "use strict";
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_inherits$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(StreetViewService, PureComponent);
    function StreetViewService() {
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_class_call_check$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(this, StreetViewService);
        var _this;
        _this = (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_call_super$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(this, StreetViewService, arguments);
        _defineProperty(_this, "state", {
            streetViewService: null
        });
        _defineProperty(_this, "setStreetViewServiceCallback", function() {
            if (_this.state.streetViewService !== null && _this.props.onLoad) {
                _this.props.onLoad(_this.state.streetViewService);
            }
        });
        return _this;
    }
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_create_class$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(StreetViewService, [
        {
            key: "componentDidMount",
            value: function componentDidMount() {
                var streetViewService = new google.maps.StreetViewService();
                this.setState(function setStreetViewService() {
                    return {
                        streetViewService: streetViewService
                    };
                }, this.setStreetViewServiceCallback);
            }
        },
        {
            key: "componentWillUnmount",
            value: function componentWillUnmount() {
                if (this.state.streetViewService !== null && this.props.onUnmount) {
                    this.props.onUnmount(this.state.streetViewService);
                }
            }
        },
        {
            key: "render",
            value: function render() {
                return null;
            }
        }
    ]);
    return StreetViewService;
}(__TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["PureComponent"]);
_defineProperty(StreetViewService, "contextType", MapContext);
var DirectionsService = /*#__PURE__*/ function(PureComponent) {
    "use strict";
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_inherits$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(DirectionsService, PureComponent);
    function DirectionsService() {
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_class_call_check$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(this, DirectionsService);
        var _this;
        _this = (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_call_super$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(this, DirectionsService, arguments);
        _defineProperty(_this, "state", {
            directionsService: null
        });
        _defineProperty(_this, "setDirectionsServiceCallback", function() {
            if (_this.state.directionsService !== null && _this.props.onLoad) {
                _this.props.onLoad(_this.state.directionsService);
            }
        });
        return _this;
    }
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_create_class$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(DirectionsService, [
        {
            key: "componentDidMount",
            value: function componentDidMount() {
                invariant(!!this.props.options, 'DirectionsService expected options object as parameter, but got %s', this.props.options);
                var directionsService = new google.maps.DirectionsService();
                this.setState(function setDirectionsService() {
                    return {
                        directionsService: directionsService
                    };
                }, this.setDirectionsServiceCallback);
            }
        },
        {
            key: "componentDidUpdate",
            value: function componentDidUpdate() {
                if (this.state.directionsService !== null) {
                    this.state.directionsService.route(this.props.options, this.props.callback);
                }
            }
        },
        {
            key: "componentWillUnmount",
            value: function componentWillUnmount() {
                if (this.state.directionsService !== null) {
                    if (this.props.onUnmount) {
                        this.props.onUnmount(this.state.directionsService);
                    }
                }
            }
        },
        {
            key: "render",
            value: function render() {
                return null;
            }
        }
    ]);
    return DirectionsService;
}(__TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["PureComponent"]);
var eventMap$2 = {
    onDirectionsChanged: 'directions_changed'
};
var updaterMap$2 = {
    directions: function directions(instance, _directions) {
        instance.setDirections(_directions);
    },
    map: function map(instance, _map) {
        instance.setMap(_map);
    },
    options: function options(instance, _options) {
        instance.setOptions(_options);
    },
    panel: function panel(instance, _panel) {
        instance.setPanel(_panel);
    },
    routeIndex: function routeIndex(instance, _routeIndex) {
        instance.setRouteIndex(_routeIndex);
    }
};
var DirectionsRenderer = /*#__PURE__*/ function(PureComponent) {
    "use strict";
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_inherits$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(DirectionsRenderer, PureComponent);
    function DirectionsRenderer() {
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_class_call_check$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(this, DirectionsRenderer);
        var _this;
        _this = (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_call_super$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(this, DirectionsRenderer, arguments);
        _defineProperty(_this, "registeredEvents", []);
        _defineProperty(_this, "state", {
            directionsRenderer: null
        });
        _defineProperty(_this, "setDirectionsRendererCallback", function() {
            if (_this.state.directionsRenderer !== null) {
                _this.state.directionsRenderer.setMap(_this.context);
                if (_this.props.onLoad) {
                    _this.props.onLoad(_this.state.directionsRenderer);
                }
            }
        });
        return _this;
    }
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_create_class$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(DirectionsRenderer, [
        {
            key: "componentDidMount",
            value: function componentDidMount() {
                var directionsRenderer = new google.maps.DirectionsRenderer(this.props.options);
                this.registeredEvents = applyUpdatersToPropsAndRegisterEvents({
                    updaterMap: updaterMap$2,
                    eventMap: eventMap$2,
                    prevProps: {},
                    nextProps: this.props,
                    instance: directionsRenderer
                });
                this.setState(function setDirectionsRenderer() {
                    return {
                        directionsRenderer: directionsRenderer
                    };
                }, this.setDirectionsRendererCallback);
            }
        },
        {
            key: "componentDidUpdate",
            value: function componentDidUpdate(prevProps) {
                if (this.state.directionsRenderer !== null) {
                    unregisterEvents(this.registeredEvents);
                    this.registeredEvents = applyUpdatersToPropsAndRegisterEvents({
                        updaterMap: updaterMap$2,
                        eventMap: eventMap$2,
                        prevProps: prevProps,
                        nextProps: this.props,
                        instance: this.state.directionsRenderer
                    });
                }
            }
        },
        {
            key: "componentWillUnmount",
            value: function componentWillUnmount() {
                if (this.state.directionsRenderer !== null) {
                    if (this.props.onUnmount) {
                        this.props.onUnmount(this.state.directionsRenderer);
                    }
                    unregisterEvents(this.registeredEvents);
                    if (this.state.directionsRenderer) {
                        this.state.directionsRenderer.setMap(null);
                    }
                }
            }
        },
        {
            key: "render",
            value: function render() {
                return null;
            }
        }
    ]);
    return DirectionsRenderer;
}(__TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["PureComponent"]);
_defineProperty(DirectionsRenderer, "contextType", MapContext);
var DistanceMatrixService = /*#__PURE__*/ function(PureComponent) {
    "use strict";
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_inherits$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(DistanceMatrixService, PureComponent);
    function DistanceMatrixService() {
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_class_call_check$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(this, DistanceMatrixService);
        var _this;
        _this = (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_call_super$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(this, DistanceMatrixService, arguments);
        _defineProperty(_this, "state", {
            distanceMatrixService: null
        });
        _defineProperty(_this, "setDistanceMatrixServiceCallback", function() {
            if (_this.state.distanceMatrixService !== null && _this.props.onLoad) {
                _this.props.onLoad(_this.state.distanceMatrixService);
            }
        });
        return _this;
    }
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_create_class$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(DistanceMatrixService, [
        {
            key: "componentDidMount",
            value: function componentDidMount() {
                invariant(!!this.props.options, 'DistanceMatrixService expected options object as parameter, but go %s', this.props.options);
                var distanceMatrixService = new google.maps.DistanceMatrixService();
                this.setState(function setDistanceMatrixService() {
                    return {
                        distanceMatrixService: distanceMatrixService
                    };
                }, this.setDistanceMatrixServiceCallback);
            }
        },
        {
            key: "componentDidUpdate",
            value: function componentDidUpdate() {
                if (this.state.distanceMatrixService !== null) {
                    this.state.distanceMatrixService.getDistanceMatrix(this.props.options, this.props.callback);
                }
            }
        },
        {
            key: "componentWillUnmount",
            value: function componentWillUnmount() {
                if (this.state.distanceMatrixService !== null && this.props.onUnmount) {
                    this.props.onUnmount(this.state.distanceMatrixService);
                }
            }
        },
        {
            key: "render",
            value: function render() {
                return null;
            }
        }
    ]);
    return DistanceMatrixService;
}(__TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["PureComponent"]);
var eventMap$1 = {
    onPlacesChanged: 'places_changed'
};
var updaterMap$1 = {
    bounds: function bounds(instance, _bounds) {
        instance.setBounds(_bounds);
    }
};
var StandaloneSearchBox = /*#__PURE__*/ function(PureComponent) {
    "use strict";
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_inherits$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(StandaloneSearchBox, PureComponent);
    function StandaloneSearchBox() {
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_class_call_check$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(this, StandaloneSearchBox);
        var _this;
        _this = (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_call_super$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(this, StandaloneSearchBox, arguments);
        _defineProperty(_this, "registeredEvents", []);
        _defineProperty(_this, "containerElement", (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createRef"])());
        _defineProperty(_this, "state", {
            searchBox: null
        });
        _defineProperty(_this, "setSearchBoxCallback", function() {
            if (_this.state.searchBox !== null && _this.props.onLoad) {
                _this.props.onLoad(_this.state.searchBox);
            }
        });
        return _this;
    }
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_create_class$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(StandaloneSearchBox, [
        {
            key: "componentDidMount",
            value: function componentDidMount() {
                invariant(!!google.maps.places, 'You need to provide libraries={["places"]} prop to <LoadScript /> component %s', google.maps.places);
                if (this.containerElement !== null && this.containerElement.current !== null) {
                    var input = this.containerElement.current.querySelector('input');
                    if (input !== null) {
                        var searchBox = new google.maps.places.SearchBox(input, this.props.options);
                        this.registeredEvents = applyUpdatersToPropsAndRegisterEvents({
                            updaterMap: updaterMap$1,
                            eventMap: eventMap$1,
                            prevProps: {},
                            nextProps: this.props,
                            instance: searchBox
                        });
                        this.setState(function setSearchBox() {
                            return {
                                searchBox: searchBox
                            };
                        }, this.setSearchBoxCallback);
                    }
                }
            }
        },
        {
            key: "componentDidUpdate",
            value: function componentDidUpdate(prevProps) {
                if (this.state.searchBox !== null) {
                    unregisterEvents(this.registeredEvents);
                    this.registeredEvents = applyUpdatersToPropsAndRegisterEvents({
                        updaterMap: updaterMap$1,
                        eventMap: eventMap$1,
                        prevProps: prevProps,
                        nextProps: this.props,
                        instance: this.state.searchBox
                    });
                }
            }
        },
        {
            key: "componentWillUnmount",
            value: function componentWillUnmount() {
                if (this.state.searchBox !== null) {
                    if (this.props.onUnmount) {
                        this.props.onUnmount(this.state.searchBox);
                    }
                    unregisterEvents(this.registeredEvents);
                }
            }
        },
        {
            key: "render",
            value: function render() {
                return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])("div", {
                    ref: this.containerElement,
                    children: __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Children"].only(this.props.children)
                });
            }
        }
    ]);
    return StandaloneSearchBox;
}(__TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["PureComponent"]);
_defineProperty(StandaloneSearchBox, "contextType", MapContext);
var eventMap = {
    onPlaceChanged: 'place_changed'
};
var updaterMap = {
    bounds: function bounds(instance, _bounds) {
        instance.setBounds(_bounds);
    },
    restrictions: function restrictions(instance, _restrictions) {
        instance.setComponentRestrictions(_restrictions);
    },
    fields: function fields(instance, _fields) {
        instance.setFields(_fields);
    },
    options: function options(instance, _options) {
        instance.setOptions(_options);
    },
    types: function types(instance, _types) {
        instance.setTypes(_types);
    }
};
var Autocomplete = /*#__PURE__*/ function(PureComponent) {
    "use strict";
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_inherits$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(Autocomplete, PureComponent);
    function Autocomplete() {
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_class_call_check$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(this, Autocomplete);
        var _this;
        _this = (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_call_super$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(this, Autocomplete, arguments);
        _defineProperty(_this, "registeredEvents", []);
        _defineProperty(_this, "containerElement", (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createRef"])());
        _defineProperty(_this, "state", {
            autocomplete: null
        });
        _defineProperty(_this, "setAutocompleteCallback", function() {
            if (_this.state.autocomplete !== null && _this.props.onLoad) {
                _this.props.onLoad(_this.state.autocomplete);
            }
        });
        return _this;
    }
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_create_class$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(Autocomplete, [
        {
            key: "componentDidMount",
            value: function componentDidMount() {
                var _this$containerElemen;
                invariant(!!google.maps.places, 'You need to provide libraries={["places"]} prop to <LoadScript /> component %s', google.maps.places);
                // TODO: why current could be equal null?
                var input = (_this$containerElemen = this.containerElement.current) === null || _this$containerElemen === void 0 ? void 0 : _this$containerElemen.querySelector('input');
                if (input) {
                    var autocomplete = new google.maps.places.Autocomplete(input, this.props.options);
                    this.registeredEvents = applyUpdatersToPropsAndRegisterEvents({
                        updaterMap: updaterMap,
                        eventMap: eventMap,
                        prevProps: {},
                        nextProps: this.props,
                        instance: autocomplete
                    });
                    this.setState(function() {
                        return {
                            autocomplete: autocomplete
                        };
                    }, this.setAutocompleteCallback);
                }
            }
        },
        {
            key: "componentDidUpdate",
            value: function componentDidUpdate(prevProps) {
                unregisterEvents(this.registeredEvents);
                this.registeredEvents = applyUpdatersToPropsAndRegisterEvents({
                    updaterMap: updaterMap,
                    eventMap: eventMap,
                    prevProps: prevProps,
                    nextProps: this.props,
                    instance: this.state.autocomplete
                });
            }
        },
        {
            key: "componentWillUnmount",
            value: function componentWillUnmount() {
                if (this.state.autocomplete !== null) {
                    unregisterEvents(this.registeredEvents);
                }
            }
        },
        {
            key: "render",
            value: function render() {
                return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])("div", {
                    ref: this.containerElement,
                    className: this.props.className,
                    children: __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Children"].only(this.props.children)
                });
            }
        }
    ]);
    return Autocomplete;
}(__TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["PureComponent"]);
_defineProperty(Autocomplete, "defaultProps", {
    className: ''
});
_defineProperty(Autocomplete, "contextType", MapContext);
;
 //# sourceMappingURL=esm.js.map
}),
"[project]/drivaq-web-app/node_modules/react-icons/fi/index.mjs [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

// THIS FILE IS AUTO GENERATED
__turbopack_context__.s([
    "FiActivity",
    ()=>FiActivity,
    "FiAirplay",
    ()=>FiAirplay,
    "FiAlertCircle",
    ()=>FiAlertCircle,
    "FiAlertOctagon",
    ()=>FiAlertOctagon,
    "FiAlertTriangle",
    ()=>FiAlertTriangle,
    "FiAlignCenter",
    ()=>FiAlignCenter,
    "FiAlignJustify",
    ()=>FiAlignJustify,
    "FiAlignLeft",
    ()=>FiAlignLeft,
    "FiAlignRight",
    ()=>FiAlignRight,
    "FiAnchor",
    ()=>FiAnchor,
    "FiAperture",
    ()=>FiAperture,
    "FiArchive",
    ()=>FiArchive,
    "FiArrowDown",
    ()=>FiArrowDown,
    "FiArrowDownCircle",
    ()=>FiArrowDownCircle,
    "FiArrowDownLeft",
    ()=>FiArrowDownLeft,
    "FiArrowDownRight",
    ()=>FiArrowDownRight,
    "FiArrowLeft",
    ()=>FiArrowLeft,
    "FiArrowLeftCircle",
    ()=>FiArrowLeftCircle,
    "FiArrowRight",
    ()=>FiArrowRight,
    "FiArrowRightCircle",
    ()=>FiArrowRightCircle,
    "FiArrowUp",
    ()=>FiArrowUp,
    "FiArrowUpCircle",
    ()=>FiArrowUpCircle,
    "FiArrowUpLeft",
    ()=>FiArrowUpLeft,
    "FiArrowUpRight",
    ()=>FiArrowUpRight,
    "FiAtSign",
    ()=>FiAtSign,
    "FiAward",
    ()=>FiAward,
    "FiBarChart",
    ()=>FiBarChart,
    "FiBarChart2",
    ()=>FiBarChart2,
    "FiBattery",
    ()=>FiBattery,
    "FiBatteryCharging",
    ()=>FiBatteryCharging,
    "FiBell",
    ()=>FiBell,
    "FiBellOff",
    ()=>FiBellOff,
    "FiBluetooth",
    ()=>FiBluetooth,
    "FiBold",
    ()=>FiBold,
    "FiBook",
    ()=>FiBook,
    "FiBookOpen",
    ()=>FiBookOpen,
    "FiBookmark",
    ()=>FiBookmark,
    "FiBox",
    ()=>FiBox,
    "FiBriefcase",
    ()=>FiBriefcase,
    "FiCalendar",
    ()=>FiCalendar,
    "FiCamera",
    ()=>FiCamera,
    "FiCameraOff",
    ()=>FiCameraOff,
    "FiCast",
    ()=>FiCast,
    "FiCheck",
    ()=>FiCheck,
    "FiCheckCircle",
    ()=>FiCheckCircle,
    "FiCheckSquare",
    ()=>FiCheckSquare,
    "FiChevronDown",
    ()=>FiChevronDown,
    "FiChevronLeft",
    ()=>FiChevronLeft,
    "FiChevronRight",
    ()=>FiChevronRight,
    "FiChevronUp",
    ()=>FiChevronUp,
    "FiChevronsDown",
    ()=>FiChevronsDown,
    "FiChevronsLeft",
    ()=>FiChevronsLeft,
    "FiChevronsRight",
    ()=>FiChevronsRight,
    "FiChevronsUp",
    ()=>FiChevronsUp,
    "FiChrome",
    ()=>FiChrome,
    "FiCircle",
    ()=>FiCircle,
    "FiClipboard",
    ()=>FiClipboard,
    "FiClock",
    ()=>FiClock,
    "FiCloud",
    ()=>FiCloud,
    "FiCloudDrizzle",
    ()=>FiCloudDrizzle,
    "FiCloudLightning",
    ()=>FiCloudLightning,
    "FiCloudOff",
    ()=>FiCloudOff,
    "FiCloudRain",
    ()=>FiCloudRain,
    "FiCloudSnow",
    ()=>FiCloudSnow,
    "FiCode",
    ()=>FiCode,
    "FiCodepen",
    ()=>FiCodepen,
    "FiCodesandbox",
    ()=>FiCodesandbox,
    "FiCoffee",
    ()=>FiCoffee,
    "FiColumns",
    ()=>FiColumns,
    "FiCommand",
    ()=>FiCommand,
    "FiCompass",
    ()=>FiCompass,
    "FiCopy",
    ()=>FiCopy,
    "FiCornerDownLeft",
    ()=>FiCornerDownLeft,
    "FiCornerDownRight",
    ()=>FiCornerDownRight,
    "FiCornerLeftDown",
    ()=>FiCornerLeftDown,
    "FiCornerLeftUp",
    ()=>FiCornerLeftUp,
    "FiCornerRightDown",
    ()=>FiCornerRightDown,
    "FiCornerRightUp",
    ()=>FiCornerRightUp,
    "FiCornerUpLeft",
    ()=>FiCornerUpLeft,
    "FiCornerUpRight",
    ()=>FiCornerUpRight,
    "FiCpu",
    ()=>FiCpu,
    "FiCreditCard",
    ()=>FiCreditCard,
    "FiCrop",
    ()=>FiCrop,
    "FiCrosshair",
    ()=>FiCrosshair,
    "FiDatabase",
    ()=>FiDatabase,
    "FiDelete",
    ()=>FiDelete,
    "FiDisc",
    ()=>FiDisc,
    "FiDivide",
    ()=>FiDivide,
    "FiDivideCircle",
    ()=>FiDivideCircle,
    "FiDivideSquare",
    ()=>FiDivideSquare,
    "FiDollarSign",
    ()=>FiDollarSign,
    "FiDownload",
    ()=>FiDownload,
    "FiDownloadCloud",
    ()=>FiDownloadCloud,
    "FiDribbble",
    ()=>FiDribbble,
    "FiDroplet",
    ()=>FiDroplet,
    "FiEdit",
    ()=>FiEdit,
    "FiEdit2",
    ()=>FiEdit2,
    "FiEdit3",
    ()=>FiEdit3,
    "FiExternalLink",
    ()=>FiExternalLink,
    "FiEye",
    ()=>FiEye,
    "FiEyeOff",
    ()=>FiEyeOff,
    "FiFacebook",
    ()=>FiFacebook,
    "FiFastForward",
    ()=>FiFastForward,
    "FiFeather",
    ()=>FiFeather,
    "FiFigma",
    ()=>FiFigma,
    "FiFile",
    ()=>FiFile,
    "FiFileMinus",
    ()=>FiFileMinus,
    "FiFilePlus",
    ()=>FiFilePlus,
    "FiFileText",
    ()=>FiFileText,
    "FiFilm",
    ()=>FiFilm,
    "FiFilter",
    ()=>FiFilter,
    "FiFlag",
    ()=>FiFlag,
    "FiFolder",
    ()=>FiFolder,
    "FiFolderMinus",
    ()=>FiFolderMinus,
    "FiFolderPlus",
    ()=>FiFolderPlus,
    "FiFramer",
    ()=>FiFramer,
    "FiFrown",
    ()=>FiFrown,
    "FiGift",
    ()=>FiGift,
    "FiGitBranch",
    ()=>FiGitBranch,
    "FiGitCommit",
    ()=>FiGitCommit,
    "FiGitMerge",
    ()=>FiGitMerge,
    "FiGitPullRequest",
    ()=>FiGitPullRequest,
    "FiGithub",
    ()=>FiGithub,
    "FiGitlab",
    ()=>FiGitlab,
    "FiGlobe",
    ()=>FiGlobe,
    "FiGrid",
    ()=>FiGrid,
    "FiHardDrive",
    ()=>FiHardDrive,
    "FiHash",
    ()=>FiHash,
    "FiHeadphones",
    ()=>FiHeadphones,
    "FiHeart",
    ()=>FiHeart,
    "FiHelpCircle",
    ()=>FiHelpCircle,
    "FiHexagon",
    ()=>FiHexagon,
    "FiHome",
    ()=>FiHome,
    "FiImage",
    ()=>FiImage,
    "FiInbox",
    ()=>FiInbox,
    "FiInfo",
    ()=>FiInfo,
    "FiInstagram",
    ()=>FiInstagram,
    "FiItalic",
    ()=>FiItalic,
    "FiKey",
    ()=>FiKey,
    "FiLayers",
    ()=>FiLayers,
    "FiLayout",
    ()=>FiLayout,
    "FiLifeBuoy",
    ()=>FiLifeBuoy,
    "FiLink",
    ()=>FiLink,
    "FiLink2",
    ()=>FiLink2,
    "FiLinkedin",
    ()=>FiLinkedin,
    "FiList",
    ()=>FiList,
    "FiLoader",
    ()=>FiLoader,
    "FiLock",
    ()=>FiLock,
    "FiLogIn",
    ()=>FiLogIn,
    "FiLogOut",
    ()=>FiLogOut,
    "FiMail",
    ()=>FiMail,
    "FiMap",
    ()=>FiMap,
    "FiMapPin",
    ()=>FiMapPin,
    "FiMaximize",
    ()=>FiMaximize,
    "FiMaximize2",
    ()=>FiMaximize2,
    "FiMeh",
    ()=>FiMeh,
    "FiMenu",
    ()=>FiMenu,
    "FiMessageCircle",
    ()=>FiMessageCircle,
    "FiMessageSquare",
    ()=>FiMessageSquare,
    "FiMic",
    ()=>FiMic,
    "FiMicOff",
    ()=>FiMicOff,
    "FiMinimize",
    ()=>FiMinimize,
    "FiMinimize2",
    ()=>FiMinimize2,
    "FiMinus",
    ()=>FiMinus,
    "FiMinusCircle",
    ()=>FiMinusCircle,
    "FiMinusSquare",
    ()=>FiMinusSquare,
    "FiMonitor",
    ()=>FiMonitor,
    "FiMoon",
    ()=>FiMoon,
    "FiMoreHorizontal",
    ()=>FiMoreHorizontal,
    "FiMoreVertical",
    ()=>FiMoreVertical,
    "FiMousePointer",
    ()=>FiMousePointer,
    "FiMove",
    ()=>FiMove,
    "FiMusic",
    ()=>FiMusic,
    "FiNavigation",
    ()=>FiNavigation,
    "FiNavigation2",
    ()=>FiNavigation2,
    "FiOctagon",
    ()=>FiOctagon,
    "FiPackage",
    ()=>FiPackage,
    "FiPaperclip",
    ()=>FiPaperclip,
    "FiPause",
    ()=>FiPause,
    "FiPauseCircle",
    ()=>FiPauseCircle,
    "FiPenTool",
    ()=>FiPenTool,
    "FiPercent",
    ()=>FiPercent,
    "FiPhone",
    ()=>FiPhone,
    "FiPhoneCall",
    ()=>FiPhoneCall,
    "FiPhoneForwarded",
    ()=>FiPhoneForwarded,
    "FiPhoneIncoming",
    ()=>FiPhoneIncoming,
    "FiPhoneMissed",
    ()=>FiPhoneMissed,
    "FiPhoneOff",
    ()=>FiPhoneOff,
    "FiPhoneOutgoing",
    ()=>FiPhoneOutgoing,
    "FiPieChart",
    ()=>FiPieChart,
    "FiPlay",
    ()=>FiPlay,
    "FiPlayCircle",
    ()=>FiPlayCircle,
    "FiPlus",
    ()=>FiPlus,
    "FiPlusCircle",
    ()=>FiPlusCircle,
    "FiPlusSquare",
    ()=>FiPlusSquare,
    "FiPocket",
    ()=>FiPocket,
    "FiPower",
    ()=>FiPower,
    "FiPrinter",
    ()=>FiPrinter,
    "FiRadio",
    ()=>FiRadio,
    "FiRefreshCcw",
    ()=>FiRefreshCcw,
    "FiRefreshCw",
    ()=>FiRefreshCw,
    "FiRepeat",
    ()=>FiRepeat,
    "FiRewind",
    ()=>FiRewind,
    "FiRotateCcw",
    ()=>FiRotateCcw,
    "FiRotateCw",
    ()=>FiRotateCw,
    "FiRss",
    ()=>FiRss,
    "FiSave",
    ()=>FiSave,
    "FiScissors",
    ()=>FiScissors,
    "FiSearch",
    ()=>FiSearch,
    "FiSend",
    ()=>FiSend,
    "FiServer",
    ()=>FiServer,
    "FiSettings",
    ()=>FiSettings,
    "FiShare",
    ()=>FiShare,
    "FiShare2",
    ()=>FiShare2,
    "FiShield",
    ()=>FiShield,
    "FiShieldOff",
    ()=>FiShieldOff,
    "FiShoppingBag",
    ()=>FiShoppingBag,
    "FiShoppingCart",
    ()=>FiShoppingCart,
    "FiShuffle",
    ()=>FiShuffle,
    "FiSidebar",
    ()=>FiSidebar,
    "FiSkipBack",
    ()=>FiSkipBack,
    "FiSkipForward",
    ()=>FiSkipForward,
    "FiSlack",
    ()=>FiSlack,
    "FiSlash",
    ()=>FiSlash,
    "FiSliders",
    ()=>FiSliders,
    "FiSmartphone",
    ()=>FiSmartphone,
    "FiSmile",
    ()=>FiSmile,
    "FiSpeaker",
    ()=>FiSpeaker,
    "FiSquare",
    ()=>FiSquare,
    "FiStar",
    ()=>FiStar,
    "FiStopCircle",
    ()=>FiStopCircle,
    "FiSun",
    ()=>FiSun,
    "FiSunrise",
    ()=>FiSunrise,
    "FiSunset",
    ()=>FiSunset,
    "FiTable",
    ()=>FiTable,
    "FiTablet",
    ()=>FiTablet,
    "FiTag",
    ()=>FiTag,
    "FiTarget",
    ()=>FiTarget,
    "FiTerminal",
    ()=>FiTerminal,
    "FiThermometer",
    ()=>FiThermometer,
    "FiThumbsDown",
    ()=>FiThumbsDown,
    "FiThumbsUp",
    ()=>FiThumbsUp,
    "FiToggleLeft",
    ()=>FiToggleLeft,
    "FiToggleRight",
    ()=>FiToggleRight,
    "FiTool",
    ()=>FiTool,
    "FiTrash",
    ()=>FiTrash,
    "FiTrash2",
    ()=>FiTrash2,
    "FiTrello",
    ()=>FiTrello,
    "FiTrendingDown",
    ()=>FiTrendingDown,
    "FiTrendingUp",
    ()=>FiTrendingUp,
    "FiTriangle",
    ()=>FiTriangle,
    "FiTruck",
    ()=>FiTruck,
    "FiTv",
    ()=>FiTv,
    "FiTwitch",
    ()=>FiTwitch,
    "FiTwitter",
    ()=>FiTwitter,
    "FiType",
    ()=>FiType,
    "FiUmbrella",
    ()=>FiUmbrella,
    "FiUnderline",
    ()=>FiUnderline,
    "FiUnlock",
    ()=>FiUnlock,
    "FiUpload",
    ()=>FiUpload,
    "FiUploadCloud",
    ()=>FiUploadCloud,
    "FiUser",
    ()=>FiUser,
    "FiUserCheck",
    ()=>FiUserCheck,
    "FiUserMinus",
    ()=>FiUserMinus,
    "FiUserPlus",
    ()=>FiUserPlus,
    "FiUserX",
    ()=>FiUserX,
    "FiUsers",
    ()=>FiUsers,
    "FiVideo",
    ()=>FiVideo,
    "FiVideoOff",
    ()=>FiVideoOff,
    "FiVoicemail",
    ()=>FiVoicemail,
    "FiVolume",
    ()=>FiVolume,
    "FiVolume1",
    ()=>FiVolume1,
    "FiVolume2",
    ()=>FiVolume2,
    "FiVolumeX",
    ()=>FiVolumeX,
    "FiWatch",
    ()=>FiWatch,
    "FiWifi",
    ()=>FiWifi,
    "FiWifiOff",
    ()=>FiWifiOff,
    "FiWind",
    ()=>FiWind,
    "FiX",
    ()=>FiX,
    "FiXCircle",
    ()=>FiXCircle,
    "FiXOctagon",
    ()=>FiXOctagon,
    "FiXSquare",
    ()=>FiXSquare,
    "FiYoutube",
    ()=>FiYoutube,
    "FiZap",
    ()=>FiZap,
    "FiZapOff",
    ()=>FiZapOff,
    "FiZoomIn",
    ()=>FiZoomIn,
    "FiZoomOut",
    ()=>FiZoomOut
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$lib$2f$iconBase$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/drivaq-web-app/node_modules/react-icons/lib/iconBase.mjs [app-client] (ecmascript)");
;
function FiActivity(props) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$lib$2f$iconBase$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GenIcon"])({
        tag: "svg",
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [
            {
                tag: "polyline",
                attr: {
                    points: "22 12 18 12 15 21 9 3 6 12 2 12"
                },
                child: []
            }
        ]
    })(props);
}
;
function FiAirplay(props) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$lib$2f$iconBase$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GenIcon"])({
        tag: "svg",
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [
            {
                tag: "path",
                attr: {
                    d: "M5 17H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2h-1"
                },
                child: []
            },
            {
                tag: "polygon",
                attr: {
                    points: "12 15 17 21 7 21 12 15"
                },
                child: []
            }
        ]
    })(props);
}
;
function FiAlertCircle(props) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$lib$2f$iconBase$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GenIcon"])({
        tag: "svg",
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [
            {
                tag: "circle",
                attr: {
                    cx: "12",
                    cy: "12",
                    r: "10"
                },
                child: []
            },
            {
                tag: "line",
                attr: {
                    x1: "12",
                    y1: "8",
                    x2: "12",
                    y2: "12"
                },
                child: []
            },
            {
                tag: "line",
                attr: {
                    x1: "12",
                    y1: "16",
                    x2: "12.01",
                    y2: "16"
                },
                child: []
            }
        ]
    })(props);
}
;
function FiAlertOctagon(props) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$lib$2f$iconBase$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GenIcon"])({
        tag: "svg",
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [
            {
                tag: "polygon",
                attr: {
                    points: "7.86 2 16.14 2 22 7.86 22 16.14 16.14 22 7.86 22 2 16.14 2 7.86 7.86 2"
                },
                child: []
            },
            {
                tag: "line",
                attr: {
                    x1: "12",
                    y1: "8",
                    x2: "12",
                    y2: "12"
                },
                child: []
            },
            {
                tag: "line",
                attr: {
                    x1: "12",
                    y1: "16",
                    x2: "12.01",
                    y2: "16"
                },
                child: []
            }
        ]
    })(props);
}
;
function FiAlertTriangle(props) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$lib$2f$iconBase$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GenIcon"])({
        tag: "svg",
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [
            {
                tag: "path",
                attr: {
                    d: "M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"
                },
                child: []
            },
            {
                tag: "line",
                attr: {
                    x1: "12",
                    y1: "9",
                    x2: "12",
                    y2: "13"
                },
                child: []
            },
            {
                tag: "line",
                attr: {
                    x1: "12",
                    y1: "17",
                    x2: "12.01",
                    y2: "17"
                },
                child: []
            }
        ]
    })(props);
}
;
function FiAlignCenter(props) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$lib$2f$iconBase$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GenIcon"])({
        tag: "svg",
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [
            {
                tag: "line",
                attr: {
                    x1: "18",
                    y1: "10",
                    x2: "6",
                    y2: "10"
                },
                child: []
            },
            {
                tag: "line",
                attr: {
                    x1: "21",
                    y1: "6",
                    x2: "3",
                    y2: "6"
                },
                child: []
            },
            {
                tag: "line",
                attr: {
                    x1: "21",
                    y1: "14",
                    x2: "3",
                    y2: "14"
                },
                child: []
            },
            {
                tag: "line",
                attr: {
                    x1: "18",
                    y1: "18",
                    x2: "6",
                    y2: "18"
                },
                child: []
            }
        ]
    })(props);
}
;
function FiAlignJustify(props) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$lib$2f$iconBase$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GenIcon"])({
        tag: "svg",
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [
            {
                tag: "line",
                attr: {
                    x1: "21",
                    y1: "10",
                    x2: "3",
                    y2: "10"
                },
                child: []
            },
            {
                tag: "line",
                attr: {
                    x1: "21",
                    y1: "6",
                    x2: "3",
                    y2: "6"
                },
                child: []
            },
            {
                tag: "line",
                attr: {
                    x1: "21",
                    y1: "14",
                    x2: "3",
                    y2: "14"
                },
                child: []
            },
            {
                tag: "line",
                attr: {
                    x1: "21",
                    y1: "18",
                    x2: "3",
                    y2: "18"
                },
                child: []
            }
        ]
    })(props);
}
;
function FiAlignLeft(props) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$lib$2f$iconBase$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GenIcon"])({
        tag: "svg",
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [
            {
                tag: "line",
                attr: {
                    x1: "17",
                    y1: "10",
                    x2: "3",
                    y2: "10"
                },
                child: []
            },
            {
                tag: "line",
                attr: {
                    x1: "21",
                    y1: "6",
                    x2: "3",
                    y2: "6"
                },
                child: []
            },
            {
                tag: "line",
                attr: {
                    x1: "21",
                    y1: "14",
                    x2: "3",
                    y2: "14"
                },
                child: []
            },
            {
                tag: "line",
                attr: {
                    x1: "17",
                    y1: "18",
                    x2: "3",
                    y2: "18"
                },
                child: []
            }
        ]
    })(props);
}
;
function FiAlignRight(props) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$lib$2f$iconBase$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GenIcon"])({
        tag: "svg",
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [
            {
                tag: "line",
                attr: {
                    x1: "21",
                    y1: "10",
                    x2: "7",
                    y2: "10"
                },
                child: []
            },
            {
                tag: "line",
                attr: {
                    x1: "21",
                    y1: "6",
                    x2: "3",
                    y2: "6"
                },
                child: []
            },
            {
                tag: "line",
                attr: {
                    x1: "21",
                    y1: "14",
                    x2: "3",
                    y2: "14"
                },
                child: []
            },
            {
                tag: "line",
                attr: {
                    x1: "21",
                    y1: "18",
                    x2: "7",
                    y2: "18"
                },
                child: []
            }
        ]
    })(props);
}
;
function FiAnchor(props) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$lib$2f$iconBase$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GenIcon"])({
        tag: "svg",
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [
            {
                tag: "circle",
                attr: {
                    cx: "12",
                    cy: "5",
                    r: "3"
                },
                child: []
            },
            {
                tag: "line",
                attr: {
                    x1: "12",
                    y1: "22",
                    x2: "12",
                    y2: "8"
                },
                child: []
            },
            {
                tag: "path",
                attr: {
                    d: "M5 12H2a10 10 0 0 0 20 0h-3"
                },
                child: []
            }
        ]
    })(props);
}
;
function FiAperture(props) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$lib$2f$iconBase$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GenIcon"])({
        tag: "svg",
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [
            {
                tag: "circle",
                attr: {
                    cx: "12",
                    cy: "12",
                    r: "10"
                },
                child: []
            },
            {
                tag: "line",
                attr: {
                    x1: "14.31",
                    y1: "8",
                    x2: "20.05",
                    y2: "17.94"
                },
                child: []
            },
            {
                tag: "line",
                attr: {
                    x1: "9.69",
                    y1: "8",
                    x2: "21.17",
                    y2: "8"
                },
                child: []
            },
            {
                tag: "line",
                attr: {
                    x1: "7.38",
                    y1: "12",
                    x2: "13.12",
                    y2: "2.06"
                },
                child: []
            },
            {
                tag: "line",
                attr: {
                    x1: "9.69",
                    y1: "16",
                    x2: "3.95",
                    y2: "6.06"
                },
                child: []
            },
            {
                tag: "line",
                attr: {
                    x1: "14.31",
                    y1: "16",
                    x2: "2.83",
                    y2: "16"
                },
                child: []
            },
            {
                tag: "line",
                attr: {
                    x1: "16.62",
                    y1: "12",
                    x2: "10.88",
                    y2: "21.94"
                },
                child: []
            }
        ]
    })(props);
}
;
function FiArchive(props) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$lib$2f$iconBase$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GenIcon"])({
        tag: "svg",
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [
            {
                tag: "polyline",
                attr: {
                    points: "21 8 21 21 3 21 3 8"
                },
                child: []
            },
            {
                tag: "rect",
                attr: {
                    x: "1",
                    y: "3",
                    width: "22",
                    height: "5"
                },
                child: []
            },
            {
                tag: "line",
                attr: {
                    x1: "10",
                    y1: "12",
                    x2: "14",
                    y2: "12"
                },
                child: []
            }
        ]
    })(props);
}
;
function FiArrowDownCircle(props) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$lib$2f$iconBase$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GenIcon"])({
        tag: "svg",
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [
            {
                tag: "circle",
                attr: {
                    cx: "12",
                    cy: "12",
                    r: "10"
                },
                child: []
            },
            {
                tag: "polyline",
                attr: {
                    points: "8 12 12 16 16 12"
                },
                child: []
            },
            {
                tag: "line",
                attr: {
                    x1: "12",
                    y1: "8",
                    x2: "12",
                    y2: "16"
                },
                child: []
            }
        ]
    })(props);
}
;
function FiArrowDownLeft(props) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$lib$2f$iconBase$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GenIcon"])({
        tag: "svg",
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [
            {
                tag: "line",
                attr: {
                    x1: "17",
                    y1: "7",
                    x2: "7",
                    y2: "17"
                },
                child: []
            },
            {
                tag: "polyline",
                attr: {
                    points: "17 17 7 17 7 7"
                },
                child: []
            }
        ]
    })(props);
}
;
function FiArrowDownRight(props) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$lib$2f$iconBase$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GenIcon"])({
        tag: "svg",
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [
            {
                tag: "line",
                attr: {
                    x1: "7",
                    y1: "7",
                    x2: "17",
                    y2: "17"
                },
                child: []
            },
            {
                tag: "polyline",
                attr: {
                    points: "17 7 17 17 7 17"
                },
                child: []
            }
        ]
    })(props);
}
;
function FiArrowDown(props) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$lib$2f$iconBase$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GenIcon"])({
        tag: "svg",
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [
            {
                tag: "line",
                attr: {
                    x1: "12",
                    y1: "5",
                    x2: "12",
                    y2: "19"
                },
                child: []
            },
            {
                tag: "polyline",
                attr: {
                    points: "19 12 12 19 5 12"
                },
                child: []
            }
        ]
    })(props);
}
;
function FiArrowLeftCircle(props) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$lib$2f$iconBase$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GenIcon"])({
        tag: "svg",
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [
            {
                tag: "circle",
                attr: {
                    cx: "12",
                    cy: "12",
                    r: "10"
                },
                child: []
            },
            {
                tag: "polyline",
                attr: {
                    points: "12 8 8 12 12 16"
                },
                child: []
            },
            {
                tag: "line",
                attr: {
                    x1: "16",
                    y1: "12",
                    x2: "8",
                    y2: "12"
                },
                child: []
            }
        ]
    })(props);
}
;
function FiArrowLeft(props) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$lib$2f$iconBase$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GenIcon"])({
        tag: "svg",
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [
            {
                tag: "line",
                attr: {
                    x1: "19",
                    y1: "12",
                    x2: "5",
                    y2: "12"
                },
                child: []
            },
            {
                tag: "polyline",
                attr: {
                    points: "12 19 5 12 12 5"
                },
                child: []
            }
        ]
    })(props);
}
;
function FiArrowRightCircle(props) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$lib$2f$iconBase$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GenIcon"])({
        tag: "svg",
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [
            {
                tag: "circle",
                attr: {
                    cx: "12",
                    cy: "12",
                    r: "10"
                },
                child: []
            },
            {
                tag: "polyline",
                attr: {
                    points: "12 16 16 12 12 8"
                },
                child: []
            },
            {
                tag: "line",
                attr: {
                    x1: "8",
                    y1: "12",
                    x2: "16",
                    y2: "12"
                },
                child: []
            }
        ]
    })(props);
}
;
function FiArrowRight(props) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$lib$2f$iconBase$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GenIcon"])({
        tag: "svg",
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [
            {
                tag: "line",
                attr: {
                    x1: "5",
                    y1: "12",
                    x2: "19",
                    y2: "12"
                },
                child: []
            },
            {
                tag: "polyline",
                attr: {
                    points: "12 5 19 12 12 19"
                },
                child: []
            }
        ]
    })(props);
}
;
function FiArrowUpCircle(props) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$lib$2f$iconBase$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GenIcon"])({
        tag: "svg",
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [
            {
                tag: "circle",
                attr: {
                    cx: "12",
                    cy: "12",
                    r: "10"
                },
                child: []
            },
            {
                tag: "polyline",
                attr: {
                    points: "16 12 12 8 8 12"
                },
                child: []
            },
            {
                tag: "line",
                attr: {
                    x1: "12",
                    y1: "16",
                    x2: "12",
                    y2: "8"
                },
                child: []
            }
        ]
    })(props);
}
;
function FiArrowUpLeft(props) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$lib$2f$iconBase$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GenIcon"])({
        tag: "svg",
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [
            {
                tag: "line",
                attr: {
                    x1: "17",
                    y1: "17",
                    x2: "7",
                    y2: "7"
                },
                child: []
            },
            {
                tag: "polyline",
                attr: {
                    points: "7 17 7 7 17 7"
                },
                child: []
            }
        ]
    })(props);
}
;
function FiArrowUpRight(props) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$lib$2f$iconBase$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GenIcon"])({
        tag: "svg",
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [
            {
                tag: "line",
                attr: {
                    x1: "7",
                    y1: "17",
                    x2: "17",
                    y2: "7"
                },
                child: []
            },
            {
                tag: "polyline",
                attr: {
                    points: "7 7 17 7 17 17"
                },
                child: []
            }
        ]
    })(props);
}
;
function FiArrowUp(props) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$lib$2f$iconBase$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GenIcon"])({
        tag: "svg",
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [
            {
                tag: "line",
                attr: {
                    x1: "12",
                    y1: "19",
                    x2: "12",
                    y2: "5"
                },
                child: []
            },
            {
                tag: "polyline",
                attr: {
                    points: "5 12 12 5 19 12"
                },
                child: []
            }
        ]
    })(props);
}
;
function FiAtSign(props) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$lib$2f$iconBase$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GenIcon"])({
        tag: "svg",
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [
            {
                tag: "circle",
                attr: {
                    cx: "12",
                    cy: "12",
                    r: "4"
                },
                child: []
            },
            {
                tag: "path",
                attr: {
                    d: "M16 8v5a3 3 0 0 0 6 0v-1a10 10 0 1 0-3.92 7.94"
                },
                child: []
            }
        ]
    })(props);
}
;
function FiAward(props) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$lib$2f$iconBase$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GenIcon"])({
        tag: "svg",
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [
            {
                tag: "circle",
                attr: {
                    cx: "12",
                    cy: "8",
                    r: "7"
                },
                child: []
            },
            {
                tag: "polyline",
                attr: {
                    points: "8.21 13.89 7 23 12 20 17 23 15.79 13.88"
                },
                child: []
            }
        ]
    })(props);
}
;
function FiBarChart2(props) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$lib$2f$iconBase$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GenIcon"])({
        tag: "svg",
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [
            {
                tag: "line",
                attr: {
                    x1: "18",
                    y1: "20",
                    x2: "18",
                    y2: "10"
                },
                child: []
            },
            {
                tag: "line",
                attr: {
                    x1: "12",
                    y1: "20",
                    x2: "12",
                    y2: "4"
                },
                child: []
            },
            {
                tag: "line",
                attr: {
                    x1: "6",
                    y1: "20",
                    x2: "6",
                    y2: "14"
                },
                child: []
            }
        ]
    })(props);
}
;
function FiBarChart(props) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$lib$2f$iconBase$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GenIcon"])({
        tag: "svg",
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [
            {
                tag: "line",
                attr: {
                    x1: "12",
                    y1: "20",
                    x2: "12",
                    y2: "10"
                },
                child: []
            },
            {
                tag: "line",
                attr: {
                    x1: "18",
                    y1: "20",
                    x2: "18",
                    y2: "4"
                },
                child: []
            },
            {
                tag: "line",
                attr: {
                    x1: "6",
                    y1: "20",
                    x2: "6",
                    y2: "16"
                },
                child: []
            }
        ]
    })(props);
}
;
function FiBatteryCharging(props) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$lib$2f$iconBase$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GenIcon"])({
        tag: "svg",
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [
            {
                tag: "path",
                attr: {
                    d: "M5 18H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h3.19M15 6h2a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-3.19"
                },
                child: []
            },
            {
                tag: "line",
                attr: {
                    x1: "23",
                    y1: "13",
                    x2: "23",
                    y2: "11"
                },
                child: []
            },
            {
                tag: "polyline",
                attr: {
                    points: "11 6 7 12 13 12 9 18"
                },
                child: []
            }
        ]
    })(props);
}
;
function FiBattery(props) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$lib$2f$iconBase$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GenIcon"])({
        tag: "svg",
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [
            {
                tag: "rect",
                attr: {
                    x: "1",
                    y: "6",
                    width: "18",
                    height: "12",
                    rx: "2",
                    ry: "2"
                },
                child: []
            },
            {
                tag: "line",
                attr: {
                    x1: "23",
                    y1: "13",
                    x2: "23",
                    y2: "11"
                },
                child: []
            }
        ]
    })(props);
}
;
function FiBellOff(props) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$lib$2f$iconBase$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GenIcon"])({
        tag: "svg",
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [
            {
                tag: "path",
                attr: {
                    d: "M13.73 21a2 2 0 0 1-3.46 0"
                },
                child: []
            },
            {
                tag: "path",
                attr: {
                    d: "M18.63 13A17.89 17.89 0 0 1 18 8"
                },
                child: []
            },
            {
                tag: "path",
                attr: {
                    d: "M6.26 6.26A5.86 5.86 0 0 0 6 8c0 7-3 9-3 9h14"
                },
                child: []
            },
            {
                tag: "path",
                attr: {
                    d: "M18 8a6 6 0 0 0-9.33-5"
                },
                child: []
            },
            {
                tag: "line",
                attr: {
                    x1: "1",
                    y1: "1",
                    x2: "23",
                    y2: "23"
                },
                child: []
            }
        ]
    })(props);
}
;
function FiBell(props) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$lib$2f$iconBase$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GenIcon"])({
        tag: "svg",
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [
            {
                tag: "path",
                attr: {
                    d: "M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"
                },
                child: []
            },
            {
                tag: "path",
                attr: {
                    d: "M13.73 21a2 2 0 0 1-3.46 0"
                },
                child: []
            }
        ]
    })(props);
}
;
function FiBluetooth(props) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$lib$2f$iconBase$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GenIcon"])({
        tag: "svg",
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [
            {
                tag: "polyline",
                attr: {
                    points: "6.5 6.5 17.5 17.5 12 23 12 1 17.5 6.5 6.5 17.5"
                },
                child: []
            }
        ]
    })(props);
}
;
function FiBold(props) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$lib$2f$iconBase$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GenIcon"])({
        tag: "svg",
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [
            {
                tag: "path",
                attr: {
                    d: "M6 4h8a4 4 0 0 1 4 4 4 4 0 0 1-4 4H6z"
                },
                child: []
            },
            {
                tag: "path",
                attr: {
                    d: "M6 12h9a4 4 0 0 1 4 4 4 4 0 0 1-4 4H6z"
                },
                child: []
            }
        ]
    })(props);
}
;
function FiBookOpen(props) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$lib$2f$iconBase$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GenIcon"])({
        tag: "svg",
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [
            {
                tag: "path",
                attr: {
                    d: "M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"
                },
                child: []
            },
            {
                tag: "path",
                attr: {
                    d: "M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"
                },
                child: []
            }
        ]
    })(props);
}
;
function FiBook(props) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$lib$2f$iconBase$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GenIcon"])({
        tag: "svg",
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [
            {
                tag: "path",
                attr: {
                    d: "M4 19.5A2.5 2.5 0 0 1 6.5 17H20"
                },
                child: []
            },
            {
                tag: "path",
                attr: {
                    d: "M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"
                },
                child: []
            }
        ]
    })(props);
}
;
function FiBookmark(props) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$lib$2f$iconBase$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GenIcon"])({
        tag: "svg",
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [
            {
                tag: "path",
                attr: {
                    d: "M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"
                },
                child: []
            }
        ]
    })(props);
}
;
function FiBox(props) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$lib$2f$iconBase$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GenIcon"])({
        tag: "svg",
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [
            {
                tag: "path",
                attr: {
                    d: "M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"
                },
                child: []
            },
            {
                tag: "polyline",
                attr: {
                    points: "3.27 6.96 12 12.01 20.73 6.96"
                },
                child: []
            },
            {
                tag: "line",
                attr: {
                    x1: "12",
                    y1: "22.08",
                    x2: "12",
                    y2: "12"
                },
                child: []
            }
        ]
    })(props);
}
;
function FiBriefcase(props) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$lib$2f$iconBase$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GenIcon"])({
        tag: "svg",
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [
            {
                tag: "rect",
                attr: {
                    x: "2",
                    y: "7",
                    width: "20",
                    height: "14",
                    rx: "2",
                    ry: "2"
                },
                child: []
            },
            {
                tag: "path",
                attr: {
                    d: "M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"
                },
                child: []
            }
        ]
    })(props);
}
;
function FiCalendar(props) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$lib$2f$iconBase$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GenIcon"])({
        tag: "svg",
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [
            {
                tag: "rect",
                attr: {
                    x: "3",
                    y: "4",
                    width: "18",
                    height: "18",
                    rx: "2",
                    ry: "2"
                },
                child: []
            },
            {
                tag: "line",
                attr: {
                    x1: "16",
                    y1: "2",
                    x2: "16",
                    y2: "6"
                },
                child: []
            },
            {
                tag: "line",
                attr: {
                    x1: "8",
                    y1: "2",
                    x2: "8",
                    y2: "6"
                },
                child: []
            },
            {
                tag: "line",
                attr: {
                    x1: "3",
                    y1: "10",
                    x2: "21",
                    y2: "10"
                },
                child: []
            }
        ]
    })(props);
}
;
function FiCameraOff(props) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$lib$2f$iconBase$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GenIcon"])({
        tag: "svg",
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [
            {
                tag: "line",
                attr: {
                    x1: "1",
                    y1: "1",
                    x2: "23",
                    y2: "23"
                },
                child: []
            },
            {
                tag: "path",
                attr: {
                    d: "M21 21H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h3m3-3h6l2 3h4a2 2 0 0 1 2 2v9.34m-7.72-2.06a4 4 0 1 1-5.56-5.56"
                },
                child: []
            }
        ]
    })(props);
}
;
function FiCamera(props) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$lib$2f$iconBase$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GenIcon"])({
        tag: "svg",
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [
            {
                tag: "path",
                attr: {
                    d: "M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"
                },
                child: []
            },
            {
                tag: "circle",
                attr: {
                    cx: "12",
                    cy: "13",
                    r: "4"
                },
                child: []
            }
        ]
    })(props);
}
;
function FiCast(props) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$lib$2f$iconBase$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GenIcon"])({
        tag: "svg",
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [
            {
                tag: "path",
                attr: {
                    d: "M2 16.1A5 5 0 0 1 5.9 20M2 12.05A9 9 0 0 1 9.95 20M2 8V6a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-6"
                },
                child: []
            },
            {
                tag: "line",
                attr: {
                    x1: "2",
                    y1: "20",
                    x2: "2.01",
                    y2: "20"
                },
                child: []
            }
        ]
    })(props);
}
;
function FiCheckCircle(props) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$lib$2f$iconBase$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GenIcon"])({
        tag: "svg",
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [
            {
                tag: "path",
                attr: {
                    d: "M22 11.08V12a10 10 0 1 1-5.93-9.14"
                },
                child: []
            },
            {
                tag: "polyline",
                attr: {
                    points: "22 4 12 14.01 9 11.01"
                },
                child: []
            }
        ]
    })(props);
}
;
function FiCheckSquare(props) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$lib$2f$iconBase$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GenIcon"])({
        tag: "svg",
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [
            {
                tag: "polyline",
                attr: {
                    points: "9 11 12 14 22 4"
                },
                child: []
            },
            {
                tag: "path",
                attr: {
                    d: "M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"
                },
                child: []
            }
        ]
    })(props);
}
;
function FiCheck(props) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$lib$2f$iconBase$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GenIcon"])({
        tag: "svg",
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [
            {
                tag: "polyline",
                attr: {
                    points: "20 6 9 17 4 12"
                },
                child: []
            }
        ]
    })(props);
}
;
function FiChevronDown(props) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$lib$2f$iconBase$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GenIcon"])({
        tag: "svg",
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [
            {
                tag: "polyline",
                attr: {
                    points: "6 9 12 15 18 9"
                },
                child: []
            }
        ]
    })(props);
}
;
function FiChevronLeft(props) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$lib$2f$iconBase$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GenIcon"])({
        tag: "svg",
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [
            {
                tag: "polyline",
                attr: {
                    points: "15 18 9 12 15 6"
                },
                child: []
            }
        ]
    })(props);
}
;
function FiChevronRight(props) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$lib$2f$iconBase$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GenIcon"])({
        tag: "svg",
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [
            {
                tag: "polyline",
                attr: {
                    points: "9 18 15 12 9 6"
                },
                child: []
            }
        ]
    })(props);
}
;
function FiChevronUp(props) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$lib$2f$iconBase$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GenIcon"])({
        tag: "svg",
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [
            {
                tag: "polyline",
                attr: {
                    points: "18 15 12 9 6 15"
                },
                child: []
            }
        ]
    })(props);
}
;
function FiChevronsDown(props) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$lib$2f$iconBase$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GenIcon"])({
        tag: "svg",
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [
            {
                tag: "polyline",
                attr: {
                    points: "7 13 12 18 17 13"
                },
                child: []
            },
            {
                tag: "polyline",
                attr: {
                    points: "7 6 12 11 17 6"
                },
                child: []
            }
        ]
    })(props);
}
;
function FiChevronsLeft(props) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$lib$2f$iconBase$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GenIcon"])({
        tag: "svg",
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [
            {
                tag: "polyline",
                attr: {
                    points: "11 17 6 12 11 7"
                },
                child: []
            },
            {
                tag: "polyline",
                attr: {
                    points: "18 17 13 12 18 7"
                },
                child: []
            }
        ]
    })(props);
}
;
function FiChevronsRight(props) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$lib$2f$iconBase$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GenIcon"])({
        tag: "svg",
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [
            {
                tag: "polyline",
                attr: {
                    points: "13 17 18 12 13 7"
                },
                child: []
            },
            {
                tag: "polyline",
                attr: {
                    points: "6 17 11 12 6 7"
                },
                child: []
            }
        ]
    })(props);
}
;
function FiChevronsUp(props) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$lib$2f$iconBase$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GenIcon"])({
        tag: "svg",
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [
            {
                tag: "polyline",
                attr: {
                    points: "17 11 12 6 7 11"
                },
                child: []
            },
            {
                tag: "polyline",
                attr: {
                    points: "17 18 12 13 7 18"
                },
                child: []
            }
        ]
    })(props);
}
;
function FiChrome(props) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$lib$2f$iconBase$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GenIcon"])({
        tag: "svg",
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [
            {
                tag: "circle",
                attr: {
                    cx: "12",
                    cy: "12",
                    r: "10"
                },
                child: []
            },
            {
                tag: "circle",
                attr: {
                    cx: "12",
                    cy: "12",
                    r: "4"
                },
                child: []
            },
            {
                tag: "line",
                attr: {
                    x1: "21.17",
                    y1: "8",
                    x2: "12",
                    y2: "8"
                },
                child: []
            },
            {
                tag: "line",
                attr: {
                    x1: "3.95",
                    y1: "6.06",
                    x2: "8.54",
                    y2: "14"
                },
                child: []
            },
            {
                tag: "line",
                attr: {
                    x1: "10.88",
                    y1: "21.94",
                    x2: "15.46",
                    y2: "14"
                },
                child: []
            }
        ]
    })(props);
}
;
function FiCircle(props) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$lib$2f$iconBase$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GenIcon"])({
        tag: "svg",
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [
            {
                tag: "circle",
                attr: {
                    cx: "12",
                    cy: "12",
                    r: "10"
                },
                child: []
            }
        ]
    })(props);
}
;
function FiClipboard(props) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$lib$2f$iconBase$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GenIcon"])({
        tag: "svg",
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [
            {
                tag: "path",
                attr: {
                    d: "M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"
                },
                child: []
            },
            {
                tag: "rect",
                attr: {
                    x: "8",
                    y: "2",
                    width: "8",
                    height: "4",
                    rx: "1",
                    ry: "1"
                },
                child: []
            }
        ]
    })(props);
}
;
function FiClock(props) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$lib$2f$iconBase$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GenIcon"])({
        tag: "svg",
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [
            {
                tag: "circle",
                attr: {
                    cx: "12",
                    cy: "12",
                    r: "10"
                },
                child: []
            },
            {
                tag: "polyline",
                attr: {
                    points: "12 6 12 12 16 14"
                },
                child: []
            }
        ]
    })(props);
}
;
function FiCloudDrizzle(props) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$lib$2f$iconBase$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GenIcon"])({
        tag: "svg",
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [
            {
                tag: "line",
                attr: {
                    x1: "8",
                    y1: "19",
                    x2: "8",
                    y2: "21"
                },
                child: []
            },
            {
                tag: "line",
                attr: {
                    x1: "8",
                    y1: "13",
                    x2: "8",
                    y2: "15"
                },
                child: []
            },
            {
                tag: "line",
                attr: {
                    x1: "16",
                    y1: "19",
                    x2: "16",
                    y2: "21"
                },
                child: []
            },
            {
                tag: "line",
                attr: {
                    x1: "16",
                    y1: "13",
                    x2: "16",
                    y2: "15"
                },
                child: []
            },
            {
                tag: "line",
                attr: {
                    x1: "12",
                    y1: "21",
                    x2: "12",
                    y2: "23"
                },
                child: []
            },
            {
                tag: "line",
                attr: {
                    x1: "12",
                    y1: "15",
                    x2: "12",
                    y2: "17"
                },
                child: []
            },
            {
                tag: "path",
                attr: {
                    d: "M20 16.58A5 5 0 0 0 18 7h-1.26A8 8 0 1 0 4 15.25"
                },
                child: []
            }
        ]
    })(props);
}
;
function FiCloudLightning(props) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$lib$2f$iconBase$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GenIcon"])({
        tag: "svg",
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [
            {
                tag: "path",
                attr: {
                    d: "M19 16.9A5 5 0 0 0 18 7h-1.26a8 8 0 1 0-11.62 9"
                },
                child: []
            },
            {
                tag: "polyline",
                attr: {
                    points: "13 11 9 17 15 17 11 23"
                },
                child: []
            }
        ]
    })(props);
}
;
function FiCloudOff(props) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$lib$2f$iconBase$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GenIcon"])({
        tag: "svg",
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [
            {
                tag: "path",
                attr: {
                    d: "M22.61 16.95A5 5 0 0 0 18 10h-1.26a8 8 0 0 0-7.05-6M5 5a8 8 0 0 0 4 15h9a5 5 0 0 0 1.7-.3"
                },
                child: []
            },
            {
                tag: "line",
                attr: {
                    x1: "1",
                    y1: "1",
                    x2: "23",
                    y2: "23"
                },
                child: []
            }
        ]
    })(props);
}
;
function FiCloudRain(props) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$lib$2f$iconBase$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GenIcon"])({
        tag: "svg",
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [
            {
                tag: "line",
                attr: {
                    x1: "16",
                    y1: "13",
                    x2: "16",
                    y2: "21"
                },
                child: []
            },
            {
                tag: "line",
                attr: {
                    x1: "8",
                    y1: "13",
                    x2: "8",
                    y2: "21"
                },
                child: []
            },
            {
                tag: "line",
                attr: {
                    x1: "12",
                    y1: "15",
                    x2: "12",
                    y2: "23"
                },
                child: []
            },
            {
                tag: "path",
                attr: {
                    d: "M20 16.58A5 5 0 0 0 18 7h-1.26A8 8 0 1 0 4 15.25"
                },
                child: []
            }
        ]
    })(props);
}
;
function FiCloudSnow(props) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$lib$2f$iconBase$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GenIcon"])({
        tag: "svg",
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [
            {
                tag: "path",
                attr: {
                    d: "M20 17.58A5 5 0 0 0 18 8h-1.26A8 8 0 1 0 4 16.25"
                },
                child: []
            },
            {
                tag: "line",
                attr: {
                    x1: "8",
                    y1: "16",
                    x2: "8.01",
                    y2: "16"
                },
                child: []
            },
            {
                tag: "line",
                attr: {
                    x1: "8",
                    y1: "20",
                    x2: "8.01",
                    y2: "20"
                },
                child: []
            },
            {
                tag: "line",
                attr: {
                    x1: "12",
                    y1: "18",
                    x2: "12.01",
                    y2: "18"
                },
                child: []
            },
            {
                tag: "line",
                attr: {
                    x1: "12",
                    y1: "22",
                    x2: "12.01",
                    y2: "22"
                },
                child: []
            },
            {
                tag: "line",
                attr: {
                    x1: "16",
                    y1: "16",
                    x2: "16.01",
                    y2: "16"
                },
                child: []
            },
            {
                tag: "line",
                attr: {
                    x1: "16",
                    y1: "20",
                    x2: "16.01",
                    y2: "20"
                },
                child: []
            }
        ]
    })(props);
}
;
function FiCloud(props) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$lib$2f$iconBase$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GenIcon"])({
        tag: "svg",
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [
            {
                tag: "path",
                attr: {
                    d: "M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z"
                },
                child: []
            }
        ]
    })(props);
}
;
function FiCode(props) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$lib$2f$iconBase$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GenIcon"])({
        tag: "svg",
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [
            {
                tag: "polyline",
                attr: {
                    points: "16 18 22 12 16 6"
                },
                child: []
            },
            {
                tag: "polyline",
                attr: {
                    points: "8 6 2 12 8 18"
                },
                child: []
            }
        ]
    })(props);
}
;
function FiCodepen(props) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$lib$2f$iconBase$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GenIcon"])({
        tag: "svg",
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [
            {
                tag: "polygon",
                attr: {
                    points: "12 2 22 8.5 22 15.5 12 22 2 15.5 2 8.5 12 2"
                },
                child: []
            },
            {
                tag: "line",
                attr: {
                    x1: "12",
                    y1: "22",
                    x2: "12",
                    y2: "15.5"
                },
                child: []
            },
            {
                tag: "polyline",
                attr: {
                    points: "22 8.5 12 15.5 2 8.5"
                },
                child: []
            },
            {
                tag: "polyline",
                attr: {
                    points: "2 15.5 12 8.5 22 15.5"
                },
                child: []
            },
            {
                tag: "line",
                attr: {
                    x1: "12",
                    y1: "2",
                    x2: "12",
                    y2: "8.5"
                },
                child: []
            }
        ]
    })(props);
}
;
function FiCodesandbox(props) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$lib$2f$iconBase$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GenIcon"])({
        tag: "svg",
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [
            {
                tag: "path",
                attr: {
                    d: "M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"
                },
                child: []
            },
            {
                tag: "polyline",
                attr: {
                    points: "7.5 4.21 12 6.81 16.5 4.21"
                },
                child: []
            },
            {
                tag: "polyline",
                attr: {
                    points: "7.5 19.79 7.5 14.6 3 12"
                },
                child: []
            },
            {
                tag: "polyline",
                attr: {
                    points: "21 12 16.5 14.6 16.5 19.79"
                },
                child: []
            },
            {
                tag: "polyline",
                attr: {
                    points: "3.27 6.96 12 12.01 20.73 6.96"
                },
                child: []
            },
            {
                tag: "line",
                attr: {
                    x1: "12",
                    y1: "22.08",
                    x2: "12",
                    y2: "12"
                },
                child: []
            }
        ]
    })(props);
}
;
function FiCoffee(props) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$lib$2f$iconBase$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GenIcon"])({
        tag: "svg",
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [
            {
                tag: "path",
                attr: {
                    d: "M18 8h1a4 4 0 0 1 0 8h-1"
                },
                child: []
            },
            {
                tag: "path",
                attr: {
                    d: "M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8z"
                },
                child: []
            },
            {
                tag: "line",
                attr: {
                    x1: "6",
                    y1: "1",
                    x2: "6",
                    y2: "4"
                },
                child: []
            },
            {
                tag: "line",
                attr: {
                    x1: "10",
                    y1: "1",
                    x2: "10",
                    y2: "4"
                },
                child: []
            },
            {
                tag: "line",
                attr: {
                    x1: "14",
                    y1: "1",
                    x2: "14",
                    y2: "4"
                },
                child: []
            }
        ]
    })(props);
}
;
function FiColumns(props) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$lib$2f$iconBase$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GenIcon"])({
        tag: "svg",
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [
            {
                tag: "path",
                attr: {
                    d: "M12 3h7a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-7m0-18H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h7m0-18v18"
                },
                child: []
            }
        ]
    })(props);
}
;
function FiCommand(props) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$lib$2f$iconBase$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GenIcon"])({
        tag: "svg",
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [
            {
                tag: "path",
                attr: {
                    d: "M18 3a3 3 0 0 0-3 3v12a3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3H6a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3V6a3 3 0 0 0-3-3 3 3 0 0 0-3 3 3 3 0 0 0 3 3h12a3 3 0 0 0 3-3 3 3 0 0 0-3-3z"
                },
                child: []
            }
        ]
    })(props);
}
;
function FiCompass(props) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$lib$2f$iconBase$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GenIcon"])({
        tag: "svg",
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [
            {
                tag: "circle",
                attr: {
                    cx: "12",
                    cy: "12",
                    r: "10"
                },
                child: []
            },
            {
                tag: "polygon",
                attr: {
                    points: "16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"
                },
                child: []
            }
        ]
    })(props);
}
;
function FiCopy(props) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$lib$2f$iconBase$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GenIcon"])({
        tag: "svg",
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [
            {
                tag: "rect",
                attr: {
                    x: "9",
                    y: "9",
                    width: "13",
                    height: "13",
                    rx: "2",
                    ry: "2"
                },
                child: []
            },
            {
                tag: "path",
                attr: {
                    d: "M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"
                },
                child: []
            }
        ]
    })(props);
}
;
function FiCornerDownLeft(props) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$lib$2f$iconBase$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GenIcon"])({
        tag: "svg",
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [
            {
                tag: "polyline",
                attr: {
                    points: "9 10 4 15 9 20"
                },
                child: []
            },
            {
                tag: "path",
                attr: {
                    d: "M20 4v7a4 4 0 0 1-4 4H4"
                },
                child: []
            }
        ]
    })(props);
}
;
function FiCornerDownRight(props) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$lib$2f$iconBase$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GenIcon"])({
        tag: "svg",
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [
            {
                tag: "polyline",
                attr: {
                    points: "15 10 20 15 15 20"
                },
                child: []
            },
            {
                tag: "path",
                attr: {
                    d: "M4 4v7a4 4 0 0 0 4 4h12"
                },
                child: []
            }
        ]
    })(props);
}
;
function FiCornerLeftDown(props) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$lib$2f$iconBase$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GenIcon"])({
        tag: "svg",
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [
            {
                tag: "polyline",
                attr: {
                    points: "14 15 9 20 4 15"
                },
                child: []
            },
            {
                tag: "path",
                attr: {
                    d: "M20 4h-7a4 4 0 0 0-4 4v12"
                },
                child: []
            }
        ]
    })(props);
}
;
function FiCornerLeftUp(props) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$lib$2f$iconBase$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GenIcon"])({
        tag: "svg",
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [
            {
                tag: "polyline",
                attr: {
                    points: "14 9 9 4 4 9"
                },
                child: []
            },
            {
                tag: "path",
                attr: {
                    d: "M20 20h-7a4 4 0 0 1-4-4V4"
                },
                child: []
            }
        ]
    })(props);
}
;
function FiCornerRightDown(props) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$lib$2f$iconBase$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GenIcon"])({
        tag: "svg",
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [
            {
                tag: "polyline",
                attr: {
                    points: "10 15 15 20 20 15"
                },
                child: []
            },
            {
                tag: "path",
                attr: {
                    d: "M4 4h7a4 4 0 0 1 4 4v12"
                },
                child: []
            }
        ]
    })(props);
}
;
function FiCornerRightUp(props) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$lib$2f$iconBase$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GenIcon"])({
        tag: "svg",
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [
            {
                tag: "polyline",
                attr: {
                    points: "10 9 15 4 20 9"
                },
                child: []
            },
            {
                tag: "path",
                attr: {
                    d: "M4 20h7a4 4 0 0 0 4-4V4"
                },
                child: []
            }
        ]
    })(props);
}
;
function FiCornerUpLeft(props) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$lib$2f$iconBase$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GenIcon"])({
        tag: "svg",
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [
            {
                tag: "polyline",
                attr: {
                    points: "9 14 4 9 9 4"
                },
                child: []
            },
            {
                tag: "path",
                attr: {
                    d: "M20 20v-7a4 4 0 0 0-4-4H4"
                },
                child: []
            }
        ]
    })(props);
}
;
function FiCornerUpRight(props) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$lib$2f$iconBase$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GenIcon"])({
        tag: "svg",
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [
            {
                tag: "polyline",
                attr: {
                    points: "15 14 20 9 15 4"
                },
                child: []
            },
            {
                tag: "path",
                attr: {
                    d: "M4 20v-7a4 4 0 0 1 4-4h12"
                },
                child: []
            }
        ]
    })(props);
}
;
function FiCpu(props) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$lib$2f$iconBase$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GenIcon"])({
        tag: "svg",
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [
            {
                tag: "rect",
                attr: {
                    x: "4",
                    y: "4",
                    width: "16",
                    height: "16",
                    rx: "2",
                    ry: "2"
                },
                child: []
            },
            {
                tag: "rect",
                attr: {
                    x: "9",
                    y: "9",
                    width: "6",
                    height: "6"
                },
                child: []
            },
            {
                tag: "line",
                attr: {
                    x1: "9",
                    y1: "1",
                    x2: "9",
                    y2: "4"
                },
                child: []
            },
            {
                tag: "line",
                attr: {
                    x1: "15",
                    y1: "1",
                    x2: "15",
                    y2: "4"
                },
                child: []
            },
            {
                tag: "line",
                attr: {
                    x1: "9",
                    y1: "20",
                    x2: "9",
                    y2: "23"
                },
                child: []
            },
            {
                tag: "line",
                attr: {
                    x1: "15",
                    y1: "20",
                    x2: "15",
                    y2: "23"
                },
                child: []
            },
            {
                tag: "line",
                attr: {
                    x1: "20",
                    y1: "9",
                    x2: "23",
                    y2: "9"
                },
                child: []
            },
            {
                tag: "line",
                attr: {
                    x1: "20",
                    y1: "14",
                    x2: "23",
                    y2: "14"
                },
                child: []
            },
            {
                tag: "line",
                attr: {
                    x1: "1",
                    y1: "9",
                    x2: "4",
                    y2: "9"
                },
                child: []
            },
            {
                tag: "line",
                attr: {
                    x1: "1",
                    y1: "14",
                    x2: "4",
                    y2: "14"
                },
                child: []
            }
        ]
    })(props);
}
;
function FiCreditCard(props) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$lib$2f$iconBase$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GenIcon"])({
        tag: "svg",
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [
            {
                tag: "rect",
                attr: {
                    x: "1",
                    y: "4",
                    width: "22",
                    height: "16",
                    rx: "2",
                    ry: "2"
                },
                child: []
            },
            {
                tag: "line",
                attr: {
                    x1: "1",
                    y1: "10",
                    x2: "23",
                    y2: "10"
                },
                child: []
            }
        ]
    })(props);
}
;
function FiCrop(props) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$lib$2f$iconBase$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GenIcon"])({
        tag: "svg",
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [
            {
                tag: "path",
                attr: {
                    d: "M6.13 1L6 16a2 2 0 0 0 2 2h15"
                },
                child: []
            },
            {
                tag: "path",
                attr: {
                    d: "M1 6.13L16 6a2 2 0 0 1 2 2v15"
                },
                child: []
            }
        ]
    })(props);
}
;
function FiCrosshair(props) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$lib$2f$iconBase$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GenIcon"])({
        tag: "svg",
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [
            {
                tag: "circle",
                attr: {
                    cx: "12",
                    cy: "12",
                    r: "10"
                },
                child: []
            },
            {
                tag: "line",
                attr: {
                    x1: "22",
                    y1: "12",
                    x2: "18",
                    y2: "12"
                },
                child: []
            },
            {
                tag: "line",
                attr: {
                    x1: "6",
                    y1: "12",
                    x2: "2",
                    y2: "12"
                },
                child: []
            },
            {
                tag: "line",
                attr: {
                    x1: "12",
                    y1: "6",
                    x2: "12",
                    y2: "2"
                },
                child: []
            },
            {
                tag: "line",
                attr: {
                    x1: "12",
                    y1: "22",
                    x2: "12",
                    y2: "18"
                },
                child: []
            }
        ]
    })(props);
}
;
function FiDatabase(props) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$lib$2f$iconBase$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GenIcon"])({
        tag: "svg",
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [
            {
                tag: "ellipse",
                attr: {
                    cx: "12",
                    cy: "5",
                    rx: "9",
                    ry: "3"
                },
                child: []
            },
            {
                tag: "path",
                attr: {
                    d: "M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"
                },
                child: []
            },
            {
                tag: "path",
                attr: {
                    d: "M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"
                },
                child: []
            }
        ]
    })(props);
}
;
function FiDelete(props) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$lib$2f$iconBase$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GenIcon"])({
        tag: "svg",
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [
            {
                tag: "path",
                attr: {
                    d: "M21 4H8l-7 8 7 8h13a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2z"
                },
                child: []
            },
            {
                tag: "line",
                attr: {
                    x1: "18",
                    y1: "9",
                    x2: "12",
                    y2: "15"
                },
                child: []
            },
            {
                tag: "line",
                attr: {
                    x1: "12",
                    y1: "9",
                    x2: "18",
                    y2: "15"
                },
                child: []
            }
        ]
    })(props);
}
;
function FiDisc(props) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$lib$2f$iconBase$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GenIcon"])({
        tag: "svg",
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [
            {
                tag: "circle",
                attr: {
                    cx: "12",
                    cy: "12",
                    r: "10"
                },
                child: []
            },
            {
                tag: "circle",
                attr: {
                    cx: "12",
                    cy: "12",
                    r: "3"
                },
                child: []
            }
        ]
    })(props);
}
;
function FiDivideCircle(props) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$lib$2f$iconBase$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GenIcon"])({
        tag: "svg",
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [
            {
                tag: "line",
                attr: {
                    x1: "8",
                    y1: "12",
                    x2: "16",
                    y2: "12"
                },
                child: []
            },
            {
                tag: "line",
                attr: {
                    x1: "12",
                    y1: "16",
                    x2: "12",
                    y2: "16"
                },
                child: []
            },
            {
                tag: "line",
                attr: {
                    x1: "12",
                    y1: "8",
                    x2: "12",
                    y2: "8"
                },
                child: []
            },
            {
                tag: "circle",
                attr: {
                    cx: "12",
                    cy: "12",
                    r: "10"
                },
                child: []
            }
        ]
    })(props);
}
;
function FiDivideSquare(props) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$lib$2f$iconBase$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GenIcon"])({
        tag: "svg",
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [
            {
                tag: "rect",
                attr: {
                    x: "3",
                    y: "3",
                    width: "18",
                    height: "18",
                    rx: "2",
                    ry: "2"
                },
                child: []
            },
            {
                tag: "line",
                attr: {
                    x1: "8",
                    y1: "12",
                    x2: "16",
                    y2: "12"
                },
                child: []
            },
            {
                tag: "line",
                attr: {
                    x1: "12",
                    y1: "16",
                    x2: "12",
                    y2: "16"
                },
                child: []
            },
            {
                tag: "line",
                attr: {
                    x1: "12",
                    y1: "8",
                    x2: "12",
                    y2: "8"
                },
                child: []
            }
        ]
    })(props);
}
;
function FiDivide(props) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$lib$2f$iconBase$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GenIcon"])({
        tag: "svg",
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [
            {
                tag: "circle",
                attr: {
                    cx: "12",
                    cy: "6",
                    r: "2"
                },
                child: []
            },
            {
                tag: "line",
                attr: {
                    x1: "5",
                    y1: "12",
                    x2: "19",
                    y2: "12"
                },
                child: []
            },
            {
                tag: "circle",
                attr: {
                    cx: "12",
                    cy: "18",
                    r: "2"
                },
                child: []
            }
        ]
    })(props);
}
;
function FiDollarSign(props) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$lib$2f$iconBase$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GenIcon"])({
        tag: "svg",
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [
            {
                tag: "line",
                attr: {
                    x1: "12",
                    y1: "1",
                    x2: "12",
                    y2: "23"
                },
                child: []
            },
            {
                tag: "path",
                attr: {
                    d: "M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"
                },
                child: []
            }
        ]
    })(props);
}
;
function FiDownloadCloud(props) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$lib$2f$iconBase$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GenIcon"])({
        tag: "svg",
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [
            {
                tag: "polyline",
                attr: {
                    points: "8 17 12 21 16 17"
                },
                child: []
            },
            {
                tag: "line",
                attr: {
                    x1: "12",
                    y1: "12",
                    x2: "12",
                    y2: "21"
                },
                child: []
            },
            {
                tag: "path",
                attr: {
                    d: "M20.88 18.09A5 5 0 0 0 18 9h-1.26A8 8 0 1 0 3 16.29"
                },
                child: []
            }
        ]
    })(props);
}
;
function FiDownload(props) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$lib$2f$iconBase$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GenIcon"])({
        tag: "svg",
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [
            {
                tag: "path",
                attr: {
                    d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"
                },
                child: []
            },
            {
                tag: "polyline",
                attr: {
                    points: "7 10 12 15 17 10"
                },
                child: []
            },
            {
                tag: "line",
                attr: {
                    x1: "12",
                    y1: "15",
                    x2: "12",
                    y2: "3"
                },
                child: []
            }
        ]
    })(props);
}
;
function FiDribbble(props) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$lib$2f$iconBase$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GenIcon"])({
        tag: "svg",
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [
            {
                tag: "circle",
                attr: {
                    cx: "12",
                    cy: "12",
                    r: "10"
                },
                child: []
            },
            {
                tag: "path",
                attr: {
                    d: "M8.56 2.75c4.37 6.03 6.02 9.42 8.03 17.72m2.54-15.38c-3.72 4.35-8.94 5.66-16.88 5.85m19.5 1.9c-3.5-.93-6.63-.82-8.94 0-2.58.92-5.01 2.86-7.44 6.32"
                },
                child: []
            }
        ]
    })(props);
}
;
function FiDroplet(props) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$lib$2f$iconBase$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GenIcon"])({
        tag: "svg",
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [
            {
                tag: "path",
                attr: {
                    d: "M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z"
                },
                child: []
            }
        ]
    })(props);
}
;
function FiEdit2(props) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$lib$2f$iconBase$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GenIcon"])({
        tag: "svg",
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [
            {
                tag: "path",
                attr: {
                    d: "M17 3a2.828 2.828 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5L17 3z"
                },
                child: []
            }
        ]
    })(props);
}
;
function FiEdit3(props) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$lib$2f$iconBase$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GenIcon"])({
        tag: "svg",
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [
            {
                tag: "path",
                attr: {
                    d: "M12 20h9"
                },
                child: []
            },
            {
                tag: "path",
                attr: {
                    d: "M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"
                },
                child: []
            }
        ]
    })(props);
}
;
function FiEdit(props) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$lib$2f$iconBase$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GenIcon"])({
        tag: "svg",
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [
            {
                tag: "path",
                attr: {
                    d: "M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"
                },
                child: []
            },
            {
                tag: "path",
                attr: {
                    d: "M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"
                },
                child: []
            }
        ]
    })(props);
}
;
function FiExternalLink(props) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$lib$2f$iconBase$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GenIcon"])({
        tag: "svg",
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [
            {
                tag: "path",
                attr: {
                    d: "M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"
                },
                child: []
            },
            {
                tag: "polyline",
                attr: {
                    points: "15 3 21 3 21 9"
                },
                child: []
            },
            {
                tag: "line",
                attr: {
                    x1: "10",
                    y1: "14",
                    x2: "21",
                    y2: "3"
                },
                child: []
            }
        ]
    })(props);
}
;
function FiEyeOff(props) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$lib$2f$iconBase$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GenIcon"])({
        tag: "svg",
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [
            {
                tag: "path",
                attr: {
                    d: "M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"
                },
                child: []
            },
            {
                tag: "line",
                attr: {
                    x1: "1",
                    y1: "1",
                    x2: "23",
                    y2: "23"
                },
                child: []
            }
        ]
    })(props);
}
;
function FiEye(props) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$lib$2f$iconBase$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GenIcon"])({
        tag: "svg",
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [
            {
                tag: "path",
                attr: {
                    d: "M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"
                },
                child: []
            },
            {
                tag: "circle",
                attr: {
                    cx: "12",
                    cy: "12",
                    r: "3"
                },
                child: []
            }
        ]
    })(props);
}
;
function FiFacebook(props) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$lib$2f$iconBase$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GenIcon"])({
        tag: "svg",
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [
            {
                tag: "path",
                attr: {
                    d: "M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"
                },
                child: []
            }
        ]
    })(props);
}
;
function FiFastForward(props) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$lib$2f$iconBase$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GenIcon"])({
        tag: "svg",
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [
            {
                tag: "polygon",
                attr: {
                    points: "13 19 22 12 13 5 13 19"
                },
                child: []
            },
            {
                tag: "polygon",
                attr: {
                    points: "2 19 11 12 2 5 2 19"
                },
                child: []
            }
        ]
    })(props);
}
;
function FiFeather(props) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$lib$2f$iconBase$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GenIcon"])({
        tag: "svg",
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [
            {
                tag: "path",
                attr: {
                    d: "M20.24 12.24a6 6 0 0 0-8.49-8.49L5 10.5V19h8.5z"
                },
                child: []
            },
            {
                tag: "line",
                attr: {
                    x1: "16",
                    y1: "8",
                    x2: "2",
                    y2: "22"
                },
                child: []
            },
            {
                tag: "line",
                attr: {
                    x1: "17.5",
                    y1: "15",
                    x2: "9",
                    y2: "15"
                },
                child: []
            }
        ]
    })(props);
}
;
function FiFigma(props) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$lib$2f$iconBase$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GenIcon"])({
        tag: "svg",
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [
            {
                tag: "path",
                attr: {
                    d: "M5 5.5A3.5 3.5 0 0 1 8.5 2H12v7H8.5A3.5 3.5 0 0 1 5 5.5z"
                },
                child: []
            },
            {
                tag: "path",
                attr: {
                    d: "M12 2h3.5a3.5 3.5 0 1 1 0 7H12V2z"
                },
                child: []
            },
            {
                tag: "path",
                attr: {
                    d: "M12 12.5a3.5 3.5 0 1 1 7 0 3.5 3.5 0 1 1-7 0z"
                },
                child: []
            },
            {
                tag: "path",
                attr: {
                    d: "M5 19.5A3.5 3.5 0 0 1 8.5 16H12v3.5a3.5 3.5 0 1 1-7 0z"
                },
                child: []
            },
            {
                tag: "path",
                attr: {
                    d: "M5 12.5A3.5 3.5 0 0 1 8.5 9H12v7H8.5A3.5 3.5 0 0 1 5 12.5z"
                },
                child: []
            }
        ]
    })(props);
}
;
function FiFileMinus(props) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$lib$2f$iconBase$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GenIcon"])({
        tag: "svg",
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [
            {
                tag: "path",
                attr: {
                    d: "M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"
                },
                child: []
            },
            {
                tag: "polyline",
                attr: {
                    points: "14 2 14 8 20 8"
                },
                child: []
            },
            {
                tag: "line",
                attr: {
                    x1: "9",
                    y1: "15",
                    x2: "15",
                    y2: "15"
                },
                child: []
            }
        ]
    })(props);
}
;
function FiFilePlus(props) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$lib$2f$iconBase$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GenIcon"])({
        tag: "svg",
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [
            {
                tag: "path",
                attr: {
                    d: "M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"
                },
                child: []
            },
            {
                tag: "polyline",
                attr: {
                    points: "14 2 14 8 20 8"
                },
                child: []
            },
            {
                tag: "line",
                attr: {
                    x1: "12",
                    y1: "18",
                    x2: "12",
                    y2: "12"
                },
                child: []
            },
            {
                tag: "line",
                attr: {
                    x1: "9",
                    y1: "15",
                    x2: "15",
                    y2: "15"
                },
                child: []
            }
        ]
    })(props);
}
;
function FiFileText(props) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$lib$2f$iconBase$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GenIcon"])({
        tag: "svg",
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [
            {
                tag: "path",
                attr: {
                    d: "M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"
                },
                child: []
            },
            {
                tag: "polyline",
                attr: {
                    points: "14 2 14 8 20 8"
                },
                child: []
            },
            {
                tag: "line",
                attr: {
                    x1: "16",
                    y1: "13",
                    x2: "8",
                    y2: "13"
                },
                child: []
            },
            {
                tag: "line",
                attr: {
                    x1: "16",
                    y1: "17",
                    x2: "8",
                    y2: "17"
                },
                child: []
            },
            {
                tag: "polyline",
                attr: {
                    points: "10 9 9 9 8 9"
                },
                child: []
            }
        ]
    })(props);
}
;
function FiFile(props) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$lib$2f$iconBase$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GenIcon"])({
        tag: "svg",
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [
            {
                tag: "path",
                attr: {
                    d: "M13 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"
                },
                child: []
            },
            {
                tag: "polyline",
                attr: {
                    points: "13 2 13 9 20 9"
                },
                child: []
            }
        ]
    })(props);
}
;
function FiFilm(props) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$lib$2f$iconBase$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GenIcon"])({
        tag: "svg",
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [
            {
                tag: "rect",
                attr: {
                    x: "2",
                    y: "2",
                    width: "20",
                    height: "20",
                    rx: "2.18",
                    ry: "2.18"
                },
                child: []
            },
            {
                tag: "line",
                attr: {
                    x1: "7",
                    y1: "2",
                    x2: "7",
                    y2: "22"
                },
                child: []
            },
            {
                tag: "line",
                attr: {
                    x1: "17",
                    y1: "2",
                    x2: "17",
                    y2: "22"
                },
                child: []
            },
            {
                tag: "line",
                attr: {
                    x1: "2",
                    y1: "12",
                    x2: "22",
                    y2: "12"
                },
                child: []
            },
            {
                tag: "line",
                attr: {
                    x1: "2",
                    y1: "7",
                    x2: "7",
                    y2: "7"
                },
                child: []
            },
            {
                tag: "line",
                attr: {
                    x1: "2",
                    y1: "17",
                    x2: "7",
                    y2: "17"
                },
                child: []
            },
            {
                tag: "line",
                attr: {
                    x1: "17",
                    y1: "17",
                    x2: "22",
                    y2: "17"
                },
                child: []
            },
            {
                tag: "line",
                attr: {
                    x1: "17",
                    y1: "7",
                    x2: "22",
                    y2: "7"
                },
                child: []
            }
        ]
    })(props);
}
;
function FiFilter(props) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$lib$2f$iconBase$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GenIcon"])({
        tag: "svg",
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [
            {
                tag: "polygon",
                attr: {
                    points: "22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"
                },
                child: []
            }
        ]
    })(props);
}
;
function FiFlag(props) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$lib$2f$iconBase$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GenIcon"])({
        tag: "svg",
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [
            {
                tag: "path",
                attr: {
                    d: "M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"
                },
                child: []
            },
            {
                tag: "line",
                attr: {
                    x1: "4",
                    y1: "22",
                    x2: "4",
                    y2: "15"
                },
                child: []
            }
        ]
    })(props);
}
;
function FiFolderMinus(props) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$lib$2f$iconBase$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GenIcon"])({
        tag: "svg",
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [
            {
                tag: "path",
                attr: {
                    d: "M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"
                },
                child: []
            },
            {
                tag: "line",
                attr: {
                    x1: "9",
                    y1: "14",
                    x2: "15",
                    y2: "14"
                },
                child: []
            }
        ]
    })(props);
}
;
function FiFolderPlus(props) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$lib$2f$iconBase$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GenIcon"])({
        tag: "svg",
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [
            {
                tag: "path",
                attr: {
                    d: "M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"
                },
                child: []
            },
            {
                tag: "line",
                attr: {
                    x1: "12",
                    y1: "11",
                    x2: "12",
                    y2: "17"
                },
                child: []
            },
            {
                tag: "line",
                attr: {
                    x1: "9",
                    y1: "14",
                    x2: "15",
                    y2: "14"
                },
                child: []
            }
        ]
    })(props);
}
;
function FiFolder(props) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$lib$2f$iconBase$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GenIcon"])({
        tag: "svg",
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [
            {
                tag: "path",
                attr: {
                    d: "M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"
                },
                child: []
            }
        ]
    })(props);
}
;
function FiFramer(props) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$lib$2f$iconBase$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GenIcon"])({
        tag: "svg",
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [
            {
                tag: "path",
                attr: {
                    d: "M5 16V9h14V2H5l14 14h-7m-7 0l7 7v-7m-7 0h7"
                },
                child: []
            }
        ]
    })(props);
}
;
function FiFrown(props) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$lib$2f$iconBase$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GenIcon"])({
        tag: "svg",
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [
            {
                tag: "circle",
                attr: {
                    cx: "12",
                    cy: "12",
                    r: "10"
                },
                child: []
            },
            {
                tag: "path",
                attr: {
                    d: "M16 16s-1.5-2-4-2-4 2-4 2"
                },
                child: []
            },
            {
                tag: "line",
                attr: {
                    x1: "9",
                    y1: "9",
                    x2: "9.01",
                    y2: "9"
                },
                child: []
            },
            {
                tag: "line",
                attr: {
                    x1: "15",
                    y1: "9",
                    x2: "15.01",
                    y2: "9"
                },
                child: []
            }
        ]
    })(props);
}
;
function FiGift(props) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$lib$2f$iconBase$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GenIcon"])({
        tag: "svg",
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [
            {
                tag: "polyline",
                attr: {
                    points: "20 12 20 22 4 22 4 12"
                },
                child: []
            },
            {
                tag: "rect",
                attr: {
                    x: "2",
                    y: "7",
                    width: "20",
                    height: "5"
                },
                child: []
            },
            {
                tag: "line",
                attr: {
                    x1: "12",
                    y1: "22",
                    x2: "12",
                    y2: "7"
                },
                child: []
            },
            {
                tag: "path",
                attr: {
                    d: "M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7z"
                },
                child: []
            },
            {
                tag: "path",
                attr: {
                    d: "M12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z"
                },
                child: []
            }
        ]
    })(props);
}
;
function FiGitBranch(props) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$lib$2f$iconBase$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GenIcon"])({
        tag: "svg",
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [
            {
                tag: "line",
                attr: {
                    x1: "6",
                    y1: "3",
                    x2: "6",
                    y2: "15"
                },
                child: []
            },
            {
                tag: "circle",
                attr: {
                    cx: "18",
                    cy: "6",
                    r: "3"
                },
                child: []
            },
            {
                tag: "circle",
                attr: {
                    cx: "6",
                    cy: "18",
                    r: "3"
                },
                child: []
            },
            {
                tag: "path",
                attr: {
                    d: "M18 9a9 9 0 0 1-9 9"
                },
                child: []
            }
        ]
    })(props);
}
;
function FiGitCommit(props) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$lib$2f$iconBase$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GenIcon"])({
        tag: "svg",
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [
            {
                tag: "circle",
                attr: {
                    cx: "12",
                    cy: "12",
                    r: "4"
                },
                child: []
            },
            {
                tag: "line",
                attr: {
                    x1: "1.05",
                    y1: "12",
                    x2: "7",
                    y2: "12"
                },
                child: []
            },
            {
                tag: "line",
                attr: {
                    x1: "17.01",
                    y1: "12",
                    x2: "22.96",
                    y2: "12"
                },
                child: []
            }
        ]
    })(props);
}
;
function FiGitMerge(props) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$lib$2f$iconBase$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GenIcon"])({
        tag: "svg",
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [
            {
                tag: "circle",
                attr: {
                    cx: "18",
                    cy: "18",
                    r: "3"
                },
                child: []
            },
            {
                tag: "circle",
                attr: {
                    cx: "6",
                    cy: "6",
                    r: "3"
                },
                child: []
            },
            {
                tag: "path",
                attr: {
                    d: "M6 21V9a9 9 0 0 0 9 9"
                },
                child: []
            }
        ]
    })(props);
}
;
function FiGitPullRequest(props) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$lib$2f$iconBase$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GenIcon"])({
        tag: "svg",
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [
            {
                tag: "circle",
                attr: {
                    cx: "18",
                    cy: "18",
                    r: "3"
                },
                child: []
            },
            {
                tag: "circle",
                attr: {
                    cx: "6",
                    cy: "6",
                    r: "3"
                },
                child: []
            },
            {
                tag: "path",
                attr: {
                    d: "M13 6h3a2 2 0 0 1 2 2v7"
                },
                child: []
            },
            {
                tag: "line",
                attr: {
                    x1: "6",
                    y1: "9",
                    x2: "6",
                    y2: "21"
                },
                child: []
            }
        ]
    })(props);
}
;
function FiGithub(props) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$lib$2f$iconBase$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GenIcon"])({
        tag: "svg",
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [
            {
                tag: "path",
                attr: {
                    d: "M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"
                },
                child: []
            }
        ]
    })(props);
}
;
function FiGitlab(props) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$lib$2f$iconBase$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GenIcon"])({
        tag: "svg",
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [
            {
                tag: "path",
                attr: {
                    d: "M22.65 14.39L12 22.13 1.35 14.39a.84.84 0 0 1-.3-.94l1.22-3.78 2.44-7.51A.42.42 0 0 1 4.82 2a.43.43 0 0 1 .58 0 .42.42 0 0 1 .11.18l2.44 7.49h8.1l2.44-7.51A.42.42 0 0 1 18.6 2a.43.43 0 0 1 .58 0 .42.42 0 0 1 .11.18l2.44 7.51L23 13.45a.84.84 0 0 1-.35.94z"
                },
                child: []
            }
        ]
    })(props);
}
;
function FiGlobe(props) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$lib$2f$iconBase$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GenIcon"])({
        tag: "svg",
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [
            {
                tag: "circle",
                attr: {
                    cx: "12",
                    cy: "12",
                    r: "10"
                },
                child: []
            },
            {
                tag: "line",
                attr: {
                    x1: "2",
                    y1: "12",
                    x2: "22",
                    y2: "12"
                },
                child: []
            },
            {
                tag: "path",
                attr: {
                    d: "M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"
                },
                child: []
            }
        ]
    })(props);
}
;
function FiGrid(props) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$lib$2f$iconBase$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GenIcon"])({
        tag: "svg",
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [
            {
                tag: "rect",
                attr: {
                    x: "3",
                    y: "3",
                    width: "7",
                    height: "7"
                },
                child: []
            },
            {
                tag: "rect",
                attr: {
                    x: "14",
                    y: "3",
                    width: "7",
                    height: "7"
                },
                child: []
            },
            {
                tag: "rect",
                attr: {
                    x: "14",
                    y: "14",
                    width: "7",
                    height: "7"
                },
                child: []
            },
            {
                tag: "rect",
                attr: {
                    x: "3",
                    y: "14",
                    width: "7",
                    height: "7"
                },
                child: []
            }
        ]
    })(props);
}
;
function FiHardDrive(props) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$lib$2f$iconBase$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GenIcon"])({
        tag: "svg",
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [
            {
                tag: "line",
                attr: {
                    x1: "22",
                    y1: "12",
                    x2: "2",
                    y2: "12"
                },
                child: []
            },
            {
                tag: "path",
                attr: {
                    d: "M5.45 5.11L2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"
                },
                child: []
            },
            {
                tag: "line",
                attr: {
                    x1: "6",
                    y1: "16",
                    x2: "6.01",
                    y2: "16"
                },
                child: []
            },
            {
                tag: "line",
                attr: {
                    x1: "10",
                    y1: "16",
                    x2: "10.01",
                    y2: "16"
                },
                child: []
            }
        ]
    })(props);
}
;
function FiHash(props) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$lib$2f$iconBase$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GenIcon"])({
        tag: "svg",
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [
            {
                tag: "line",
                attr: {
                    x1: "4",
                    y1: "9",
                    x2: "20",
                    y2: "9"
                },
                child: []
            },
            {
                tag: "line",
                attr: {
                    x1: "4",
                    y1: "15",
                    x2: "20",
                    y2: "15"
                },
                child: []
            },
            {
                tag: "line",
                attr: {
                    x1: "10",
                    y1: "3",
                    x2: "8",
                    y2: "21"
                },
                child: []
            },
            {
                tag: "line",
                attr: {
                    x1: "16",
                    y1: "3",
                    x2: "14",
                    y2: "21"
                },
                child: []
            }
        ]
    })(props);
}
;
function FiHeadphones(props) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$lib$2f$iconBase$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GenIcon"])({
        tag: "svg",
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [
            {
                tag: "path",
                attr: {
                    d: "M3 18v-6a9 9 0 0 1 18 0v6"
                },
                child: []
            },
            {
                tag: "path",
                attr: {
                    d: "M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z"
                },
                child: []
            }
        ]
    })(props);
}
;
function FiHeart(props) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$lib$2f$iconBase$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GenIcon"])({
        tag: "svg",
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [
            {
                tag: "path",
                attr: {
                    d: "M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"
                },
                child: []
            }
        ]
    })(props);
}
;
function FiHelpCircle(props) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$lib$2f$iconBase$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GenIcon"])({
        tag: "svg",
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [
            {
                tag: "circle",
                attr: {
                    cx: "12",
                    cy: "12",
                    r: "10"
                },
                child: []
            },
            {
                tag: "path",
                attr: {
                    d: "M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"
                },
                child: []
            },
            {
                tag: "line",
                attr: {
                    x1: "12",
                    y1: "17",
                    x2: "12.01",
                    y2: "17"
                },
                child: []
            }
        ]
    })(props);
}
;
function FiHexagon(props) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$lib$2f$iconBase$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GenIcon"])({
        tag: "svg",
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [
            {
                tag: "path",
                attr: {
                    d: "M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"
                },
                child: []
            }
        ]
    })(props);
}
;
function FiHome(props) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$lib$2f$iconBase$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GenIcon"])({
        tag: "svg",
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [
            {
                tag: "path",
                attr: {
                    d: "M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"
                },
                child: []
            },
            {
                tag: "polyline",
                attr: {
                    points: "9 22 9 12 15 12 15 22"
                },
                child: []
            }
        ]
    })(props);
}
;
function FiImage(props) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$lib$2f$iconBase$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GenIcon"])({
        tag: "svg",
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [
            {
                tag: "rect",
                attr: {
                    x: "3",
                    y: "3",
                    width: "18",
                    height: "18",
                    rx: "2",
                    ry: "2"
                },
                child: []
            },
            {
                tag: "circle",
                attr: {
                    cx: "8.5",
                    cy: "8.5",
                    r: "1.5"
                },
                child: []
            },
            {
                tag: "polyline",
                attr: {
                    points: "21 15 16 10 5 21"
                },
                child: []
            }
        ]
    })(props);
}
;
function FiInbox(props) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$lib$2f$iconBase$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GenIcon"])({
        tag: "svg",
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [
            {
                tag: "polyline",
                attr: {
                    points: "22 12 16 12 14 15 10 15 8 12 2 12"
                },
                child: []
            },
            {
                tag: "path",
                attr: {
                    d: "M5.45 5.11L2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"
                },
                child: []
            }
        ]
    })(props);
}
;
function FiInfo(props) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$lib$2f$iconBase$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GenIcon"])({
        tag: "svg",
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [
            {
                tag: "circle",
                attr: {
                    cx: "12",
                    cy: "12",
                    r: "10"
                },
                child: []
            },
            {
                tag: "line",
                attr: {
                    x1: "12",
                    y1: "16",
                    x2: "12",
                    y2: "12"
                },
                child: []
            },
            {
                tag: "line",
                attr: {
                    x1: "12",
                    y1: "8",
                    x2: "12.01",
                    y2: "8"
                },
                child: []
            }
        ]
    })(props);
}
;
function FiInstagram(props) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$lib$2f$iconBase$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GenIcon"])({
        tag: "svg",
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [
            {
                tag: "rect",
                attr: {
                    x: "2",
                    y: "2",
                    width: "20",
                    height: "20",
                    rx: "5",
                    ry: "5"
                },
                child: []
            },
            {
                tag: "path",
                attr: {
                    d: "M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"
                },
                child: []
            },
            {
                tag: "line",
                attr: {
                    x1: "17.5",
                    y1: "6.5",
                    x2: "17.51",
                    y2: "6.5"
                },
                child: []
            }
        ]
    })(props);
}
;
function FiItalic(props) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$lib$2f$iconBase$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GenIcon"])({
        tag: "svg",
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [
            {
                tag: "line",
                attr: {
                    x1: "19",
                    y1: "4",
                    x2: "10",
                    y2: "4"
                },
                child: []
            },
            {
                tag: "line",
                attr: {
                    x1: "14",
                    y1: "20",
                    x2: "5",
                    y2: "20"
                },
                child: []
            },
            {
                tag: "line",
                attr: {
                    x1: "15",
                    y1: "4",
                    x2: "9",
                    y2: "20"
                },
                child: []
            }
        ]
    })(props);
}
;
function FiKey(props) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$lib$2f$iconBase$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GenIcon"])({
        tag: "svg",
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [
            {
                tag: "path",
                attr: {
                    d: "M21 2l-2 2m-7.61 7.61a5.5 5.5 0 1 1-7.778 7.778 5.5 5.5 0 0 1 7.777-7.777zm0 0L15.5 7.5m0 0l3 3L22 7l-3-3m-3.5 3.5L19 4"
                },
                child: []
            }
        ]
    })(props);
}
;
function FiLayers(props) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$lib$2f$iconBase$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GenIcon"])({
        tag: "svg",
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [
            {
                tag: "polygon",
                attr: {
                    points: "12 2 2 7 12 12 22 7 12 2"
                },
                child: []
            },
            {
                tag: "polyline",
                attr: {
                    points: "2 17 12 22 22 17"
                },
                child: []
            },
            {
                tag: "polyline",
                attr: {
                    points: "2 12 12 17 22 12"
                },
                child: []
            }
        ]
    })(props);
}
;
function FiLayout(props) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$lib$2f$iconBase$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GenIcon"])({
        tag: "svg",
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [
            {
                tag: "rect",
                attr: {
                    x: "3",
                    y: "3",
                    width: "18",
                    height: "18",
                    rx: "2",
                    ry: "2"
                },
                child: []
            },
            {
                tag: "line",
                attr: {
                    x1: "3",
                    y1: "9",
                    x2: "21",
                    y2: "9"
                },
                child: []
            },
            {
                tag: "line",
                attr: {
                    x1: "9",
                    y1: "21",
                    x2: "9",
                    y2: "9"
                },
                child: []
            }
        ]
    })(props);
}
;
function FiLifeBuoy(props) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$lib$2f$iconBase$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GenIcon"])({
        tag: "svg",
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [
            {
                tag: "circle",
                attr: {
                    cx: "12",
                    cy: "12",
                    r: "10"
                },
                child: []
            },
            {
                tag: "circle",
                attr: {
                    cx: "12",
                    cy: "12",
                    r: "4"
                },
                child: []
            },
            {
                tag: "line",
                attr: {
                    x1: "4.93",
                    y1: "4.93",
                    x2: "9.17",
                    y2: "9.17"
                },
                child: []
            },
            {
                tag: "line",
                attr: {
                    x1: "14.83",
                    y1: "14.83",
                    x2: "19.07",
                    y2: "19.07"
                },
                child: []
            },
            {
                tag: "line",
                attr: {
                    x1: "14.83",
                    y1: "9.17",
                    x2: "19.07",
                    y2: "4.93"
                },
                child: []
            },
            {
                tag: "line",
                attr: {
                    x1: "14.83",
                    y1: "9.17",
                    x2: "18.36",
                    y2: "5.64"
                },
                child: []
            },
            {
                tag: "line",
                attr: {
                    x1: "4.93",
                    y1: "19.07",
                    x2: "9.17",
                    y2: "14.83"
                },
                child: []
            }
        ]
    })(props);
}
;
function FiLink2(props) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$lib$2f$iconBase$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GenIcon"])({
        tag: "svg",
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [
            {
                tag: "path",
                attr: {
                    d: "M15 7h3a5 5 0 0 1 5 5 5 5 0 0 1-5 5h-3m-6 0H6a5 5 0 0 1-5-5 5 5 0 0 1 5-5h3"
                },
                child: []
            },
            {
                tag: "line",
                attr: {
                    x1: "8",
                    y1: "12",
                    x2: "16",
                    y2: "12"
                },
                child: []
            }
        ]
    })(props);
}
;
function FiLink(props) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$lib$2f$iconBase$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GenIcon"])({
        tag: "svg",
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [
            {
                tag: "path",
                attr: {
                    d: "M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"
                },
                child: []
            },
            {
                tag: "path",
                attr: {
                    d: "M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"
                },
                child: []
            }
        ]
    })(props);
}
;
function FiLinkedin(props) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$lib$2f$iconBase$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GenIcon"])({
        tag: "svg",
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [
            {
                tag: "path",
                attr: {
                    d: "M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"
                },
                child: []
            },
            {
                tag: "rect",
                attr: {
                    x: "2",
                    y: "9",
                    width: "4",
                    height: "12"
                },
                child: []
            },
            {
                tag: "circle",
                attr: {
                    cx: "4",
                    cy: "4",
                    r: "2"
                },
                child: []
            }
        ]
    })(props);
}
;
function FiList(props) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$lib$2f$iconBase$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GenIcon"])({
        tag: "svg",
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [
            {
                tag: "line",
                attr: {
                    x1: "8",
                    y1: "6",
                    x2: "21",
                    y2: "6"
                },
                child: []
            },
            {
                tag: "line",
                attr: {
                    x1: "8",
                    y1: "12",
                    x2: "21",
                    y2: "12"
                },
                child: []
            },
            {
                tag: "line",
                attr: {
                    x1: "8",
                    y1: "18",
                    x2: "21",
                    y2: "18"
                },
                child: []
            },
            {
                tag: "line",
                attr: {
                    x1: "3",
                    y1: "6",
                    x2: "3.01",
                    y2: "6"
                },
                child: []
            },
            {
                tag: "line",
                attr: {
                    x1: "3",
                    y1: "12",
                    x2: "3.01",
                    y2: "12"
                },
                child: []
            },
            {
                tag: "line",
                attr: {
                    x1: "3",
                    y1: "18",
                    x2: "3.01",
                    y2: "18"
                },
                child: []
            }
        ]
    })(props);
}
;
function FiLoader(props) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$lib$2f$iconBase$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GenIcon"])({
        tag: "svg",
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [
            {
                tag: "line",
                attr: {
                    x1: "12",
                    y1: "2",
                    x2: "12",
                    y2: "6"
                },
                child: []
            },
            {
                tag: "line",
                attr: {
                    x1: "12",
                    y1: "18",
                    x2: "12",
                    y2: "22"
                },
                child: []
            },
            {
                tag: "line",
                attr: {
                    x1: "4.93",
                    y1: "4.93",
                    x2: "7.76",
                    y2: "7.76"
                },
                child: []
            },
            {
                tag: "line",
                attr: {
                    x1: "16.24",
                    y1: "16.24",
                    x2: "19.07",
                    y2: "19.07"
                },
                child: []
            },
            {
                tag: "line",
                attr: {
                    x1: "2",
                    y1: "12",
                    x2: "6",
                    y2: "12"
                },
                child: []
            },
            {
                tag: "line",
                attr: {
                    x1: "18",
                    y1: "12",
                    x2: "22",
                    y2: "12"
                },
                child: []
            },
            {
                tag: "line",
                attr: {
                    x1: "4.93",
                    y1: "19.07",
                    x2: "7.76",
                    y2: "16.24"
                },
                child: []
            },
            {
                tag: "line",
                attr: {
                    x1: "16.24",
                    y1: "7.76",
                    x2: "19.07",
                    y2: "4.93"
                },
                child: []
            }
        ]
    })(props);
}
;
function FiLock(props) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$lib$2f$iconBase$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GenIcon"])({
        tag: "svg",
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [
            {
                tag: "rect",
                attr: {
                    x: "3",
                    y: "11",
                    width: "18",
                    height: "11",
                    rx: "2",
                    ry: "2"
                },
                child: []
            },
            {
                tag: "path",
                attr: {
                    d: "M7 11V7a5 5 0 0 1 10 0v4"
                },
                child: []
            }
        ]
    })(props);
}
;
function FiLogIn(props) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$lib$2f$iconBase$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GenIcon"])({
        tag: "svg",
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [
            {
                tag: "path",
                attr: {
                    d: "M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"
                },
                child: []
            },
            {
                tag: "polyline",
                attr: {
                    points: "10 17 15 12 10 7"
                },
                child: []
            },
            {
                tag: "line",
                attr: {
                    x1: "15",
                    y1: "12",
                    x2: "3",
                    y2: "12"
                },
                child: []
            }
        ]
    })(props);
}
;
function FiLogOut(props) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$lib$2f$iconBase$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GenIcon"])({
        tag: "svg",
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [
            {
                tag: "path",
                attr: {
                    d: "M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"
                },
                child: []
            },
            {
                tag: "polyline",
                attr: {
                    points: "16 17 21 12 16 7"
                },
                child: []
            },
            {
                tag: "line",
                attr: {
                    x1: "21",
                    y1: "12",
                    x2: "9",
                    y2: "12"
                },
                child: []
            }
        ]
    })(props);
}
;
function FiMail(props) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$lib$2f$iconBase$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GenIcon"])({
        tag: "svg",
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [
            {
                tag: "path",
                attr: {
                    d: "M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"
                },
                child: []
            },
            {
                tag: "polyline",
                attr: {
                    points: "22,6 12,13 2,6"
                },
                child: []
            }
        ]
    })(props);
}
;
function FiMapPin(props) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$lib$2f$iconBase$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GenIcon"])({
        tag: "svg",
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [
            {
                tag: "path",
                attr: {
                    d: "M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"
                },
                child: []
            },
            {
                tag: "circle",
                attr: {
                    cx: "12",
                    cy: "10",
                    r: "3"
                },
                child: []
            }
        ]
    })(props);
}
;
function FiMap(props) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$lib$2f$iconBase$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GenIcon"])({
        tag: "svg",
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [
            {
                tag: "polygon",
                attr: {
                    points: "1 6 1 22 8 18 16 22 23 18 23 2 16 6 8 2 1 6"
                },
                child: []
            },
            {
                tag: "line",
                attr: {
                    x1: "8",
                    y1: "2",
                    x2: "8",
                    y2: "18"
                },
                child: []
            },
            {
                tag: "line",
                attr: {
                    x1: "16",
                    y1: "6",
                    x2: "16",
                    y2: "22"
                },
                child: []
            }
        ]
    })(props);
}
;
function FiMaximize2(props) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$lib$2f$iconBase$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GenIcon"])({
        tag: "svg",
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [
            {
                tag: "polyline",
                attr: {
                    points: "15 3 21 3 21 9"
                },
                child: []
            },
            {
                tag: "polyline",
                attr: {
                    points: "9 21 3 21 3 15"
                },
                child: []
            },
            {
                tag: "line",
                attr: {
                    x1: "21",
                    y1: "3",
                    x2: "14",
                    y2: "10"
                },
                child: []
            },
            {
                tag: "line",
                attr: {
                    x1: "3",
                    y1: "21",
                    x2: "10",
                    y2: "14"
                },
                child: []
            }
        ]
    })(props);
}
;
function FiMaximize(props) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$lib$2f$iconBase$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GenIcon"])({
        tag: "svg",
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [
            {
                tag: "path",
                attr: {
                    d: "M8 3H5a2 2 0 0 0-2 2v3m18 0V5a2 2 0 0 0-2-2h-3m0 18h3a2 2 0 0 0 2-2v-3M3 16v3a2 2 0 0 0 2 2h3"
                },
                child: []
            }
        ]
    })(props);
}
;
function FiMeh(props) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$lib$2f$iconBase$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GenIcon"])({
        tag: "svg",
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [
            {
                tag: "circle",
                attr: {
                    cx: "12",
                    cy: "12",
                    r: "10"
                },
                child: []
            },
            {
                tag: "line",
                attr: {
                    x1: "8",
                    y1: "15",
                    x2: "16",
                    y2: "15"
                },
                child: []
            },
            {
                tag: "line",
                attr: {
                    x1: "9",
                    y1: "9",
                    x2: "9.01",
                    y2: "9"
                },
                child: []
            },
            {
                tag: "line",
                attr: {
                    x1: "15",
                    y1: "9",
                    x2: "15.01",
                    y2: "9"
                },
                child: []
            }
        ]
    })(props);
}
;
function FiMenu(props) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$lib$2f$iconBase$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GenIcon"])({
        tag: "svg",
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [
            {
                tag: "line",
                attr: {
                    x1: "3",
                    y1: "12",
                    x2: "21",
                    y2: "12"
                },
                child: []
            },
            {
                tag: "line",
                attr: {
                    x1: "3",
                    y1: "6",
                    x2: "21",
                    y2: "6"
                },
                child: []
            },
            {
                tag: "line",
                attr: {
                    x1: "3",
                    y1: "18",
                    x2: "21",
                    y2: "18"
                },
                child: []
            }
        ]
    })(props);
}
;
function FiMessageCircle(props) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$lib$2f$iconBase$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GenIcon"])({
        tag: "svg",
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [
            {
                tag: "path",
                attr: {
                    d: "M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"
                },
                child: []
            }
        ]
    })(props);
}
;
function FiMessageSquare(props) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$lib$2f$iconBase$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GenIcon"])({
        tag: "svg",
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [
            {
                tag: "path",
                attr: {
                    d: "M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"
                },
                child: []
            }
        ]
    })(props);
}
;
function FiMicOff(props) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$lib$2f$iconBase$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GenIcon"])({
        tag: "svg",
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [
            {
                tag: "line",
                attr: {
                    x1: "1",
                    y1: "1",
                    x2: "23",
                    y2: "23"
                },
                child: []
            },
            {
                tag: "path",
                attr: {
                    d: "M9 9v3a3 3 0 0 0 5.12 2.12M15 9.34V4a3 3 0 0 0-5.94-.6"
                },
                child: []
            },
            {
                tag: "path",
                attr: {
                    d: "M17 16.95A7 7 0 0 1 5 12v-2m14 0v2a7 7 0 0 1-.11 1.23"
                },
                child: []
            },
            {
                tag: "line",
                attr: {
                    x1: "12",
                    y1: "19",
                    x2: "12",
                    y2: "23"
                },
                child: []
            },
            {
                tag: "line",
                attr: {
                    x1: "8",
                    y1: "23",
                    x2: "16",
                    y2: "23"
                },
                child: []
            }
        ]
    })(props);
}
;
function FiMic(props) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$lib$2f$iconBase$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GenIcon"])({
        tag: "svg",
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [
            {
                tag: "path",
                attr: {
                    d: "M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"
                },
                child: []
            },
            {
                tag: "path",
                attr: {
                    d: "M19 10v2a7 7 0 0 1-14 0v-2"
                },
                child: []
            },
            {
                tag: "line",
                attr: {
                    x1: "12",
                    y1: "19",
                    x2: "12",
                    y2: "23"
                },
                child: []
            },
            {
                tag: "line",
                attr: {
                    x1: "8",
                    y1: "23",
                    x2: "16",
                    y2: "23"
                },
                child: []
            }
        ]
    })(props);
}
;
function FiMinimize2(props) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$lib$2f$iconBase$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GenIcon"])({
        tag: "svg",
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [
            {
                tag: "polyline",
                attr: {
                    points: "4 14 10 14 10 20"
                },
                child: []
            },
            {
                tag: "polyline",
                attr: {
                    points: "20 10 14 10 14 4"
                },
                child: []
            },
            {
                tag: "line",
                attr: {
                    x1: "14",
                    y1: "10",
                    x2: "21",
                    y2: "3"
                },
                child: []
            },
            {
                tag: "line",
                attr: {
                    x1: "3",
                    y1: "21",
                    x2: "10",
                    y2: "14"
                },
                child: []
            }
        ]
    })(props);
}
;
function FiMinimize(props) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$lib$2f$iconBase$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GenIcon"])({
        tag: "svg",
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [
            {
                tag: "path",
                attr: {
                    d: "M8 3v3a2 2 0 0 1-2 2H3m18 0h-3a2 2 0 0 1-2-2V3m0 18v-3a2 2 0 0 1 2-2h3M3 16h3a2 2 0 0 1 2 2v3"
                },
                child: []
            }
        ]
    })(props);
}
;
function FiMinusCircle(props) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$lib$2f$iconBase$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GenIcon"])({
        tag: "svg",
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [
            {
                tag: "circle",
                attr: {
                    cx: "12",
                    cy: "12",
                    r: "10"
                },
                child: []
            },
            {
                tag: "line",
                attr: {
                    x1: "8",
                    y1: "12",
                    x2: "16",
                    y2: "12"
                },
                child: []
            }
        ]
    })(props);
}
;
function FiMinusSquare(props) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$lib$2f$iconBase$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GenIcon"])({
        tag: "svg",
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [
            {
                tag: "rect",
                attr: {
                    x: "3",
                    y: "3",
                    width: "18",
                    height: "18",
                    rx: "2",
                    ry: "2"
                },
                child: []
            },
            {
                tag: "line",
                attr: {
                    x1: "8",
                    y1: "12",
                    x2: "16",
                    y2: "12"
                },
                child: []
            }
        ]
    })(props);
}
;
function FiMinus(props) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$lib$2f$iconBase$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GenIcon"])({
        tag: "svg",
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [
            {
                tag: "line",
                attr: {
                    x1: "5",
                    y1: "12",
                    x2: "19",
                    y2: "12"
                },
                child: []
            }
        ]
    })(props);
}
;
function FiMonitor(props) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$lib$2f$iconBase$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GenIcon"])({
        tag: "svg",
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [
            {
                tag: "rect",
                attr: {
                    x: "2",
                    y: "3",
                    width: "20",
                    height: "14",
                    rx: "2",
                    ry: "2"
                },
                child: []
            },
            {
                tag: "line",
                attr: {
                    x1: "8",
                    y1: "21",
                    x2: "16",
                    y2: "21"
                },
                child: []
            },
            {
                tag: "line",
                attr: {
                    x1: "12",
                    y1: "17",
                    x2: "12",
                    y2: "21"
                },
                child: []
            }
        ]
    })(props);
}
;
function FiMoon(props) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$lib$2f$iconBase$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GenIcon"])({
        tag: "svg",
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [
            {
                tag: "path",
                attr: {
                    d: "M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"
                },
                child: []
            }
        ]
    })(props);
}
;
function FiMoreHorizontal(props) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$lib$2f$iconBase$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GenIcon"])({
        tag: "svg",
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [
            {
                tag: "circle",
                attr: {
                    cx: "12",
                    cy: "12",
                    r: "1"
                },
                child: []
            },
            {
                tag: "circle",
                attr: {
                    cx: "19",
                    cy: "12",
                    r: "1"
                },
                child: []
            },
            {
                tag: "circle",
                attr: {
                    cx: "5",
                    cy: "12",
                    r: "1"
                },
                child: []
            }
        ]
    })(props);
}
;
function FiMoreVertical(props) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$lib$2f$iconBase$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GenIcon"])({
        tag: "svg",
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [
            {
                tag: "circle",
                attr: {
                    cx: "12",
                    cy: "12",
                    r: "1"
                },
                child: []
            },
            {
                tag: "circle",
                attr: {
                    cx: "12",
                    cy: "5",
                    r: "1"
                },
                child: []
            },
            {
                tag: "circle",
                attr: {
                    cx: "12",
                    cy: "19",
                    r: "1"
                },
                child: []
            }
        ]
    })(props);
}
;
function FiMousePointer(props) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$lib$2f$iconBase$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GenIcon"])({
        tag: "svg",
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [
            {
                tag: "path",
                attr: {
                    d: "M3 3l7.07 16.97 2.51-7.39 7.39-2.51L3 3z"
                },
                child: []
            },
            {
                tag: "path",
                attr: {
                    d: "M13 13l6 6"
                },
                child: []
            }
        ]
    })(props);
}
;
function FiMove(props) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$lib$2f$iconBase$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GenIcon"])({
        tag: "svg",
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [
            {
                tag: "polyline",
                attr: {
                    points: "5 9 2 12 5 15"
                },
                child: []
            },
            {
                tag: "polyline",
                attr: {
                    points: "9 5 12 2 15 5"
                },
                child: []
            },
            {
                tag: "polyline",
                attr: {
                    points: "15 19 12 22 9 19"
                },
                child: []
            },
            {
                tag: "polyline",
                attr: {
                    points: "19 9 22 12 19 15"
                },
                child: []
            },
            {
                tag: "line",
                attr: {
                    x1: "2",
                    y1: "12",
                    x2: "22",
                    y2: "12"
                },
                child: []
            },
            {
                tag: "line",
                attr: {
                    x1: "12",
                    y1: "2",
                    x2: "12",
                    y2: "22"
                },
                child: []
            }
        ]
    })(props);
}
;
function FiMusic(props) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$lib$2f$iconBase$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GenIcon"])({
        tag: "svg",
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [
            {
                tag: "path",
                attr: {
                    d: "M9 18V5l12-2v13"
                },
                child: []
            },
            {
                tag: "circle",
                attr: {
                    cx: "6",
                    cy: "18",
                    r: "3"
                },
                child: []
            },
            {
                tag: "circle",
                attr: {
                    cx: "18",
                    cy: "16",
                    r: "3"
                },
                child: []
            }
        ]
    })(props);
}
;
function FiNavigation2(props) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$lib$2f$iconBase$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GenIcon"])({
        tag: "svg",
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [
            {
                tag: "polygon",
                attr: {
                    points: "12 2 19 21 12 17 5 21 12 2"
                },
                child: []
            }
        ]
    })(props);
}
;
function FiNavigation(props) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$lib$2f$iconBase$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GenIcon"])({
        tag: "svg",
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [
            {
                tag: "polygon",
                attr: {
                    points: "3 11 22 2 13 21 11 13 3 11"
                },
                child: []
            }
        ]
    })(props);
}
;
function FiOctagon(props) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$lib$2f$iconBase$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GenIcon"])({
        tag: "svg",
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [
            {
                tag: "polygon",
                attr: {
                    points: "7.86 2 16.14 2 22 7.86 22 16.14 16.14 22 7.86 22 2 16.14 2 7.86 7.86 2"
                },
                child: []
            }
        ]
    })(props);
}
;
function FiPackage(props) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$lib$2f$iconBase$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GenIcon"])({
        tag: "svg",
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [
            {
                tag: "line",
                attr: {
                    x1: "16.5",
                    y1: "9.4",
                    x2: "7.5",
                    y2: "4.21"
                },
                child: []
            },
            {
                tag: "path",
                attr: {
                    d: "M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"
                },
                child: []
            },
            {
                tag: "polyline",
                attr: {
                    points: "3.27 6.96 12 12.01 20.73 6.96"
                },
                child: []
            },
            {
                tag: "line",
                attr: {
                    x1: "12",
                    y1: "22.08",
                    x2: "12",
                    y2: "12"
                },
                child: []
            }
        ]
    })(props);
}
;
function FiPaperclip(props) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$lib$2f$iconBase$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GenIcon"])({
        tag: "svg",
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [
            {
                tag: "path",
                attr: {
                    d: "M21.44 11.05l-9.19 9.19a6 6 0 0 1-8.49-8.49l9.19-9.19a4 4 0 0 1 5.66 5.66l-9.2 9.19a2 2 0 0 1-2.83-2.83l8.49-8.48"
                },
                child: []
            }
        ]
    })(props);
}
;
function FiPauseCircle(props) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$lib$2f$iconBase$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GenIcon"])({
        tag: "svg",
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [
            {
                tag: "circle",
                attr: {
                    cx: "12",
                    cy: "12",
                    r: "10"
                },
                child: []
            },
            {
                tag: "line",
                attr: {
                    x1: "10",
                    y1: "15",
                    x2: "10",
                    y2: "9"
                },
                child: []
            },
            {
                tag: "line",
                attr: {
                    x1: "14",
                    y1: "15",
                    x2: "14",
                    y2: "9"
                },
                child: []
            }
        ]
    })(props);
}
;
function FiPause(props) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$lib$2f$iconBase$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GenIcon"])({
        tag: "svg",
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [
            {
                tag: "rect",
                attr: {
                    x: "6",
                    y: "4",
                    width: "4",
                    height: "16"
                },
                child: []
            },
            {
                tag: "rect",
                attr: {
                    x: "14",
                    y: "4",
                    width: "4",
                    height: "16"
                },
                child: []
            }
        ]
    })(props);
}
;
function FiPenTool(props) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$lib$2f$iconBase$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GenIcon"])({
        tag: "svg",
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [
            {
                tag: "path",
                attr: {
                    d: "M12 19l7-7 3 3-7 7-3-3z"
                },
                child: []
            },
            {
                tag: "path",
                attr: {
                    d: "M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z"
                },
                child: []
            },
            {
                tag: "path",
                attr: {
                    d: "M2 2l7.586 7.586"
                },
                child: []
            },
            {
                tag: "circle",
                attr: {
                    cx: "11",
                    cy: "11",
                    r: "2"
                },
                child: []
            }
        ]
    })(props);
}
;
function FiPercent(props) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$lib$2f$iconBase$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GenIcon"])({
        tag: "svg",
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [
            {
                tag: "line",
                attr: {
                    x1: "19",
                    y1: "5",
                    x2: "5",
                    y2: "19"
                },
                child: []
            },
            {
                tag: "circle",
                attr: {
                    cx: "6.5",
                    cy: "6.5",
                    r: "2.5"
                },
                child: []
            },
            {
                tag: "circle",
                attr: {
                    cx: "17.5",
                    cy: "17.5",
                    r: "2.5"
                },
                child: []
            }
        ]
    })(props);
}
;
function FiPhoneCall(props) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$lib$2f$iconBase$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GenIcon"])({
        tag: "svg",
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [
            {
                tag: "path",
                attr: {
                    d: "M15.05 5A5 5 0 0 1 19 8.95M15.05 1A9 9 0 0 1 23 8.94m-1 7.98v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"
                },
                child: []
            }
        ]
    })(props);
}
;
function FiPhoneForwarded(props) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$lib$2f$iconBase$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GenIcon"])({
        tag: "svg",
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [
            {
                tag: "polyline",
                attr: {
                    points: "19 1 23 5 19 9"
                },
                child: []
            },
            {
                tag: "line",
                attr: {
                    x1: "15",
                    y1: "5",
                    x2: "23",
                    y2: "5"
                },
                child: []
            },
            {
                tag: "path",
                attr: {
                    d: "M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"
                },
                child: []
            }
        ]
    })(props);
}
;
function FiPhoneIncoming(props) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$lib$2f$iconBase$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GenIcon"])({
        tag: "svg",
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [
            {
                tag: "polyline",
                attr: {
                    points: "16 2 16 8 22 8"
                },
                child: []
            },
            {
                tag: "line",
                attr: {
                    x1: "23",
                    y1: "1",
                    x2: "16",
                    y2: "8"
                },
                child: []
            },
            {
                tag: "path",
                attr: {
                    d: "M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"
                },
                child: []
            }
        ]
    })(props);
}
;
function FiPhoneMissed(props) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$lib$2f$iconBase$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GenIcon"])({
        tag: "svg",
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [
            {
                tag: "line",
                attr: {
                    x1: "23",
                    y1: "1",
                    x2: "17",
                    y2: "7"
                },
                child: []
            },
            {
                tag: "line",
                attr: {
                    x1: "17",
                    y1: "1",
                    x2: "23",
                    y2: "7"
                },
                child: []
            },
            {
                tag: "path",
                attr: {
                    d: "M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"
                },
                child: []
            }
        ]
    })(props);
}
;
function FiPhoneOff(props) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$lib$2f$iconBase$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GenIcon"])({
        tag: "svg",
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [
            {
                tag: "path",
                attr: {
                    d: "M10.68 13.31a16 16 0 0 0 3.41 2.6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7 2 2 0 0 1 1.72 2v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.42 19.42 0 0 1-3.33-2.67m-2.67-3.34a19.79 19.79 0 0 1-3.07-8.63A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91"
                },
                child: []
            },
            {
                tag: "line",
                attr: {
                    x1: "23",
                    y1: "1",
                    x2: "1",
                    y2: "23"
                },
                child: []
            }
        ]
    })(props);
}
;
function FiPhoneOutgoing(props) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$lib$2f$iconBase$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GenIcon"])({
        tag: "svg",
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [
            {
                tag: "polyline",
                attr: {
                    points: "23 7 23 1 17 1"
                },
                child: []
            },
            {
                tag: "line",
                attr: {
                    x1: "16",
                    y1: "8",
                    x2: "23",
                    y2: "1"
                },
                child: []
            },
            {
                tag: "path",
                attr: {
                    d: "M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"
                },
                child: []
            }
        ]
    })(props);
}
;
function FiPhone(props) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$lib$2f$iconBase$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GenIcon"])({
        tag: "svg",
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [
            {
                tag: "path",
                attr: {
                    d: "M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"
                },
                child: []
            }
        ]
    })(props);
}
;
function FiPieChart(props) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$lib$2f$iconBase$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GenIcon"])({
        tag: "svg",
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [
            {
                tag: "path",
                attr: {
                    d: "M21.21 15.89A10 10 0 1 1 8 2.83"
                },
                child: []
            },
            {
                tag: "path",
                attr: {
                    d: "M22 12A10 10 0 0 0 12 2v10z"
                },
                child: []
            }
        ]
    })(props);
}
;
function FiPlayCircle(props) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$lib$2f$iconBase$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GenIcon"])({
        tag: "svg",
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [
            {
                tag: "circle",
                attr: {
                    cx: "12",
                    cy: "12",
                    r: "10"
                },
                child: []
            },
            {
                tag: "polygon",
                attr: {
                    points: "10 8 16 12 10 16 10 8"
                },
                child: []
            }
        ]
    })(props);
}
;
function FiPlay(props) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$lib$2f$iconBase$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GenIcon"])({
        tag: "svg",
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [
            {
                tag: "polygon",
                attr: {
                    points: "5 3 19 12 5 21 5 3"
                },
                child: []
            }
        ]
    })(props);
}
;
function FiPlusCircle(props) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$lib$2f$iconBase$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GenIcon"])({
        tag: "svg",
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [
            {
                tag: "circle",
                attr: {
                    cx: "12",
                    cy: "12",
                    r: "10"
                },
                child: []
            },
            {
                tag: "line",
                attr: {
                    x1: "12",
                    y1: "8",
                    x2: "12",
                    y2: "16"
                },
                child: []
            },
            {
                tag: "line",
                attr: {
                    x1: "8",
                    y1: "12",
                    x2: "16",
                    y2: "12"
                },
                child: []
            }
        ]
    })(props);
}
;
function FiPlusSquare(props) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$lib$2f$iconBase$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GenIcon"])({
        tag: "svg",
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [
            {
                tag: "rect",
                attr: {
                    x: "3",
                    y: "3",
                    width: "18",
                    height: "18",
                    rx: "2",
                    ry: "2"
                },
                child: []
            },
            {
                tag: "line",
                attr: {
                    x1: "12",
                    y1: "8",
                    x2: "12",
                    y2: "16"
                },
                child: []
            },
            {
                tag: "line",
                attr: {
                    x1: "8",
                    y1: "12",
                    x2: "16",
                    y2: "12"
                },
                child: []
            }
        ]
    })(props);
}
;
function FiPlus(props) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$lib$2f$iconBase$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GenIcon"])({
        tag: "svg",
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [
            {
                tag: "line",
                attr: {
                    x1: "12",
                    y1: "5",
                    x2: "12",
                    y2: "19"
                },
                child: []
            },
            {
                tag: "line",
                attr: {
                    x1: "5",
                    y1: "12",
                    x2: "19",
                    y2: "12"
                },
                child: []
            }
        ]
    })(props);
}
;
function FiPocket(props) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$lib$2f$iconBase$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GenIcon"])({
        tag: "svg",
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [
            {
                tag: "path",
                attr: {
                    d: "M4 3h16a2 2 0 0 1 2 2v6a10 10 0 0 1-10 10A10 10 0 0 1 2 11V5a2 2 0 0 1 2-2z"
                },
                child: []
            },
            {
                tag: "polyline",
                attr: {
                    points: "8 10 12 14 16 10"
                },
                child: []
            }
        ]
    })(props);
}
;
function FiPower(props) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$lib$2f$iconBase$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GenIcon"])({
        tag: "svg",
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [
            {
                tag: "path",
                attr: {
                    d: "M18.36 6.64a9 9 0 1 1-12.73 0"
                },
                child: []
            },
            {
                tag: "line",
                attr: {
                    x1: "12",
                    y1: "2",
                    x2: "12",
                    y2: "12"
                },
                child: []
            }
        ]
    })(props);
}
;
function FiPrinter(props) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$lib$2f$iconBase$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GenIcon"])({
        tag: "svg",
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [
            {
                tag: "polyline",
                attr: {
                    points: "6 9 6 2 18 2 18 9"
                },
                child: []
            },
            {
                tag: "path",
                attr: {
                    d: "M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"
                },
                child: []
            },
            {
                tag: "rect",
                attr: {
                    x: "6",
                    y: "14",
                    width: "12",
                    height: "8"
                },
                child: []
            }
        ]
    })(props);
}
;
function FiRadio(props) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$lib$2f$iconBase$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GenIcon"])({
        tag: "svg",
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [
            {
                tag: "circle",
                attr: {
                    cx: "12",
                    cy: "12",
                    r: "2"
                },
                child: []
            },
            {
                tag: "path",
                attr: {
                    d: "M16.24 7.76a6 6 0 0 1 0 8.49m-8.48-.01a6 6 0 0 1 0-8.49m11.31-2.82a10 10 0 0 1 0 14.14m-14.14 0a10 10 0 0 1 0-14.14"
                },
                child: []
            }
        ]
    })(props);
}
;
function FiRefreshCcw(props) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$lib$2f$iconBase$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GenIcon"])({
        tag: "svg",
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [
            {
                tag: "polyline",
                attr: {
                    points: "1 4 1 10 7 10"
                },
                child: []
            },
            {
                tag: "polyline",
                attr: {
                    points: "23 20 23 14 17 14"
                },
                child: []
            },
            {
                tag: "path",
                attr: {
                    d: "M20.49 9A9 9 0 0 0 5.64 5.64L1 10m22 4l-4.64 4.36A9 9 0 0 1 3.51 15"
                },
                child: []
            }
        ]
    })(props);
}
;
function FiRefreshCw(props) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$lib$2f$iconBase$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GenIcon"])({
        tag: "svg",
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [
            {
                tag: "polyline",
                attr: {
                    points: "23 4 23 10 17 10"
                },
                child: []
            },
            {
                tag: "polyline",
                attr: {
                    points: "1 20 1 14 7 14"
                },
                child: []
            },
            {
                tag: "path",
                attr: {
                    d: "M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"
                },
                child: []
            }
        ]
    })(props);
}
;
function FiRepeat(props) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$lib$2f$iconBase$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GenIcon"])({
        tag: "svg",
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [
            {
                tag: "polyline",
                attr: {
                    points: "17 1 21 5 17 9"
                },
                child: []
            },
            {
                tag: "path",
                attr: {
                    d: "M3 11V9a4 4 0 0 1 4-4h14"
                },
                child: []
            },
            {
                tag: "polyline",
                attr: {
                    points: "7 23 3 19 7 15"
                },
                child: []
            },
            {
                tag: "path",
                attr: {
                    d: "M21 13v2a4 4 0 0 1-4 4H3"
                },
                child: []
            }
        ]
    })(props);
}
;
function FiRewind(props) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$lib$2f$iconBase$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GenIcon"])({
        tag: "svg",
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [
            {
                tag: "polygon",
                attr: {
                    points: "11 19 2 12 11 5 11 19"
                },
                child: []
            },
            {
                tag: "polygon",
                attr: {
                    points: "22 19 13 12 22 5 22 19"
                },
                child: []
            }
        ]
    })(props);
}
;
function FiRotateCcw(props) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$lib$2f$iconBase$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GenIcon"])({
        tag: "svg",
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [
            {
                tag: "polyline",
                attr: {
                    points: "1 4 1 10 7 10"
                },
                child: []
            },
            {
                tag: "path",
                attr: {
                    d: "M3.51 15a9 9 0 1 0 2.13-9.36L1 10"
                },
                child: []
            }
        ]
    })(props);
}
;
function FiRotateCw(props) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$lib$2f$iconBase$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GenIcon"])({
        tag: "svg",
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [
            {
                tag: "polyline",
                attr: {
                    points: "23 4 23 10 17 10"
                },
                child: []
            },
            {
                tag: "path",
                attr: {
                    d: "M20.49 15a9 9 0 1 1-2.12-9.36L23 10"
                },
                child: []
            }
        ]
    })(props);
}
;
function FiRss(props) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$lib$2f$iconBase$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GenIcon"])({
        tag: "svg",
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [
            {
                tag: "path",
                attr: {
                    d: "M4 11a9 9 0 0 1 9 9"
                },
                child: []
            },
            {
                tag: "path",
                attr: {
                    d: "M4 4a16 16 0 0 1 16 16"
                },
                child: []
            },
            {
                tag: "circle",
                attr: {
                    cx: "5",
                    cy: "19",
                    r: "1"
                },
                child: []
            }
        ]
    })(props);
}
;
function FiSave(props) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$lib$2f$iconBase$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GenIcon"])({
        tag: "svg",
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [
            {
                tag: "path",
                attr: {
                    d: "M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"
                },
                child: []
            },
            {
                tag: "polyline",
                attr: {
                    points: "17 21 17 13 7 13 7 21"
                },
                child: []
            },
            {
                tag: "polyline",
                attr: {
                    points: "7 3 7 8 15 8"
                },
                child: []
            }
        ]
    })(props);
}
;
function FiScissors(props) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$lib$2f$iconBase$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GenIcon"])({
        tag: "svg",
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [
            {
                tag: "circle",
                attr: {
                    cx: "6",
                    cy: "6",
                    r: "3"
                },
                child: []
            },
            {
                tag: "circle",
                attr: {
                    cx: "6",
                    cy: "18",
                    r: "3"
                },
                child: []
            },
            {
                tag: "line",
                attr: {
                    x1: "20",
                    y1: "4",
                    x2: "8.12",
                    y2: "15.88"
                },
                child: []
            },
            {
                tag: "line",
                attr: {
                    x1: "14.47",
                    y1: "14.48",
                    x2: "20",
                    y2: "20"
                },
                child: []
            },
            {
                tag: "line",
                attr: {
                    x1: "8.12",
                    y1: "8.12",
                    x2: "12",
                    y2: "12"
                },
                child: []
            }
        ]
    })(props);
}
;
function FiSearch(props) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$lib$2f$iconBase$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GenIcon"])({
        tag: "svg",
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [
            {
                tag: "circle",
                attr: {
                    cx: "11",
                    cy: "11",
                    r: "8"
                },
                child: []
            },
            {
                tag: "line",
                attr: {
                    x1: "21",
                    y1: "21",
                    x2: "16.65",
                    y2: "16.65"
                },
                child: []
            }
        ]
    })(props);
}
;
function FiSend(props) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$lib$2f$iconBase$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GenIcon"])({
        tag: "svg",
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [
            {
                tag: "line",
                attr: {
                    x1: "22",
                    y1: "2",
                    x2: "11",
                    y2: "13"
                },
                child: []
            },
            {
                tag: "polygon",
                attr: {
                    points: "22 2 15 22 11 13 2 9 22 2"
                },
                child: []
            }
        ]
    })(props);
}
;
function FiServer(props) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$lib$2f$iconBase$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GenIcon"])({
        tag: "svg",
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [
            {
                tag: "rect",
                attr: {
                    x: "2",
                    y: "2",
                    width: "20",
                    height: "8",
                    rx: "2",
                    ry: "2"
                },
                child: []
            },
            {
                tag: "rect",
                attr: {
                    x: "2",
                    y: "14",
                    width: "20",
                    height: "8",
                    rx: "2",
                    ry: "2"
                },
                child: []
            },
            {
                tag: "line",
                attr: {
                    x1: "6",
                    y1: "6",
                    x2: "6.01",
                    y2: "6"
                },
                child: []
            },
            {
                tag: "line",
                attr: {
                    x1: "6",
                    y1: "18",
                    x2: "6.01",
                    y2: "18"
                },
                child: []
            }
        ]
    })(props);
}
;
function FiSettings(props) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$lib$2f$iconBase$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GenIcon"])({
        tag: "svg",
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [
            {
                tag: "circle",
                attr: {
                    cx: "12",
                    cy: "12",
                    r: "3"
                },
                child: []
            },
            {
                tag: "path",
                attr: {
                    d: "M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"
                },
                child: []
            }
        ]
    })(props);
}
;
function FiShare2(props) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$lib$2f$iconBase$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GenIcon"])({
        tag: "svg",
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [
            {
                tag: "circle",
                attr: {
                    cx: "18",
                    cy: "5",
                    r: "3"
                },
                child: []
            },
            {
                tag: "circle",
                attr: {
                    cx: "6",
                    cy: "12",
                    r: "3"
                },
                child: []
            },
            {
                tag: "circle",
                attr: {
                    cx: "18",
                    cy: "19",
                    r: "3"
                },
                child: []
            },
            {
                tag: "line",
                attr: {
                    x1: "8.59",
                    y1: "13.51",
                    x2: "15.42",
                    y2: "17.49"
                },
                child: []
            },
            {
                tag: "line",
                attr: {
                    x1: "15.41",
                    y1: "6.51",
                    x2: "8.59",
                    y2: "10.49"
                },
                child: []
            }
        ]
    })(props);
}
;
function FiShare(props) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$lib$2f$iconBase$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GenIcon"])({
        tag: "svg",
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [
            {
                tag: "path",
                attr: {
                    d: "M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8"
                },
                child: []
            },
            {
                tag: "polyline",
                attr: {
                    points: "16 6 12 2 8 6"
                },
                child: []
            },
            {
                tag: "line",
                attr: {
                    x1: "12",
                    y1: "2",
                    x2: "12",
                    y2: "15"
                },
                child: []
            }
        ]
    })(props);
}
;
function FiShieldOff(props) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$lib$2f$iconBase$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GenIcon"])({
        tag: "svg",
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [
            {
                tag: "path",
                attr: {
                    d: "M19.69 14a6.9 6.9 0 0 0 .31-2V5l-8-3-3.16 1.18"
                },
                child: []
            },
            {
                tag: "path",
                attr: {
                    d: "M4.73 4.73L4 5v7c0 6 8 10 8 10a20.29 20.29 0 0 0 5.62-4.38"
                },
                child: []
            },
            {
                tag: "line",
                attr: {
                    x1: "1",
                    y1: "1",
                    x2: "23",
                    y2: "23"
                },
                child: []
            }
        ]
    })(props);
}
;
function FiShield(props) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$lib$2f$iconBase$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GenIcon"])({
        tag: "svg",
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [
            {
                tag: "path",
                attr: {
                    d: "M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"
                },
                child: []
            }
        ]
    })(props);
}
;
function FiShoppingBag(props) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$lib$2f$iconBase$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GenIcon"])({
        tag: "svg",
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [
            {
                tag: "path",
                attr: {
                    d: "M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"
                },
                child: []
            },
            {
                tag: "line",
                attr: {
                    x1: "3",
                    y1: "6",
                    x2: "21",
                    y2: "6"
                },
                child: []
            },
            {
                tag: "path",
                attr: {
                    d: "M16 10a4 4 0 0 1-8 0"
                },
                child: []
            }
        ]
    })(props);
}
;
function FiShoppingCart(props) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$lib$2f$iconBase$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GenIcon"])({
        tag: "svg",
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [
            {
                tag: "circle",
                attr: {
                    cx: "9",
                    cy: "21",
                    r: "1"
                },
                child: []
            },
            {
                tag: "circle",
                attr: {
                    cx: "20",
                    cy: "21",
                    r: "1"
                },
                child: []
            },
            {
                tag: "path",
                attr: {
                    d: "M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"
                },
                child: []
            }
        ]
    })(props);
}
;
function FiShuffle(props) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$lib$2f$iconBase$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GenIcon"])({
        tag: "svg",
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [
            {
                tag: "polyline",
                attr: {
                    points: "16 3 21 3 21 8"
                },
                child: []
            },
            {
                tag: "line",
                attr: {
                    x1: "4",
                    y1: "20",
                    x2: "21",
                    y2: "3"
                },
                child: []
            },
            {
                tag: "polyline",
                attr: {
                    points: "21 16 21 21 16 21"
                },
                child: []
            },
            {
                tag: "line",
                attr: {
                    x1: "15",
                    y1: "15",
                    x2: "21",
                    y2: "21"
                },
                child: []
            },
            {
                tag: "line",
                attr: {
                    x1: "4",
                    y1: "4",
                    x2: "9",
                    y2: "9"
                },
                child: []
            }
        ]
    })(props);
}
;
function FiSidebar(props) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$lib$2f$iconBase$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GenIcon"])({
        tag: "svg",
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [
            {
                tag: "rect",
                attr: {
                    x: "3",
                    y: "3",
                    width: "18",
                    height: "18",
                    rx: "2",
                    ry: "2"
                },
                child: []
            },
            {
                tag: "line",
                attr: {
                    x1: "9",
                    y1: "3",
                    x2: "9",
                    y2: "21"
                },
                child: []
            }
        ]
    })(props);
}
;
function FiSkipBack(props) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$lib$2f$iconBase$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GenIcon"])({
        tag: "svg",
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [
            {
                tag: "polygon",
                attr: {
                    points: "19 20 9 12 19 4 19 20"
                },
                child: []
            },
            {
                tag: "line",
                attr: {
                    x1: "5",
                    y1: "19",
                    x2: "5",
                    y2: "5"
                },
                child: []
            }
        ]
    })(props);
}
;
function FiSkipForward(props) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$lib$2f$iconBase$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GenIcon"])({
        tag: "svg",
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [
            {
                tag: "polygon",
                attr: {
                    points: "5 4 15 12 5 20 5 4"
                },
                child: []
            },
            {
                tag: "line",
                attr: {
                    x1: "19",
                    y1: "5",
                    x2: "19",
                    y2: "19"
                },
                child: []
            }
        ]
    })(props);
}
;
function FiSlack(props) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$lib$2f$iconBase$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GenIcon"])({
        tag: "svg",
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [
            {
                tag: "path",
                attr: {
                    d: "M14.5 10c-.83 0-1.5-.67-1.5-1.5v-5c0-.83.67-1.5 1.5-1.5s1.5.67 1.5 1.5v5c0 .83-.67 1.5-1.5 1.5z"
                },
                child: []
            },
            {
                tag: "path",
                attr: {
                    d: "M20.5 10H19V8.5c0-.83.67-1.5 1.5-1.5s1.5.67 1.5 1.5-.67 1.5-1.5 1.5z"
                },
                child: []
            },
            {
                tag: "path",
                attr: {
                    d: "M9.5 14c.83 0 1.5.67 1.5 1.5v5c0 .83-.67 1.5-1.5 1.5S8 21.33 8 20.5v-5c0-.83.67-1.5 1.5-1.5z"
                },
                child: []
            },
            {
                tag: "path",
                attr: {
                    d: "M3.5 14H5v1.5c0 .83-.67 1.5-1.5 1.5S2 16.33 2 15.5 2.67 14 3.5 14z"
                },
                child: []
            },
            {
                tag: "path",
                attr: {
                    d: "M14 14.5c0-.83.67-1.5 1.5-1.5h5c.83 0 1.5.67 1.5 1.5s-.67 1.5-1.5 1.5h-5c-.83 0-1.5-.67-1.5-1.5z"
                },
                child: []
            },
            {
                tag: "path",
                attr: {
                    d: "M15.5 19H14v1.5c0 .83.67 1.5 1.5 1.5s1.5-.67 1.5-1.5-.67-1.5-1.5-1.5z"
                },
                child: []
            },
            {
                tag: "path",
                attr: {
                    d: "M10 9.5C10 8.67 9.33 8 8.5 8h-5C2.67 8 2 8.67 2 9.5S2.67 11 3.5 11h5c.83 0 1.5-.67 1.5-1.5z"
                },
                child: []
            },
            {
                tag: "path",
                attr: {
                    d: "M8.5 5H10V3.5C10 2.67 9.33 2 8.5 2S7 2.67 7 3.5 7.67 5 8.5 5z"
                },
                child: []
            }
        ]
    })(props);
}
;
function FiSlash(props) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$lib$2f$iconBase$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GenIcon"])({
        tag: "svg",
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [
            {
                tag: "circle",
                attr: {
                    cx: "12",
                    cy: "12",
                    r: "10"
                },
                child: []
            },
            {
                tag: "line",
                attr: {
                    x1: "4.93",
                    y1: "4.93",
                    x2: "19.07",
                    y2: "19.07"
                },
                child: []
            }
        ]
    })(props);
}
;
function FiSliders(props) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$lib$2f$iconBase$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GenIcon"])({
        tag: "svg",
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [
            {
                tag: "line",
                attr: {
                    x1: "4",
                    y1: "21",
                    x2: "4",
                    y2: "14"
                },
                child: []
            },
            {
                tag: "line",
                attr: {
                    x1: "4",
                    y1: "10",
                    x2: "4",
                    y2: "3"
                },
                child: []
            },
            {
                tag: "line",
                attr: {
                    x1: "12",
                    y1: "21",
                    x2: "12",
                    y2: "12"
                },
                child: []
            },
            {
                tag: "line",
                attr: {
                    x1: "12",
                    y1: "8",
                    x2: "12",
                    y2: "3"
                },
                child: []
            },
            {
                tag: "line",
                attr: {
                    x1: "20",
                    y1: "21",
                    x2: "20",
                    y2: "16"
                },
                child: []
            },
            {
                tag: "line",
                attr: {
                    x1: "20",
                    y1: "12",
                    x2: "20",
                    y2: "3"
                },
                child: []
            },
            {
                tag: "line",
                attr: {
                    x1: "1",
                    y1: "14",
                    x2: "7",
                    y2: "14"
                },
                child: []
            },
            {
                tag: "line",
                attr: {
                    x1: "9",
                    y1: "8",
                    x2: "15",
                    y2: "8"
                },
                child: []
            },
            {
                tag: "line",
                attr: {
                    x1: "17",
                    y1: "16",
                    x2: "23",
                    y2: "16"
                },
                child: []
            }
        ]
    })(props);
}
;
function FiSmartphone(props) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$lib$2f$iconBase$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GenIcon"])({
        tag: "svg",
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [
            {
                tag: "rect",
                attr: {
                    x: "5",
                    y: "2",
                    width: "14",
                    height: "20",
                    rx: "2",
                    ry: "2"
                },
                child: []
            },
            {
                tag: "line",
                attr: {
                    x1: "12",
                    y1: "18",
                    x2: "12.01",
                    y2: "18"
                },
                child: []
            }
        ]
    })(props);
}
;
function FiSmile(props) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$lib$2f$iconBase$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GenIcon"])({
        tag: "svg",
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [
            {
                tag: "circle",
                attr: {
                    cx: "12",
                    cy: "12",
                    r: "10"
                },
                child: []
            },
            {
                tag: "path",
                attr: {
                    d: "M8 14s1.5 2 4 2 4-2 4-2"
                },
                child: []
            },
            {
                tag: "line",
                attr: {
                    x1: "9",
                    y1: "9",
                    x2: "9.01",
                    y2: "9"
                },
                child: []
            },
            {
                tag: "line",
                attr: {
                    x1: "15",
                    y1: "9",
                    x2: "15.01",
                    y2: "9"
                },
                child: []
            }
        ]
    })(props);
}
;
function FiSpeaker(props) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$lib$2f$iconBase$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GenIcon"])({
        tag: "svg",
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [
            {
                tag: "rect",
                attr: {
                    x: "4",
                    y: "2",
                    width: "16",
                    height: "20",
                    rx: "2",
                    ry: "2"
                },
                child: []
            },
            {
                tag: "circle",
                attr: {
                    cx: "12",
                    cy: "14",
                    r: "4"
                },
                child: []
            },
            {
                tag: "line",
                attr: {
                    x1: "12",
                    y1: "6",
                    x2: "12.01",
                    y2: "6"
                },
                child: []
            }
        ]
    })(props);
}
;
function FiSquare(props) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$lib$2f$iconBase$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GenIcon"])({
        tag: "svg",
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [
            {
                tag: "rect",
                attr: {
                    x: "3",
                    y: "3",
                    width: "18",
                    height: "18",
                    rx: "2",
                    ry: "2"
                },
                child: []
            }
        ]
    })(props);
}
;
function FiStar(props) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$lib$2f$iconBase$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GenIcon"])({
        tag: "svg",
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [
            {
                tag: "polygon",
                attr: {
                    points: "12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"
                },
                child: []
            }
        ]
    })(props);
}
;
function FiStopCircle(props) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$lib$2f$iconBase$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GenIcon"])({
        tag: "svg",
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [
            {
                tag: "circle",
                attr: {
                    cx: "12",
                    cy: "12",
                    r: "10"
                },
                child: []
            },
            {
                tag: "rect",
                attr: {
                    x: "9",
                    y: "9",
                    width: "6",
                    height: "6"
                },
                child: []
            }
        ]
    })(props);
}
;
function FiSun(props) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$lib$2f$iconBase$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GenIcon"])({
        tag: "svg",
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [
            {
                tag: "circle",
                attr: {
                    cx: "12",
                    cy: "12",
                    r: "5"
                },
                child: []
            },
            {
                tag: "line",
                attr: {
                    x1: "12",
                    y1: "1",
                    x2: "12",
                    y2: "3"
                },
                child: []
            },
            {
                tag: "line",
                attr: {
                    x1: "12",
                    y1: "21",
                    x2: "12",
                    y2: "23"
                },
                child: []
            },
            {
                tag: "line",
                attr: {
                    x1: "4.22",
                    y1: "4.22",
                    x2: "5.64",
                    y2: "5.64"
                },
                child: []
            },
            {
                tag: "line",
                attr: {
                    x1: "18.36",
                    y1: "18.36",
                    x2: "19.78",
                    y2: "19.78"
                },
                child: []
            },
            {
                tag: "line",
                attr: {
                    x1: "1",
                    y1: "12",
                    x2: "3",
                    y2: "12"
                },
                child: []
            },
            {
                tag: "line",
                attr: {
                    x1: "21",
                    y1: "12",
                    x2: "23",
                    y2: "12"
                },
                child: []
            },
            {
                tag: "line",
                attr: {
                    x1: "4.22",
                    y1: "19.78",
                    x2: "5.64",
                    y2: "18.36"
                },
                child: []
            },
            {
                tag: "line",
                attr: {
                    x1: "18.36",
                    y1: "5.64",
                    x2: "19.78",
                    y2: "4.22"
                },
                child: []
            }
        ]
    })(props);
}
;
function FiSunrise(props) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$lib$2f$iconBase$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GenIcon"])({
        tag: "svg",
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [
            {
                tag: "path",
                attr: {
                    d: "M17 18a5 5 0 0 0-10 0"
                },
                child: []
            },
            {
                tag: "line",
                attr: {
                    x1: "12",
                    y1: "2",
                    x2: "12",
                    y2: "9"
                },
                child: []
            },
            {
                tag: "line",
                attr: {
                    x1: "4.22",
                    y1: "10.22",
                    x2: "5.64",
                    y2: "11.64"
                },
                child: []
            },
            {
                tag: "line",
                attr: {
                    x1: "1",
                    y1: "18",
                    x2: "3",
                    y2: "18"
                },
                child: []
            },
            {
                tag: "line",
                attr: {
                    x1: "21",
                    y1: "18",
                    x2: "23",
                    y2: "18"
                },
                child: []
            },
            {
                tag: "line",
                attr: {
                    x1: "18.36",
                    y1: "11.64",
                    x2: "19.78",
                    y2: "10.22"
                },
                child: []
            },
            {
                tag: "line",
                attr: {
                    x1: "23",
                    y1: "22",
                    x2: "1",
                    y2: "22"
                },
                child: []
            },
            {
                tag: "polyline",
                attr: {
                    points: "8 6 12 2 16 6"
                },
                child: []
            }
        ]
    })(props);
}
;
function FiSunset(props) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$lib$2f$iconBase$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GenIcon"])({
        tag: "svg",
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [
            {
                tag: "path",
                attr: {
                    d: "M17 18a5 5 0 0 0-10 0"
                },
                child: []
            },
            {
                tag: "line",
                attr: {
                    x1: "12",
                    y1: "9",
                    x2: "12",
                    y2: "2"
                },
                child: []
            },
            {
                tag: "line",
                attr: {
                    x1: "4.22",
                    y1: "10.22",
                    x2: "5.64",
                    y2: "11.64"
                },
                child: []
            },
            {
                tag: "line",
                attr: {
                    x1: "1",
                    y1: "18",
                    x2: "3",
                    y2: "18"
                },
                child: []
            },
            {
                tag: "line",
                attr: {
                    x1: "21",
                    y1: "18",
                    x2: "23",
                    y2: "18"
                },
                child: []
            },
            {
                tag: "line",
                attr: {
                    x1: "18.36",
                    y1: "11.64",
                    x2: "19.78",
                    y2: "10.22"
                },
                child: []
            },
            {
                tag: "line",
                attr: {
                    x1: "23",
                    y1: "22",
                    x2: "1",
                    y2: "22"
                },
                child: []
            },
            {
                tag: "polyline",
                attr: {
                    points: "16 5 12 9 8 5"
                },
                child: []
            }
        ]
    })(props);
}
;
function FiTable(props) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$lib$2f$iconBase$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GenIcon"])({
        tag: "svg",
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [
            {
                tag: "path",
                attr: {
                    d: "M9 3H5a2 2 0 0 0-2 2v4m6-6h10a2 2 0 0 1 2 2v4M9 3v18m0 0h10a2 2 0 0 0 2-2V9M9 21H5a2 2 0 0 1-2-2V9m0 0h18"
                },
                child: []
            }
        ]
    })(props);
}
;
function FiTablet(props) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$lib$2f$iconBase$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GenIcon"])({
        tag: "svg",
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [
            {
                tag: "rect",
                attr: {
                    x: "4",
                    y: "2",
                    width: "16",
                    height: "20",
                    rx: "2",
                    ry: "2"
                },
                child: []
            },
            {
                tag: "line",
                attr: {
                    x1: "12",
                    y1: "18",
                    x2: "12.01",
                    y2: "18"
                },
                child: []
            }
        ]
    })(props);
}
;
function FiTag(props) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$lib$2f$iconBase$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GenIcon"])({
        tag: "svg",
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [
            {
                tag: "path",
                attr: {
                    d: "M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"
                },
                child: []
            },
            {
                tag: "line",
                attr: {
                    x1: "7",
                    y1: "7",
                    x2: "7.01",
                    y2: "7"
                },
                child: []
            }
        ]
    })(props);
}
;
function FiTarget(props) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$lib$2f$iconBase$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GenIcon"])({
        tag: "svg",
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [
            {
                tag: "circle",
                attr: {
                    cx: "12",
                    cy: "12",
                    r: "10"
                },
                child: []
            },
            {
                tag: "circle",
                attr: {
                    cx: "12",
                    cy: "12",
                    r: "6"
                },
                child: []
            },
            {
                tag: "circle",
                attr: {
                    cx: "12",
                    cy: "12",
                    r: "2"
                },
                child: []
            }
        ]
    })(props);
}
;
function FiTerminal(props) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$lib$2f$iconBase$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GenIcon"])({
        tag: "svg",
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [
            {
                tag: "polyline",
                attr: {
                    points: "4 17 10 11 4 5"
                },
                child: []
            },
            {
                tag: "line",
                attr: {
                    x1: "12",
                    y1: "19",
                    x2: "20",
                    y2: "19"
                },
                child: []
            }
        ]
    })(props);
}
;
function FiThermometer(props) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$lib$2f$iconBase$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GenIcon"])({
        tag: "svg",
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [
            {
                tag: "path",
                attr: {
                    d: "M14 14.76V3.5a2.5 2.5 0 0 0-5 0v11.26a4.5 4.5 0 1 0 5 0z"
                },
                child: []
            }
        ]
    })(props);
}
;
function FiThumbsDown(props) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$lib$2f$iconBase$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GenIcon"])({
        tag: "svg",
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [
            {
                tag: "path",
                attr: {
                    d: "M10 15v4a3 3 0 0 0 3 3l4-9V2H5.72a2 2 0 0 0-2 1.7l-1.38 9a2 2 0 0 0 2 2.3zm7-13h2.67A2.31 2.31 0 0 1 22 4v7a2.31 2.31 0 0 1-2.33 2H17"
                },
                child: []
            }
        ]
    })(props);
}
;
function FiThumbsUp(props) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$lib$2f$iconBase$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GenIcon"])({
        tag: "svg",
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [
            {
                tag: "path",
                attr: {
                    d: "M14 9V5a3 3 0 0 0-3-3l-4 9v11h11.28a2 2 0 0 0 2-1.7l1.38-9a2 2 0 0 0-2-2.3zM7 22H4a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2h3"
                },
                child: []
            }
        ]
    })(props);
}
;
function FiToggleLeft(props) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$lib$2f$iconBase$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GenIcon"])({
        tag: "svg",
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [
            {
                tag: "rect",
                attr: {
                    x: "1",
                    y: "5",
                    width: "22",
                    height: "14",
                    rx: "7",
                    ry: "7"
                },
                child: []
            },
            {
                tag: "circle",
                attr: {
                    cx: "8",
                    cy: "12",
                    r: "3"
                },
                child: []
            }
        ]
    })(props);
}
;
function FiToggleRight(props) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$lib$2f$iconBase$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GenIcon"])({
        tag: "svg",
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [
            {
                tag: "rect",
                attr: {
                    x: "1",
                    y: "5",
                    width: "22",
                    height: "14",
                    rx: "7",
                    ry: "7"
                },
                child: []
            },
            {
                tag: "circle",
                attr: {
                    cx: "16",
                    cy: "12",
                    r: "3"
                },
                child: []
            }
        ]
    })(props);
}
;
function FiTool(props) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$lib$2f$iconBase$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GenIcon"])({
        tag: "svg",
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [
            {
                tag: "path",
                attr: {
                    d: "M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"
                },
                child: []
            }
        ]
    })(props);
}
;
function FiTrash2(props) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$lib$2f$iconBase$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GenIcon"])({
        tag: "svg",
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [
            {
                tag: "polyline",
                attr: {
                    points: "3 6 5 6 21 6"
                },
                child: []
            },
            {
                tag: "path",
                attr: {
                    d: "M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"
                },
                child: []
            },
            {
                tag: "line",
                attr: {
                    x1: "10",
                    y1: "11",
                    x2: "10",
                    y2: "17"
                },
                child: []
            },
            {
                tag: "line",
                attr: {
                    x1: "14",
                    y1: "11",
                    x2: "14",
                    y2: "17"
                },
                child: []
            }
        ]
    })(props);
}
;
function FiTrash(props) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$lib$2f$iconBase$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GenIcon"])({
        tag: "svg",
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [
            {
                tag: "polyline",
                attr: {
                    points: "3 6 5 6 21 6"
                },
                child: []
            },
            {
                tag: "path",
                attr: {
                    d: "M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"
                },
                child: []
            }
        ]
    })(props);
}
;
function FiTrello(props) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$lib$2f$iconBase$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GenIcon"])({
        tag: "svg",
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [
            {
                tag: "rect",
                attr: {
                    x: "3",
                    y: "3",
                    width: "18",
                    height: "18",
                    rx: "2",
                    ry: "2"
                },
                child: []
            },
            {
                tag: "rect",
                attr: {
                    x: "7",
                    y: "7",
                    width: "3",
                    height: "9"
                },
                child: []
            },
            {
                tag: "rect",
                attr: {
                    x: "14",
                    y: "7",
                    width: "3",
                    height: "5"
                },
                child: []
            }
        ]
    })(props);
}
;
function FiTrendingDown(props) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$lib$2f$iconBase$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GenIcon"])({
        tag: "svg",
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [
            {
                tag: "polyline",
                attr: {
                    points: "23 18 13.5 8.5 8.5 13.5 1 6"
                },
                child: []
            },
            {
                tag: "polyline",
                attr: {
                    points: "17 18 23 18 23 12"
                },
                child: []
            }
        ]
    })(props);
}
;
function FiTrendingUp(props) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$lib$2f$iconBase$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GenIcon"])({
        tag: "svg",
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [
            {
                tag: "polyline",
                attr: {
                    points: "23 6 13.5 15.5 8.5 10.5 1 18"
                },
                child: []
            },
            {
                tag: "polyline",
                attr: {
                    points: "17 6 23 6 23 12"
                },
                child: []
            }
        ]
    })(props);
}
;
function FiTriangle(props) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$lib$2f$iconBase$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GenIcon"])({
        tag: "svg",
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [
            {
                tag: "path",
                attr: {
                    d: "M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"
                },
                child: []
            }
        ]
    })(props);
}
;
function FiTruck(props) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$lib$2f$iconBase$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GenIcon"])({
        tag: "svg",
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [
            {
                tag: "rect",
                attr: {
                    x: "1",
                    y: "3",
                    width: "15",
                    height: "13"
                },
                child: []
            },
            {
                tag: "polygon",
                attr: {
                    points: "16 8 20 8 23 11 23 16 16 16 16 8"
                },
                child: []
            },
            {
                tag: "circle",
                attr: {
                    cx: "5.5",
                    cy: "18.5",
                    r: "2.5"
                },
                child: []
            },
            {
                tag: "circle",
                attr: {
                    cx: "18.5",
                    cy: "18.5",
                    r: "2.5"
                },
                child: []
            }
        ]
    })(props);
}
;
function FiTv(props) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$lib$2f$iconBase$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GenIcon"])({
        tag: "svg",
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [
            {
                tag: "rect",
                attr: {
                    x: "2",
                    y: "7",
                    width: "20",
                    height: "15",
                    rx: "2",
                    ry: "2"
                },
                child: []
            },
            {
                tag: "polyline",
                attr: {
                    points: "17 2 12 7 7 2"
                },
                child: []
            }
        ]
    })(props);
}
;
function FiTwitch(props) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$lib$2f$iconBase$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GenIcon"])({
        tag: "svg",
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [
            {
                tag: "path",
                attr: {
                    d: "M21 2H3v16h5v4l4-4h5l4-4V2zm-10 9V7m5 4V7"
                },
                child: []
            }
        ]
    })(props);
}
;
function FiTwitter(props) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$lib$2f$iconBase$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GenIcon"])({
        tag: "svg",
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [
            {
                tag: "path",
                attr: {
                    d: "M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z"
                },
                child: []
            }
        ]
    })(props);
}
;
function FiType(props) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$lib$2f$iconBase$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GenIcon"])({
        tag: "svg",
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [
            {
                tag: "polyline",
                attr: {
                    points: "4 7 4 4 20 4 20 7"
                },
                child: []
            },
            {
                tag: "line",
                attr: {
                    x1: "9",
                    y1: "20",
                    x2: "15",
                    y2: "20"
                },
                child: []
            },
            {
                tag: "line",
                attr: {
                    x1: "12",
                    y1: "4",
                    x2: "12",
                    y2: "20"
                },
                child: []
            }
        ]
    })(props);
}
;
function FiUmbrella(props) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$lib$2f$iconBase$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GenIcon"])({
        tag: "svg",
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [
            {
                tag: "path",
                attr: {
                    d: "M23 12a11.05 11.05 0 0 0-22 0zm-5 7a3 3 0 0 1-6 0v-7"
                },
                child: []
            }
        ]
    })(props);
}
;
function FiUnderline(props) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$lib$2f$iconBase$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GenIcon"])({
        tag: "svg",
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [
            {
                tag: "path",
                attr: {
                    d: "M6 3v7a6 6 0 0 0 6 6 6 6 0 0 0 6-6V3"
                },
                child: []
            },
            {
                tag: "line",
                attr: {
                    x1: "4",
                    y1: "21",
                    x2: "20",
                    y2: "21"
                },
                child: []
            }
        ]
    })(props);
}
;
function FiUnlock(props) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$lib$2f$iconBase$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GenIcon"])({
        tag: "svg",
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [
            {
                tag: "rect",
                attr: {
                    x: "3",
                    y: "11",
                    width: "18",
                    height: "11",
                    rx: "2",
                    ry: "2"
                },
                child: []
            },
            {
                tag: "path",
                attr: {
                    d: "M7 11V7a5 5 0 0 1 9.9-1"
                },
                child: []
            }
        ]
    })(props);
}
;
function FiUploadCloud(props) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$lib$2f$iconBase$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GenIcon"])({
        tag: "svg",
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [
            {
                tag: "polyline",
                attr: {
                    points: "16 16 12 12 8 16"
                },
                child: []
            },
            {
                tag: "line",
                attr: {
                    x1: "12",
                    y1: "12",
                    x2: "12",
                    y2: "21"
                },
                child: []
            },
            {
                tag: "path",
                attr: {
                    d: "M20.39 18.39A5 5 0 0 0 18 9h-1.26A8 8 0 1 0 3 16.3"
                },
                child: []
            },
            {
                tag: "polyline",
                attr: {
                    points: "16 16 12 12 8 16"
                },
                child: []
            }
        ]
    })(props);
}
;
function FiUpload(props) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$lib$2f$iconBase$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GenIcon"])({
        tag: "svg",
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [
            {
                tag: "path",
                attr: {
                    d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"
                },
                child: []
            },
            {
                tag: "polyline",
                attr: {
                    points: "17 8 12 3 7 8"
                },
                child: []
            },
            {
                tag: "line",
                attr: {
                    x1: "12",
                    y1: "3",
                    x2: "12",
                    y2: "15"
                },
                child: []
            }
        ]
    })(props);
}
;
function FiUserCheck(props) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$lib$2f$iconBase$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GenIcon"])({
        tag: "svg",
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [
            {
                tag: "path",
                attr: {
                    d: "M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"
                },
                child: []
            },
            {
                tag: "circle",
                attr: {
                    cx: "8.5",
                    cy: "7",
                    r: "4"
                },
                child: []
            },
            {
                tag: "polyline",
                attr: {
                    points: "17 11 19 13 23 9"
                },
                child: []
            }
        ]
    })(props);
}
;
function FiUserMinus(props) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$lib$2f$iconBase$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GenIcon"])({
        tag: "svg",
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [
            {
                tag: "path",
                attr: {
                    d: "M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"
                },
                child: []
            },
            {
                tag: "circle",
                attr: {
                    cx: "8.5",
                    cy: "7",
                    r: "4"
                },
                child: []
            },
            {
                tag: "line",
                attr: {
                    x1: "23",
                    y1: "11",
                    x2: "17",
                    y2: "11"
                },
                child: []
            }
        ]
    })(props);
}
;
function FiUserPlus(props) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$lib$2f$iconBase$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GenIcon"])({
        tag: "svg",
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [
            {
                tag: "path",
                attr: {
                    d: "M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"
                },
                child: []
            },
            {
                tag: "circle",
                attr: {
                    cx: "8.5",
                    cy: "7",
                    r: "4"
                },
                child: []
            },
            {
                tag: "line",
                attr: {
                    x1: "20",
                    y1: "8",
                    x2: "20",
                    y2: "14"
                },
                child: []
            },
            {
                tag: "line",
                attr: {
                    x1: "23",
                    y1: "11",
                    x2: "17",
                    y2: "11"
                },
                child: []
            }
        ]
    })(props);
}
;
function FiUserX(props) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$lib$2f$iconBase$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GenIcon"])({
        tag: "svg",
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [
            {
                tag: "path",
                attr: {
                    d: "M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"
                },
                child: []
            },
            {
                tag: "circle",
                attr: {
                    cx: "8.5",
                    cy: "7",
                    r: "4"
                },
                child: []
            },
            {
                tag: "line",
                attr: {
                    x1: "18",
                    y1: "8",
                    x2: "23",
                    y2: "13"
                },
                child: []
            },
            {
                tag: "line",
                attr: {
                    x1: "23",
                    y1: "8",
                    x2: "18",
                    y2: "13"
                },
                child: []
            }
        ]
    })(props);
}
;
function FiUser(props) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$lib$2f$iconBase$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GenIcon"])({
        tag: "svg",
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [
            {
                tag: "path",
                attr: {
                    d: "M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"
                },
                child: []
            },
            {
                tag: "circle",
                attr: {
                    cx: "12",
                    cy: "7",
                    r: "4"
                },
                child: []
            }
        ]
    })(props);
}
;
function FiUsers(props) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$lib$2f$iconBase$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GenIcon"])({
        tag: "svg",
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [
            {
                tag: "path",
                attr: {
                    d: "M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"
                },
                child: []
            },
            {
                tag: "circle",
                attr: {
                    cx: "9",
                    cy: "7",
                    r: "4"
                },
                child: []
            },
            {
                tag: "path",
                attr: {
                    d: "M23 21v-2a4 4 0 0 0-3-3.87"
                },
                child: []
            },
            {
                tag: "path",
                attr: {
                    d: "M16 3.13a4 4 0 0 1 0 7.75"
                },
                child: []
            }
        ]
    })(props);
}
;
function FiVideoOff(props) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$lib$2f$iconBase$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GenIcon"])({
        tag: "svg",
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [
            {
                tag: "path",
                attr: {
                    d: "M16 16v1a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h2m5.66 0H14a2 2 0 0 1 2 2v3.34l1 1L23 7v10"
                },
                child: []
            },
            {
                tag: "line",
                attr: {
                    x1: "1",
                    y1: "1",
                    x2: "23",
                    y2: "23"
                },
                child: []
            }
        ]
    })(props);
}
;
function FiVideo(props) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$lib$2f$iconBase$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GenIcon"])({
        tag: "svg",
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [
            {
                tag: "polygon",
                attr: {
                    points: "23 7 16 12 23 17 23 7"
                },
                child: []
            },
            {
                tag: "rect",
                attr: {
                    x: "1",
                    y: "5",
                    width: "15",
                    height: "14",
                    rx: "2",
                    ry: "2"
                },
                child: []
            }
        ]
    })(props);
}
;
function FiVoicemail(props) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$lib$2f$iconBase$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GenIcon"])({
        tag: "svg",
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [
            {
                tag: "circle",
                attr: {
                    cx: "5.5",
                    cy: "11.5",
                    r: "4.5"
                },
                child: []
            },
            {
                tag: "circle",
                attr: {
                    cx: "18.5",
                    cy: "11.5",
                    r: "4.5"
                },
                child: []
            },
            {
                tag: "line",
                attr: {
                    x1: "5.5",
                    y1: "16",
                    x2: "18.5",
                    y2: "16"
                },
                child: []
            }
        ]
    })(props);
}
;
function FiVolume1(props) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$lib$2f$iconBase$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GenIcon"])({
        tag: "svg",
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [
            {
                tag: "polygon",
                attr: {
                    points: "11 5 6 9 2 9 2 15 6 15 11 19 11 5"
                },
                child: []
            },
            {
                tag: "path",
                attr: {
                    d: "M15.54 8.46a5 5 0 0 1 0 7.07"
                },
                child: []
            }
        ]
    })(props);
}
;
function FiVolume2(props) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$lib$2f$iconBase$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GenIcon"])({
        tag: "svg",
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [
            {
                tag: "polygon",
                attr: {
                    points: "11 5 6 9 2 9 2 15 6 15 11 19 11 5"
                },
                child: []
            },
            {
                tag: "path",
                attr: {
                    d: "M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07"
                },
                child: []
            }
        ]
    })(props);
}
;
function FiVolumeX(props) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$lib$2f$iconBase$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GenIcon"])({
        tag: "svg",
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [
            {
                tag: "polygon",
                attr: {
                    points: "11 5 6 9 2 9 2 15 6 15 11 19 11 5"
                },
                child: []
            },
            {
                tag: "line",
                attr: {
                    x1: "23",
                    y1: "9",
                    x2: "17",
                    y2: "15"
                },
                child: []
            },
            {
                tag: "line",
                attr: {
                    x1: "17",
                    y1: "9",
                    x2: "23",
                    y2: "15"
                },
                child: []
            }
        ]
    })(props);
}
;
function FiVolume(props) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$lib$2f$iconBase$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GenIcon"])({
        tag: "svg",
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [
            {
                tag: "polygon",
                attr: {
                    points: "11 5 6 9 2 9 2 15 6 15 11 19 11 5"
                },
                child: []
            }
        ]
    })(props);
}
;
function FiWatch(props) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$lib$2f$iconBase$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GenIcon"])({
        tag: "svg",
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [
            {
                tag: "circle",
                attr: {
                    cx: "12",
                    cy: "12",
                    r: "7"
                },
                child: []
            },
            {
                tag: "polyline",
                attr: {
                    points: "12 9 12 12 13.5 13.5"
                },
                child: []
            },
            {
                tag: "path",
                attr: {
                    d: "M16.51 17.35l-.35 3.83a2 2 0 0 1-2 1.82H9.83a2 2 0 0 1-2-1.82l-.35-3.83m.01-10.7l.35-3.83A2 2 0 0 1 9.83 1h4.35a2 2 0 0 1 2 1.82l.35 3.83"
                },
                child: []
            }
        ]
    })(props);
}
;
function FiWifiOff(props) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$lib$2f$iconBase$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GenIcon"])({
        tag: "svg",
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [
            {
                tag: "line",
                attr: {
                    x1: "1",
                    y1: "1",
                    x2: "23",
                    y2: "23"
                },
                child: []
            },
            {
                tag: "path",
                attr: {
                    d: "M16.72 11.06A10.94 10.94 0 0 1 19 12.55"
                },
                child: []
            },
            {
                tag: "path",
                attr: {
                    d: "M5 12.55a10.94 10.94 0 0 1 5.17-2.39"
                },
                child: []
            },
            {
                tag: "path",
                attr: {
                    d: "M10.71 5.05A16 16 0 0 1 22.58 9"
                },
                child: []
            },
            {
                tag: "path",
                attr: {
                    d: "M1.42 9a15.91 15.91 0 0 1 4.7-2.88"
                },
                child: []
            },
            {
                tag: "path",
                attr: {
                    d: "M8.53 16.11a6 6 0 0 1 6.95 0"
                },
                child: []
            },
            {
                tag: "line",
                attr: {
                    x1: "12",
                    y1: "20",
                    x2: "12.01",
                    y2: "20"
                },
                child: []
            }
        ]
    })(props);
}
;
function FiWifi(props) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$lib$2f$iconBase$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GenIcon"])({
        tag: "svg",
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [
            {
                tag: "path",
                attr: {
                    d: "M5 12.55a11 11 0 0 1 14.08 0"
                },
                child: []
            },
            {
                tag: "path",
                attr: {
                    d: "M1.42 9a16 16 0 0 1 21.16 0"
                },
                child: []
            },
            {
                tag: "path",
                attr: {
                    d: "M8.53 16.11a6 6 0 0 1 6.95 0"
                },
                child: []
            },
            {
                tag: "line",
                attr: {
                    x1: "12",
                    y1: "20",
                    x2: "12.01",
                    y2: "20"
                },
                child: []
            }
        ]
    })(props);
}
;
function FiWind(props) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$lib$2f$iconBase$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GenIcon"])({
        tag: "svg",
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [
            {
                tag: "path",
                attr: {
                    d: "M9.59 4.59A2 2 0 1 1 11 8H2m10.59 11.41A2 2 0 1 0 14 16H2m15.73-8.27A2.5 2.5 0 1 1 19.5 12H2"
                },
                child: []
            }
        ]
    })(props);
}
;
function FiXCircle(props) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$lib$2f$iconBase$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GenIcon"])({
        tag: "svg",
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [
            {
                tag: "circle",
                attr: {
                    cx: "12",
                    cy: "12",
                    r: "10"
                },
                child: []
            },
            {
                tag: "line",
                attr: {
                    x1: "15",
                    y1: "9",
                    x2: "9",
                    y2: "15"
                },
                child: []
            },
            {
                tag: "line",
                attr: {
                    x1: "9",
                    y1: "9",
                    x2: "15",
                    y2: "15"
                },
                child: []
            }
        ]
    })(props);
}
;
function FiXOctagon(props) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$lib$2f$iconBase$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GenIcon"])({
        tag: "svg",
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [
            {
                tag: "polygon",
                attr: {
                    points: "7.86 2 16.14 2 22 7.86 22 16.14 16.14 22 7.86 22 2 16.14 2 7.86 7.86 2"
                },
                child: []
            },
            {
                tag: "line",
                attr: {
                    x1: "15",
                    y1: "9",
                    x2: "9",
                    y2: "15"
                },
                child: []
            },
            {
                tag: "line",
                attr: {
                    x1: "9",
                    y1: "9",
                    x2: "15",
                    y2: "15"
                },
                child: []
            }
        ]
    })(props);
}
;
function FiXSquare(props) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$lib$2f$iconBase$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GenIcon"])({
        tag: "svg",
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [
            {
                tag: "rect",
                attr: {
                    x: "3",
                    y: "3",
                    width: "18",
                    height: "18",
                    rx: "2",
                    ry: "2"
                },
                child: []
            },
            {
                tag: "line",
                attr: {
                    x1: "9",
                    y1: "9",
                    x2: "15",
                    y2: "15"
                },
                child: []
            },
            {
                tag: "line",
                attr: {
                    x1: "15",
                    y1: "9",
                    x2: "9",
                    y2: "15"
                },
                child: []
            }
        ]
    })(props);
}
;
function FiX(props) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$lib$2f$iconBase$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GenIcon"])({
        tag: "svg",
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [
            {
                tag: "line",
                attr: {
                    x1: "18",
                    y1: "6",
                    x2: "6",
                    y2: "18"
                },
                child: []
            },
            {
                tag: "line",
                attr: {
                    x1: "6",
                    y1: "6",
                    x2: "18",
                    y2: "18"
                },
                child: []
            }
        ]
    })(props);
}
;
function FiYoutube(props) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$lib$2f$iconBase$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GenIcon"])({
        tag: "svg",
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [
            {
                tag: "path",
                attr: {
                    d: "M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z"
                },
                child: []
            },
            {
                tag: "polygon",
                attr: {
                    points: "9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"
                },
                child: []
            }
        ]
    })(props);
}
;
function FiZapOff(props) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$lib$2f$iconBase$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GenIcon"])({
        tag: "svg",
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [
            {
                tag: "polyline",
                attr: {
                    points: "12.41 6.75 13 2 10.57 4.92"
                },
                child: []
            },
            {
                tag: "polyline",
                attr: {
                    points: "18.57 12.91 21 10 15.66 10"
                },
                child: []
            },
            {
                tag: "polyline",
                attr: {
                    points: "8 8 3 14 12 14 11 22 16 16"
                },
                child: []
            },
            {
                tag: "line",
                attr: {
                    x1: "1",
                    y1: "1",
                    x2: "23",
                    y2: "23"
                },
                child: []
            }
        ]
    })(props);
}
;
function FiZap(props) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$lib$2f$iconBase$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GenIcon"])({
        tag: "svg",
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [
            {
                tag: "polygon",
                attr: {
                    points: "13 2 3 14 12 14 11 22 21 10 12 10 13 2"
                },
                child: []
            }
        ]
    })(props);
}
;
function FiZoomIn(props) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$lib$2f$iconBase$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GenIcon"])({
        tag: "svg",
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [
            {
                tag: "circle",
                attr: {
                    cx: "11",
                    cy: "11",
                    r: "8"
                },
                child: []
            },
            {
                tag: "line",
                attr: {
                    x1: "21",
                    y1: "21",
                    x2: "16.65",
                    y2: "16.65"
                },
                child: []
            },
            {
                tag: "line",
                attr: {
                    x1: "11",
                    y1: "8",
                    x2: "11",
                    y2: "14"
                },
                child: []
            },
            {
                tag: "line",
                attr: {
                    x1: "8",
                    y1: "11",
                    x2: "14",
                    y2: "11"
                },
                child: []
            }
        ]
    })(props);
}
;
function FiZoomOut(props) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$lib$2f$iconBase$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GenIcon"])({
        tag: "svg",
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [
            {
                tag: "circle",
                attr: {
                    cx: "11",
                    cy: "11",
                    r: "8"
                },
                child: []
            },
            {
                tag: "line",
                attr: {
                    x1: "21",
                    y1: "21",
                    x2: "16.65",
                    y2: "16.65"
                },
                child: []
            },
            {
                tag: "line",
                attr: {
                    x1: "8",
                    y1: "11",
                    x2: "14",
                    y2: "11"
                },
                child: []
            }
        ]
    })(props);
}
;
}),
]);

//# sourceMappingURL=448c5_15efc2f6._.js.map