(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/drivaq-web-app/app/admin/(protected)/dashboard/page.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>AdminDashboard
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_async_to_generator$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/drivaq-web-app/node_modules/@swc/helpers/esm/_async_to_generator.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_sliced_to_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/drivaq-web-app/node_modules/@swc/helpers/esm/_sliced_to_array.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_to_consumable_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/drivaq-web-app/node_modules/@swc/helpers/esm/_to_consumable_array.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_type_of$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/drivaq-web-app/node_modules/@swc/helpers/esm/_type_of.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$tslib$2f$tslib$2e$es6$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$5f$_generator__as__$5f3e$__ = __turbopack_context__.i("[project]/drivaq-web-app/node_modules/tslib/tslib.es6.mjs [app-client] (ecmascript) <export __generator as _>");
var __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/drivaq-web-app/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/drivaq-web-app/node_modules/next/image.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/drivaq-web-app/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$components$2f$NotificationProvider$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/drivaq-web-app/components/NotificationProvider.tsx [app-client] (ecmascript)");
;
;
;
;
;
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
var getControlPoint = function(current, previous, next, reverse) {
    var p = previous || current;
    var n = next || current;
    var smoothing = 0.2;
    var lengthX = n.x - p.x;
    var lengthY = n.y - p.y;
    var length = Math.sqrt(Math.pow(lengthX, 2) + Math.pow(lengthY, 2)) * smoothing;
    var angle = Math.atan2(lengthY, lengthX) + (reverse ? Math.PI : 0);
    var x = current.x + Math.cos(angle) * length;
    var y = current.y + Math.sin(angle) * length;
    return {
        x: x,
        y: y
    };
};
var getSmoothPath = function(points) {
    if (points.length === 0) return "";
    var d = "M ".concat(points[0].x, ",").concat(points[0].y);
    for(var i = 1; i < points.length; i++){
        var cp1 = getControlPoint(points[i - 1], points[i - 2], points[i]);
        var cp2 = getControlPoint(points[i], points[i - 1], points[i + 1], true);
        d += " C ".concat(cp1.x, ",").concat(cp1.y, " ").concat(cp2.x, ",").concat(cp2.y, " ").concat(points[i].x, ",").concat(points[i].y);
    }
    return d;
};
function AdminDashboard() {
    var _this = this;
    var _Math;
    _s();
    var _useState = (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_sliced_to_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null), 2), hoveredPoint = _useState[0], setHoveredPoint = _useState[1];
    var _useState1 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_sliced_to_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])({
        totalUsers: 0,
        totalOrders: 0,
        totalRevenue: 0,
        totalCommission: 0,
        activeSessions: 0
    }), 2), stats = _useState1[0], setStats = _useState1[1];
    var _useState2 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_sliced_to_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])([]), 2), driverChartData = _useState2[0], setDriverChartData = _useState2[1];
    var _useState3 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_sliced_to_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])([]), 2), ratingChartData = _useState3[0], setRatingChartData = _useState3[1];
    var _useState4 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_sliced_to_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(true), 2), loading = _useState4[0], setLoading = _useState4[1];
    var socket = (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$components$2f$NotificationProvider$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useNotifications"])().socket;
    var fetchDashboardData = function() {
        return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_async_to_generator$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(function() {
            var res, data, error;
            return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$tslib$2f$tslib$2e$es6$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$5f$_generator__as__$5f3e$__["_"])(this, function(_state) {
                switch(_state.label){
                    case 0:
                        _state.trys.push([
                            0,
                            3,
                            4,
                            5
                        ]);
                        return [
                            4,
                            fetch('/api/admin/dashboard')
                        ];
                    case 1:
                        res = _state.sent();
                        return [
                            4,
                            res.json()
                        ];
                    case 2:
                        data = _state.sent();
                        if (res.ok) {
                            setStats(data.stats);
                            setDriverChartData(data.charts.drivers);
                            setRatingChartData(data.charts.ratings);
                        }
                        return [
                            3,
                            5
                        ];
                    case 3:
                        error = _state.sent();
                        console.error("Failed to fetch dashboard data", error);
                        return [
                            3,
                            5
                        ];
                    case 4:
                        setLoading(false);
                        return [
                            7
                        ];
                    case 5:
                        return [
                            2
                        ];
                }
            });
        })();
    };
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "AdminDashboard.useEffect": function() {
            fetchDashboardData();
        }
    }["AdminDashboard.useEffect"], []);
    // Auto-Refresh on Socket Events
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "AdminDashboard.useEffect": function() {
            if (!socket) return;
            var handleUpdate = {
                "AdminDashboard.useEffect.handleUpdate": function(notif) {
                    if ([
                        'new_job_admin',
                        'job_cancelled_admin',
                        'job_update',
                        'job_completed'
                    ].includes(notif.type)) {
                        console.log("[AdminDashboard] Update received:", notif.type);
                        fetchDashboardData();
                    }
                }
            }["AdminDashboard.useEffect.handleUpdate"];
            socket.on('notification', handleUpdate);
            return ({
                "AdminDashboard.useEffect": function() {
                    socket.off('notification', handleUpdate);
                }
            })["AdminDashboard.useEffect"];
        }
    }["AdminDashboard.useEffect"], [
        socket
    ]);
    var getChartPath = function(data, width, height) {
        var isArea = arguments.length > 3 && arguments[3] !== void 0 ? arguments[3] : false;
        var _Math;
        if (!data || data.length === 0) return {
            d: "",
            points: []
        };
        var maxVal = (_Math = Math).max.apply(_Math, (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_to_consumable_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(data.map(function(d) {
            return d.value;
        })).concat([
            10
        ]));
        var paddingX = 200;
        var drawingWidth = width - 400;
        var stepX = data.length > 1 ? drawingWidth / (data.length - 1) : 0;
        var points = data.map(function(d, i) {
            var x = 200 + i * stepX;
            var y = 250 - d.value / maxVal * 245;
            return {
                x: x,
                y: y,
                val: d.value,
                label: d.label
            };
        });
        var pathD = getSmoothPath(points);
        if (isArea) {
            var areaD = pathD + " L".concat(points[points.length - 1].x, ",250 L").concat(points[0].x, ",250 Z");
            return {
                d: areaD,
                points: points
            };
        }
        return {
            d: pathD,
            points: points
        };
    };
    var _getChartPath = getChartPath(driverChartData, 1200, 300), linePath = _getChartPath.d, chartPoints = _getChartPath.points;
    var _getChartPath1 = getChartPath(driverChartData, 1200, 300, true), areaPath = _getChartPath1.d;
    var labelStyle = {
        fontFamily: '"Segoe UI", sans-serif',
        fontWeight: 900,
        fontSize: '16px',
        lineHeight: '100%',
        letterSpacing: '0.9px'
    };
    var maxDataVal = driverChartData.length > 0 ? (_Math = Math).max.apply(_Math, (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_to_consumable_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(driverChartData.map(function(d) {
        return d.value;
    }))) : 0;
    var maxVal = Math.max(maxDataVal, 10);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "space-y-8",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                        className: "text-[32px] font-bold text-[#110028] dark:text-white mb-1",
                        children: "Admin Dashboard"
                    }, void 0, false, {
                        fileName: "[project]/drivaq-web-app/app/admin/(protected)/dashboard/page.tsx",
                        lineNumber: 125,
                        columnNumber: 17
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "text-gray-600 dark:text-gray-400 text-sm",
                        children: "Welcome back! Here's your business overview."
                    }, void 0, false, {
                        fileName: "[project]/drivaq-web-app/app/admin/(protected)/dashboard/page.tsx",
                        lineNumber: 126,
                        columnNumber: 17
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/drivaq-web-app/app/admin/(protected)/dashboard/page.tsx",
                lineNumber: 124,
                columnNumber: 13
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(StatCard, {
                        title: "Total Users",
                        value: loading ? "..." : stats.totalUsers.toLocaleString(),
                        icon: "/Assets/admin user.png"
                    }, void 0, false, {
                        fileName: "[project]/drivaq-web-app/app/admin/(protected)/dashboard/page.tsx",
                        lineNumber: 131,
                        columnNumber: 17
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(StatCard, {
                        title: "Orders",
                        value: loading ? "..." : stats.totalOrders.toLocaleString(),
                        icon: "/Assets/cart.png"
                    }, void 0, false, {
                        fileName: "[project]/drivaq-web-app/app/admin/(protected)/dashboard/page.tsx",
                        lineNumber: 136,
                        columnNumber: 17
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(StatCard, {
                        title: "Total Revenue",
                        value: loading ? "..." : "£".concat(stats.totalRevenue.toLocaleString(undefined, {
                            minimumFractionDigits: 2,
                            maximumFractionDigits: 2
                        })),
                        icon: "/Assets/pound.png",
                        iconSize: 10
                    }, void 0, false, {
                        fileName: "[project]/drivaq-web-app/app/admin/(protected)/dashboard/page.tsx",
                        lineNumber: 141,
                        columnNumber: 17
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(StatCard, {
                        title: "Total Commission",
                        value: loading ? "..." : "£".concat((stats.totalCommission || 0).toLocaleString(undefined, {
                            minimumFractionDigits: 2,
                            maximumFractionDigits: 2
                        })),
                        icon: "/Assets/pound.png",
                        iconSize: 10
                    }, void 0, false, {
                        fileName: "[project]/drivaq-web-app/app/admin/(protected)/dashboard/page.tsx",
                        lineNumber: 147,
                        columnNumber: 17
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(StatCard, {
                        title: "Active Sessions",
                        value: loading ? "..." : stats.activeSessions.toLocaleString(),
                        icon: "/Assets/file report.png"
                    }, void 0, false, {
                        fileName: "[project]/drivaq-web-app/app/admin/(protected)/dashboard/page.tsx",
                        lineNumber: 153,
                        columnNumber: 17
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/drivaq-web-app/app/admin/(protected)/dashboard/page.tsx",
                lineNumber: 130,
                columnNumber: 13
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "grid grid-cols-1 lg:grid-cols-3 gap-8",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "lg:col-span-3 space-y-8",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                    className: "text-[#110028] dark:text-white mb-4",
                                    style: {
                                        fontFamily: '"Segoe UI", sans-serif',
                                        fontWeight: 700,
                                        fontSize: '25px',
                                        lineHeight: '100%',
                                        letterSpacing: '0%'
                                    },
                                    children: "Total Drivers"
                                }, void 0, false, {
                                    fileName: "[project]/drivaq-web-app/app/admin/(protected)/dashboard/page.tsx",
                                    lineNumber: 168,
                                    columnNumber: 25
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "bg-white dark:bg-[#1a1a1a] rounded-[20px] p-6 shadow-sm border border-gray-100 dark:border-gray-800 transition-colors",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "h-[300px] w-full relative",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                            viewBox: "0 0 1200 300",
                                            className: "w-full h-full overflow-visible",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("defs", {
                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("linearGradient", {
                                                        id: "driverGradient",
                                                        x1: "0",
                                                        y1: "0",
                                                        x2: "0",
                                                        y2: "1",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("stop", {
                                                                offset: "0%",
                                                                stopColor: "#5D7DF3",
                                                                stopOpacity: "0.8"
                                                            }, void 0, false, {
                                                                fileName: "[project]/drivaq-web-app/app/admin/(protected)/dashboard/page.tsx",
                                                                lineNumber: 186,
                                                                columnNumber: 45
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("stop", {
                                                                offset: "100%",
                                                                stopColor: "#5D7DF3",
                                                                stopOpacity: "0"
                                                            }, void 0, false, {
                                                                fileName: "[project]/drivaq-web-app/app/admin/(protected)/dashboard/page.tsx",
                                                                lineNumber: 187,
                                                                columnNumber: 45
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/drivaq-web-app/app/admin/(protected)/dashboard/page.tsx",
                                                        lineNumber: 185,
                                                        columnNumber: 41
                                                    }, this)
                                                }, void 0, false, {
                                                    fileName: "[project]/drivaq-web-app/app/admin/(protected)/dashboard/page.tsx",
                                                    lineNumber: 184,
                                                    columnNumber: 37
                                                }, this),
                                                [
                                                    0,
                                                    1,
                                                    2,
                                                    3,
                                                    4,
                                                    5
                                                ].map(function(i) {
                                                    var value = Math.round(maxVal / 5 * i);
                                                    var y = 250 - i / 5 * 245;
                                                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("g", {
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("line", {
                                                                x1: "40",
                                                                y1: y,
                                                                x2: "1160",
                                                                y2: y,
                                                                stroke: "#CBD5E1",
                                                                strokeWidth: "1.2",
                                                                className: "dark:stroke-gray-700"
                                                            }, void 0, false, {
                                                                fileName: "[project]/drivaq-web-app/app/admin/(protected)/dashboard/page.tsx",
                                                                lineNumber: 199,
                                                                columnNumber: 49
                                                            }, _this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                                                                x: "30",
                                                                y: y + 5,
                                                                textAnchor: "end",
                                                                style: labelStyle,
                                                                className: "fill-[#110028] dark:fill-gray-400",
                                                                children: value
                                                            }, void 0, false, {
                                                                fileName: "[project]/drivaq-web-app/app/admin/(protected)/dashboard/page.tsx",
                                                                lineNumber: 201,
                                                                columnNumber: 49
                                                            }, _this)
                                                        ]
                                                    }, i, true, {
                                                        fileName: "[project]/drivaq-web-app/app/admin/(protected)/dashboard/page.tsx",
                                                        lineNumber: 197,
                                                        columnNumber: 45
                                                    }, _this);
                                                }),
                                                hoveredPoint && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("g", {
                                                    transform: "translate(".concat(hoveredPoint.x, ", ").concat(hoveredPoint.y - 50, ")"),
                                                    className: "pointer-events-none",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("filter", {
                                                            id: "shadow",
                                                            x: "-20%",
                                                            y: "-20%",
                                                            width: "140%",
                                                            height: "140%",
                                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("feDropShadow", {
                                                                dx: "0",
                                                                dy: "2",
                                                                stdDeviation: "2",
                                                                floodOpacity: "0.3"
                                                            }, void 0, false, {
                                                                fileName: "[project]/drivaq-web-app/app/admin/(protected)/dashboard/page.tsx",
                                                                lineNumber: 212,
                                                                columnNumber: 49
                                                            }, this)
                                                        }, void 0, false, {
                                                            fileName: "[project]/drivaq-web-app/app/admin/(protected)/dashboard/page.tsx",
                                                            lineNumber: 211,
                                                            columnNumber: 45
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                                                            x: "-35",
                                                            y: "-30",
                                                            width: "70",
                                                            height: "35",
                                                            rx: "8",
                                                            fill: "#110028",
                                                            filter: "url(#shadow)",
                                                            className: "dark:fill-white"
                                                        }, void 0, false, {
                                                            fileName: "[project]/drivaq-web-app/app/admin/(protected)/dashboard/page.tsx",
                                                            lineNumber: 214,
                                                            columnNumber: 45
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                                                            x: "0",
                                                            y: "-8",
                                                            textAnchor: "middle",
                                                            fill: "white",
                                                            fontSize: "14",
                                                            fontWeight: "bold",
                                                            fontFamily: "Segoe UI",
                                                            className: "dark:fill-[#110028]",
                                                            children: hoveredPoint.value
                                                        }, void 0, false, {
                                                            fileName: "[project]/drivaq-web-app/app/admin/(protected)/dashboard/page.tsx",
                                                            lineNumber: 215,
                                                            columnNumber: 45
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                                            d: "M-6,5 L0,11 L6,5 Z",
                                                            fill: "#110028",
                                                            className: "dark:fill-white"
                                                        }, void 0, false, {
                                                            fileName: "[project]/drivaq-web-app/app/admin/(protected)/dashboard/page.tsx",
                                                            lineNumber: 218,
                                                            columnNumber: 45
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/drivaq-web-app/app/admin/(protected)/dashboard/page.tsx",
                                                    lineNumber: 210,
                                                    columnNumber: 41
                                                }, this),
                                                chartPoints && chartPoints.map(function(p, i) {
                                                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                                                        x: p.x,
                                                        y: "280",
                                                        textAnchor: "middle",
                                                        style: labelStyle,
                                                        className: "fill-[#110028] dark:fill-gray-400",
                                                        children: p.label
                                                    }, i, false, {
                                                        fileName: "[project]/drivaq-web-app/app/admin/(protected)/dashboard/page.tsx",
                                                        lineNumber: 224,
                                                        columnNumber: 41
                                                    }, _this);
                                                }),
                                                areaPath && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                                    d: areaPath,
                                                    fill: "url(#driverGradient)"
                                                }, void 0, false, {
                                                    fileName: "[project]/drivaq-web-app/app/admin/(protected)/dashboard/page.tsx",
                                                    lineNumber: 229,
                                                    columnNumber: 41
                                                }, this),
                                                linePath && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                                    d: linePath,
                                                    fill: "none",
                                                    stroke: "#5D7DF3",
                                                    strokeWidth: "3",
                                                    strokeLinecap: "round",
                                                    strokeLinejoin: "round"
                                                }, void 0, false, {
                                                    fileName: "[project]/drivaq-web-app/app/admin/(protected)/dashboard/page.tsx",
                                                    lineNumber: 236,
                                                    columnNumber: 41
                                                }, this),
                                                chartPoints && chartPoints.map(function(point, i) {
                                                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("g", {
                                                        onMouseEnter: function() {
                                                            return setHoveredPoint({
                                                                x: point.x,
                                                                y: point.y,
                                                                value: point.val.toString(),
                                                                label: point.label
                                                            });
                                                        },
                                                        onMouseLeave: function() {
                                                            return setHoveredPoint(null);
                                                        },
                                                        className: "cursor-pointer",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                                                                cx: point.x,
                                                                cy: point.y,
                                                                r: "6",
                                                                fill: "#5D7DF3",
                                                                stroke: "white",
                                                                strokeWidth: "2",
                                                                className: "transition-all hover:r-8 dark:stroke-[#1e1e1e]"
                                                            }, void 0, false, {
                                                                fileName: "[project]/drivaq-web-app/app/admin/(protected)/dashboard/page.tsx",
                                                                lineNumber: 253,
                                                                columnNumber: 45
                                                            }, _this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                                                                cx: point.x,
                                                                cy: point.y,
                                                                r: "20",
                                                                fill: "transparent"
                                                            }, void 0, false, {
                                                                fileName: "[project]/drivaq-web-app/app/admin/(protected)/dashboard/page.tsx",
                                                                lineNumber: 254,
                                                                columnNumber: 45
                                                            }, _this)
                                                        ]
                                                    }, i, true, {
                                                        fileName: "[project]/drivaq-web-app/app/admin/(protected)/dashboard/page.tsx",
                                                        lineNumber: 248,
                                                        columnNumber: 41
                                                    }, _this);
                                                })
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/drivaq-web-app/app/admin/(protected)/dashboard/page.tsx",
                                            lineNumber: 183,
                                            columnNumber: 33
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/drivaq-web-app/app/admin/(protected)/dashboard/page.tsx",
                                        lineNumber: 181,
                                        columnNumber: 29
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/drivaq-web-app/app/admin/(protected)/dashboard/page.tsx",
                                    lineNumber: 180,
                                    columnNumber: 25
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/drivaq-web-app/app/admin/(protected)/dashboard/page.tsx",
                            lineNumber: 167,
                            columnNumber: 21
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                    className: "text-[#110028] dark:text-white mb-4",
                                    style: {
                                        fontFamily: '"Segoe UI", sans-serif',
                                        fontWeight: 700,
                                        fontSize: '25px',
                                        lineHeight: '100%',
                                        letterSpacing: '0%'
                                    },
                                    children: "Total Ratings"
                                }, void 0, false, {
                                    fileName: "[project]/drivaq-web-app/app/admin/(protected)/dashboard/page.tsx",
                                    lineNumber: 264,
                                    columnNumber: 25
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "bg-white dark:bg-[#1a1a1a] rounded-[20px] p-6 shadow-sm border border-gray-100 dark:border-gray-800 transition-colors",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "h-[300px] w-full flex items-end justify-between px-4 sm:px-10 pb-4 gap-2",
                                        children: ratingChartData.length > 0 ? ratingChartData.map(function(d, i) {
                                            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Bar, {
                                                label: d.label,
                                                height: "".concat(d.value / 5 * 100, "%")
                                            }, i, false, {
                                                fileName: "[project]/drivaq-web-app/app/admin/(protected)/dashboard/page.tsx",
                                                lineNumber: 279,
                                                columnNumber: 37
                                            }, _this);
                                        }) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            className: "w-full text-center text-gray-400 self-center",
                                            children: "No ratings data yet"
                                        }, void 0, false, {
                                            fileName: "[project]/drivaq-web-app/app/admin/(protected)/dashboard/page.tsx",
                                            lineNumber: 281,
                                            columnNumber: 37
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/drivaq-web-app/app/admin/(protected)/dashboard/page.tsx",
                                        lineNumber: 277,
                                        columnNumber: 29
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/drivaq-web-app/app/admin/(protected)/dashboard/page.tsx",
                                    lineNumber: 276,
                                    columnNumber: 25
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/drivaq-web-app/app/admin/(protected)/dashboard/page.tsx",
                            lineNumber: 263,
                            columnNumber: 21
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/drivaq-web-app/app/admin/(protected)/dashboard/page.tsx",
                    lineNumber: 164,
                    columnNumber: 17
                }, this)
            }, void 0, false, {
                fileName: "[project]/drivaq-web-app/app/admin/(protected)/dashboard/page.tsx",
                lineNumber: 161,
                columnNumber: 13
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/drivaq-web-app/app/admin/(protected)/dashboard/page.tsx",
        lineNumber: 122,
        columnNumber: 9
    }, this);
}
_s(AdminDashboard, "qF+wCdBZ78WdiZJ+FgG9wC504ws=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$components$2f$NotificationProvider$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useNotifications"]
    ];
});
_c = AdminDashboard;
function StatCard(param) {
    var title = param.title, value = param.value, icon = param.icon, _param_iconSize = param.iconSize, iconSize = _param_iconSize === void 0 ? 20 : _param_iconSize;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "bg-white dark:bg-[#1a1a1a] rounded-[20px] p-5 flex items-center gap-4 shadow-sm border border-gray-100 dark:border-gray-800 transition-colors",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "w-12 h-12 rounded-full flex items-center justify-center shrink-0",
                style: {
                    background: "linear-gradient(147.84deg, #6359E8 7.16%, #110028 92.84%)"
                },
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                    src: icon,
                    alt: title,
                    width: iconSize,
                    height: iconSize,
                    className: "object-contain grayscale brightness-0 invert opacity-100",
                    unoptimized: true
                }, void 0, false, {
                    fileName: "[project]/drivaq-web-app/app/admin/(protected)/dashboard/page.tsx",
                    lineNumber: 304,
                    columnNumber: 17
                }, this)
            }, void 0, false, {
                fileName: "[project]/drivaq-web-app/app/admin/(protected)/dashboard/page.tsx",
                lineNumber: 300,
                columnNumber: 13
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "text-xs font-bold text-[#110028] dark:text-gray-400 mb-0.5",
                        children: title
                    }, void 0, false, {
                        fileName: "[project]/drivaq-web-app/app/admin/(protected)/dashboard/page.tsx",
                        lineNumber: 314,
                        columnNumber: 17
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "text-lg font-bold text-[#110028] dark:text-white",
                        children: value
                    }, void 0, false, {
                        fileName: "[project]/drivaq-web-app/app/admin/(protected)/dashboard/page.tsx",
                        lineNumber: 315,
                        columnNumber: 17
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/drivaq-web-app/app/admin/(protected)/dashboard/page.tsx",
                lineNumber: 313,
                columnNumber: 13
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/drivaq-web-app/app/admin/(protected)/dashboard/page.tsx",
        lineNumber: 299,
        columnNumber: 9
    }, this);
}
_c1 = StatCard;
function Bar(param) {
    var label = param.label, height = param.height;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "flex flex-col items-center gap-2 sm:gap-3 flex-1 min-w-[40px] group",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "w-full rounded-t-lg h-[250px] relative flex items-end justify-center overflow-hidden",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "w-full bg-[#5D7DF3] rounded-sm transition-all duration-500 group-hover:bg-blue-600",
                    style: {
                        height: height
                    }
                }, void 0, false, {
                    fileName: "[project]/drivaq-web-app/app/admin/(protected)/dashboard/page.tsx",
                    lineNumber: 325,
                    columnNumber: 17
                }, this)
            }, void 0, false, {
                fileName: "[project]/drivaq-web-app/app/admin/(protected)/dashboard/page.tsx",
                lineNumber: 324,
                columnNumber: 13
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "text-[#110028] dark:text-gray-400 text-[9px] sm:text-[10.77px] text-center w-full truncate px-1",
                style: {
                    fontFamily: '"Segoe UI", sans-serif',
                    fontWeight: 700,
                    lineHeight: '100%',
                    letterSpacing: '0.9px'
                },
                children: label
            }, void 0, false, {
                fileName: "[project]/drivaq-web-app/app/admin/(protected)/dashboard/page.tsx",
                lineNumber: 330,
                columnNumber: 13
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/drivaq-web-app/app/admin/(protected)/dashboard/page.tsx",
        lineNumber: 323,
        columnNumber: 9
    }, this);
}
_c2 = Bar;
var _c, _c1, _c2;
__turbopack_context__.k.register(_c, "AdminDashboard");
__turbopack_context__.k.register(_c1, "StatCard");
__turbopack_context__.k.register(_c2, "Bar");
if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_type_of$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(globalThis.$RefreshHelpers$) === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
]);

//# sourceMappingURL=drivaq-web-app_app_admin_%28protected%29_dashboard_page_tsx_c64b9573._.js.map