(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/drivaq-web-app/app/customer/(protected)/active-bookings/page.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>ActiveBookingsPage
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_async_to_generator$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/drivaq-web-app/node_modules/@swc/helpers/esm/_async_to_generator.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_sliced_to_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/drivaq-web-app/node_modules/@swc/helpers/esm/_sliced_to_array.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_type_of$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/drivaq-web-app/node_modules/@swc/helpers/esm/_type_of.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$tslib$2f$tslib$2e$es6$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$5f$_generator__as__$5f3e$__ = __turbopack_context__.i("[project]/drivaq-web-app/node_modules/tslib/tslib.es6.mjs [app-client] (ecmascript) <export __generator as _>");
var __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/drivaq-web-app/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/drivaq-web-app/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$components$2f$UserContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/drivaq-web-app/components/UserContext.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$fa$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/drivaq-web-app/node_modules/react-icons/fa/index.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$components$2f$NotificationProvider$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/drivaq-web-app/components/NotificationProvider.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/drivaq-web-app/node_modules/next/dist/client/app-dir/link.js [app-client] (ecmascript)");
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
;
;
function ActiveBookingsPage() {
    var _this = this;
    _s();
    var user = (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$components$2f$UserContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useUser"])().user;
    var _useState = (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_sliced_to_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])([]), 2), jobs = _useState[0], setJobs = _useState[1];
    var _useState1 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_sliced_to_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(true), 2), loading = _useState1[0], setLoading = _useState1[1];
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "ActiveBookingsPage.useEffect": function() {
            var fetchActiveBookings = {
                "ActiveBookingsPage.useEffect.fetchActiveBookings": function() {
                    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_async_to_generator$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])({
                        "ActiveBookingsPage.useEffect.fetchActiveBookings": function() {
                            var res, data, error;
                            return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$tslib$2f$tslib$2e$es6$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$5f$_generator__as__$5f3e$__["_"])(this, {
                                "ActiveBookingsPage.useEffect.fetchActiveBookings": function(_state) {
                                    switch(_state.label){
                                        case 0:
                                            if (!(user === null || user === void 0 ? void 0 : user.email)) return [
                                                2
                                            ];
                                            _state.label = 1;
                                        case 1:
                                            _state.trys.push([
                                                1,
                                                5,
                                                6,
                                                7
                                            ]);
                                            return [
                                                4,
                                                fetch("/api/customer/active-bookings?email=".concat(user.email))
                                            ];
                                        case 2:
                                            res = _state.sent();
                                            if (!res.ok) return [
                                                3,
                                                4
                                            ];
                                            return [
                                                4,
                                                res.json()
                                            ];
                                        case 3:
                                            data = _state.sent();
                                            setJobs(data.jobs || []);
                                            _state.label = 4;
                                        case 4:
                                            return [
                                                3,
                                                7
                                            ];
                                        case 5:
                                            error = _state.sent();
                                            console.error("Error fetching active bookings:", error);
                                            return [
                                                3,
                                                7
                                            ];
                                        case 6:
                                            setLoading(false);
                                            return [
                                                7
                                            ];
                                        case 7:
                                            return [
                                                2
                                            ];
                                    }
                                }
                            }["ActiveBookingsPage.useEffect.fetchActiveBookings"]);
                        }
                    }["ActiveBookingsPage.useEffect.fetchActiveBookings"])();
                }
            }["ActiveBookingsPage.useEffect.fetchActiveBookings"];
            if (user === null || user === void 0 ? void 0 : user.email) {
                fetchActiveBookings();
                // Optional: Poll for updates
                var interval = setInterval(fetchActiveBookings, 10000);
                return ({
                    "ActiveBookingsPage.useEffect": function() {
                        return clearInterval(interval);
                    }
                })["ActiveBookingsPage.useEffect"];
            }
        }
    }["ActiveBookingsPage.useEffect"], [
        user === null || user === void 0 ? void 0 : user.email
    ]);
    var socket = (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$components$2f$NotificationProvider$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useNotifications"])().socket;
    // Real-time Updates
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "ActiveBookingsPage.useEffect": function() {
            if (!socket) return;
            var handleUpdate = {
                "ActiveBookingsPage.useEffect.handleUpdate": function(notif) {
                    if ([
                        'job_accepted',
                        'job_started',
                        'job_completed',
                        'job_cancelled',
                        'job_update',
                        'driver_assigned'
                    ].includes(notif.type)) {
                        console.log("[ActiveBookings] Real-time update received:", notif.type);
                        // Define fetchActiveBookings inside or move it outside. 
                        // Since it's inside the other useEffect, we can't call it directly. 
                        // We should refactor fetching logic or duplicate it slightly/move it up.
                        // Refactoring is cleaner.
                        // Triggering a re-fetch manually
                        if (user === null || user === void 0 ? void 0 : user.email) {
                            fetch("/api/customer/active-bookings?email=".concat(user.email)).then({
                                "ActiveBookingsPage.useEffect.handleUpdate": function(res) {
                                    return res.json();
                                }
                            }["ActiveBookingsPage.useEffect.handleUpdate"]).then({
                                "ActiveBookingsPage.useEffect.handleUpdate": function(data) {
                                    return setJobs(data.jobs || []);
                                }
                            }["ActiveBookingsPage.useEffect.handleUpdate"])["catch"]({
                                "ActiveBookingsPage.useEffect.handleUpdate": function(err) {
                                    return console.error(err);
                                }
                            }["ActiveBookingsPage.useEffect.handleUpdate"]);
                        }
                    }
                }
            }["ActiveBookingsPage.useEffect.handleUpdate"];
            socket.on('notification', handleUpdate);
            return ({
                "ActiveBookingsPage.useEffect": function() {
                    socket.off('notification', handleUpdate);
                }
            })["ActiveBookingsPage.useEffect"];
        }
    }["ActiveBookingsPage.useEffect"], [
        socket,
        user === null || user === void 0 ? void 0 : user.email
    ]);
    var getStatusColor = function(status) {
        switch(status){
            case "ACCEPTED":
                return "bg-[#110028] text-white";
            case "IN_PROGRESS":
                return "bg-[#5D7DF3] text-white";
            case "ARRIVED":
                return "bg-purple-600 text-white";
            case "EN_ROUTE":
                return "bg-blue-500 text-white";
            case "AVAILABLE":
                return "bg-gray-400 text-white";
            default:
                return "bg-gray-200 text-gray-600";
        }
    };
    if (loading) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "flex flex-col items-center justify-center p-12",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "w-12 h-12 border-4 border-[#5D7DF3] border-t-transparent rounded-full animate-spin mb-4"
                }, void 0, false, {
                    fileName: "[project]/drivaq-web-app/app/customer/(protected)/active-bookings/page.tsx",
                    lineNumber: 84,
                    columnNumber: 17
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                    className: "text-[#110028] dark:text-gray-300 font-medium transition-colors",
                    children: "Loading active bookings..."
                }, void 0, false, {
                    fileName: "[project]/drivaq-web-app/app/customer/(protected)/active-bookings/page.tsx",
                    lineNumber: 85,
                    columnNumber: 17
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/drivaq-web-app/app/customer/(protected)/active-bookings/page.tsx",
            lineNumber: 83,
            columnNumber: 13
        }, this);
    }
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "space-y-6",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                        className: "text-3xl font-bold text-[#110028] dark:text-white",
                        children: "Active Bookings"
                    }, void 0, false, {
                        fileName: "[project]/drivaq-web-app/app/customer/(protected)/active-bookings/page.tsx",
                        lineNumber: 93,
                        columnNumber: 17
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "text-gray-500 dark:text-gray-400 mt-1",
                        children: "Track your current recovery requests"
                    }, void 0, false, {
                        fileName: "[project]/drivaq-web-app/app/customer/(protected)/active-bookings/page.tsx",
                        lineNumber: 94,
                        columnNumber: 17
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/drivaq-web-app/app/customer/(protected)/active-bookings/page.tsx",
                lineNumber: 92,
                columnNumber: 13
            }, this),
            jobs.length === 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "bg-white dark:bg-[#1e1e1e] rounded-[32px] p-12 text-center shadow-sm border border-gray-100 dark:border-gray-700 flex flex-col items-center transition-colors",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "w-20 h-20 bg-gray-50 dark:bg-[#2a2a2a] rounded-full flex items-center justify-center mb-6 text-gray-300 dark:text-gray-500 text-4xl",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$fa$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["FaCar"], {}, void 0, false, {
                            fileName: "[project]/drivaq-web-app/app/customer/(protected)/active-bookings/page.tsx",
                            lineNumber: 100,
                            columnNumber: 25
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/drivaq-web-app/app/customer/(protected)/active-bookings/page.tsx",
                        lineNumber: 99,
                        columnNumber: 21
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                        className: "text-xl font-bold text-[#110028] dark:text-white mb-2",
                        children: "No Active Bookings"
                    }, void 0, false, {
                        fileName: "[project]/drivaq-web-app/app/customer/(protected)/active-bookings/page.tsx",
                        lineNumber: 102,
                        columnNumber: 21
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "text-gray-500 dark:text-gray-400 mb-6 max-w-md mx-auto",
                        children: "You don't have any recovery jobs in progress right now."
                    }, void 0, false, {
                        fileName: "[project]/drivaq-web-app/app/customer/(protected)/active-bookings/page.tsx",
                        lineNumber: 103,
                        columnNumber: 21
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                        href: "/customer/booking",
                        className: "bg-[#5D7DF3] text-white font-bold px-8 py-3 rounded-xl hover:bg-blue-600 transition-colors shadow-lg shadow-blue-500/20",
                        children: "Book Recovery"
                    }, void 0, false, {
                        fileName: "[project]/drivaq-web-app/app/customer/(protected)/active-bookings/page.tsx",
                        lineNumber: 104,
                        columnNumber: 21
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/drivaq-web-app/app/customer/(protected)/active-bookings/page.tsx",
                lineNumber: 98,
                columnNumber: 17
            }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6",
                children: jobs.map(function(job) {
                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "bg-white dark:bg-[#1e1e1e] rounded-3xl p-6 shadow-sm border border-gray-100 dark:border-gray-700 hover:shadow-md transition-all relative overflow-hidden",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex justify-between items-start mb-4",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ".concat(getStatusColor(job.status)),
                                        children: job.status.replace('_', ' ')
                                    }, void 0, false, {
                                        fileName: "[project]/drivaq-web-app/app/customer/(protected)/active-bookings/page.tsx",
                                        lineNumber: 114,
                                        columnNumber: 33
                                    }, _this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "font-bold text-lg text-[#110028] dark:text-white",
                                        children: [
                                            "£",
                                            job.price
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/drivaq-web-app/app/customer/(protected)/active-bookings/page.tsx",
                                        lineNumber: 117,
                                        columnNumber: 33
                                    }, _this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/drivaq-web-app/app/customer/(protected)/active-bookings/page.tsx",
                                lineNumber: 113,
                                columnNumber: 29
                            }, _this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex items-center gap-4 mb-6",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "w-12 h-12 rounded-full bg-gray-100 dark:bg-[#2a2a2a] flex items-center justify-center overflow-hidden shrink-0 border border-gray-200 dark:border-gray-600",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "text-xl text-gray-400 font-bold",
                                            children: job.driverName ? job.driverName.charAt(0).toUpperCase() : "?"
                                        }, void 0, false, {
                                            fileName: "[project]/drivaq-web-app/app/customer/(protected)/active-bookings/page.tsx",
                                            lineNumber: 123,
                                            columnNumber: 37
                                        }, _this)
                                    }, void 0, false, {
                                        fileName: "[project]/drivaq-web-app/app/customer/(protected)/active-bookings/page.tsx",
                                        lineNumber: 122,
                                        columnNumber: 33
                                    }, _this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                className: "font-bold text-[#110028] dark:text-white text-lg",
                                                children: job.driverName !== 'Pending Assignment' ? job.driverName : "Searching for Driver..."
                                            }, void 0, false, {
                                                fileName: "[project]/drivaq-web-app/app/customer/(protected)/active-bookings/page.tsx",
                                                lineNumber: 128,
                                                columnNumber: 37
                                            }, _this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "text-xs text-gray-500 dark:text-gray-400 flex items-center gap-1",
                                                children: [
                                                    job.vehicleType,
                                                    " • ",
                                                    job.distance || "0 miles"
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/drivaq-web-app/app/customer/(protected)/active-bookings/page.tsx",
                                                lineNumber: 131,
                                                columnNumber: 37
                                            }, _this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/drivaq-web-app/app/customer/(protected)/active-bookings/page.tsx",
                                        lineNumber: 127,
                                        columnNumber: 33
                                    }, _this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/drivaq-web-app/app/customer/(protected)/active-bookings/page.tsx",
                                lineNumber: 121,
                                columnNumber: 29
                            }, _this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "space-y-4 mb-6 relative pl-4 border-l-2 border-dashed border-gray-200 dark:border-gray-700 ml-2",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "relative",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "absolute -left-[21px] top-1 w-3 h-3 rounded-full bg-[#5D7DF3] ring-4 ring-white dark:ring-[#1e1e1e]"
                                            }, void 0, false, {
                                                fileName: "[project]/drivaq-web-app/app/customer/(protected)/active-bookings/page.tsx",
                                                lineNumber: 140,
                                                columnNumber: 37
                                            }, _this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "text-xs text-gray-400 font-medium mb-0.5",
                                                children: "PICKUP"
                                            }, void 0, false, {
                                                fileName: "[project]/drivaq-web-app/app/customer/(protected)/active-bookings/page.tsx",
                                                lineNumber: 141,
                                                columnNumber: 37
                                            }, _this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "text-sm font-bold text-[#110028] dark:text-white line-clamp-2",
                                                title: job.pickup,
                                                children: job.pickup
                                            }, void 0, false, {
                                                fileName: "[project]/drivaq-web-app/app/customer/(protected)/active-bookings/page.tsx",
                                                lineNumber: 142,
                                                columnNumber: 37
                                            }, _this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/drivaq-web-app/app/customer/(protected)/active-bookings/page.tsx",
                                        lineNumber: 139,
                                        columnNumber: 33
                                    }, _this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "relative",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "absolute -left-[21px] top-1 w-3 h-3 rounded-full bg-[#110028] dark:bg-white ring-4 ring-white dark:ring-[#1e1e1e]"
                                            }, void 0, false, {
                                                fileName: "[project]/drivaq-web-app/app/customer/(protected)/active-bookings/page.tsx",
                                                lineNumber: 145,
                                                columnNumber: 37
                                            }, _this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "text-xs text-gray-400 font-medium mb-0.5",
                                                children: "DROPOFF"
                                            }, void 0, false, {
                                                fileName: "[project]/drivaq-web-app/app/customer/(protected)/active-bookings/page.tsx",
                                                lineNumber: 146,
                                                columnNumber: 37
                                            }, _this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "text-sm font-bold text-[#110028] dark:text-white line-clamp-2",
                                                title: job.dropoff,
                                                children: job.dropoff
                                            }, void 0, false, {
                                                fileName: "[project]/drivaq-web-app/app/customer/(protected)/active-bookings/page.tsx",
                                                lineNumber: 147,
                                                columnNumber: 37
                                            }, _this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/drivaq-web-app/app/customer/(protected)/active-bookings/page.tsx",
                                        lineNumber: 144,
                                        columnNumber: 33
                                    }, _this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/drivaq-web-app/app/customer/(protected)/active-bookings/page.tsx",
                                lineNumber: 138,
                                columnNumber: 29
                            }, _this),
                            job.status === 'ACCEPTED' || job.status === 'EN_ROUTE' || job.status === 'ARRIVED' || job.status === 'IN_PROGRESS' ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                href: "/customer/track/".concat(job._id),
                                className: "w-full bg-[#110028] dark:bg-white text-white dark:text-[#110028] font-bold py-3.5 rounded-xl flex items-center justify-center gap-2 hover:bg-black dark:hover:bg-gray-200 transition-colors",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "w-2 h-2 bg-green-500 rounded-full animate-pulse"
                                    }, void 0, false, {
                                        fileName: "[project]/drivaq-web-app/app/customer/(protected)/active-bookings/page.tsx",
                                        lineNumber: 157,
                                        columnNumber: 37
                                    }, _this),
                                    "Track Live Location"
                                ]
                            }, void 0, true, {
                                fileName: "[project]/drivaq-web-app/app/customer/(protected)/active-bookings/page.tsx",
                                lineNumber: 153,
                                columnNumber: 33
                            }, _this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex gap-2",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "flex-1 bg-gray-100 dark:bg-[#2a2a2a] text-gray-400 dark:text-gray-500 font-bold py-3.5 rounded-xl flex items-center justify-center gap-2 cursor-not-allowed",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$fa$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["FaClock"], {
                                                className: "text-sm"
                                            }, void 0, false, {
                                                fileName: "[project]/drivaq-web-app/app/customer/(protected)/active-bookings/page.tsx",
                                                lineNumber: 163,
                                                columnNumber: 41
                                            }, _this),
                                            "Waiting for Driver"
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/drivaq-web-app/app/customer/(protected)/active-bookings/page.tsx",
                                        lineNumber: 162,
                                        columnNumber: 37
                                    }, _this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                        href: "/customer/booking?editJobId=".concat(job._id),
                                        className: "px-6 bg-orange-100 dark:bg-orange-900/20 text-orange-600 dark:text-orange-400 font-bold rounded-xl flex items-center justify-center hover:bg-orange-200 dark:hover:bg-orange-900/40 transition-colors",
                                        children: "Edit"
                                    }, void 0, false, {
                                        fileName: "[project]/drivaq-web-app/app/customer/(protected)/active-bookings/page.tsx",
                                        lineNumber: 166,
                                        columnNumber: 37
                                    }, _this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/drivaq-web-app/app/customer/(protected)/active-bookings/page.tsx",
                                lineNumber: 161,
                                columnNumber: 33
                            }, _this)
                        ]
                    }, job._id, true, {
                        fileName: "[project]/drivaq-web-app/app/customer/(protected)/active-bookings/page.tsx",
                        lineNumber: 111,
                        columnNumber: 25
                    }, _this);
                })
            }, void 0, false, {
                fileName: "[project]/drivaq-web-app/app/customer/(protected)/active-bookings/page.tsx",
                lineNumber: 109,
                columnNumber: 17
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/drivaq-web-app/app/customer/(protected)/active-bookings/page.tsx",
        lineNumber: 91,
        columnNumber: 9
    }, this);
}
_s(ActiveBookingsPage, "3mVALV+reJuAzChO2L0y7xlOrBQ=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$components$2f$UserContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useUser"],
        __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$components$2f$NotificationProvider$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useNotifications"]
    ];
});
_c = ActiveBookingsPage;
var _c;
__turbopack_context__.k.register(_c, "ActiveBookingsPage");
if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_type_of$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(globalThis.$RefreshHelpers$) === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
]);

//# sourceMappingURL=drivaq-web-app_app_customer_%28protected%29_active-bookings_page_tsx_2166db58._.js.map