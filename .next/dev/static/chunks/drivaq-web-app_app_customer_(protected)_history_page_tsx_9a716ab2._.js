(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/drivaq-web-app/app/customer/(protected)/history/page.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>HistoryPage
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_async_to_generator$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/drivaq-web-app/node_modules/@swc/helpers/esm/_async_to_generator.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_object_spread$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/drivaq-web-app/node_modules/@swc/helpers/esm/_object_spread.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_object_spread_props$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/drivaq-web-app/node_modules/@swc/helpers/esm/_object_spread_props.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_sliced_to_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/drivaq-web-app/node_modules/@swc/helpers/esm/_sliced_to_array.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_type_of$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/drivaq-web-app/node_modules/@swc/helpers/esm/_type_of.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$tslib$2f$tslib$2e$es6$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$5f$_generator__as__$5f3e$__ = __turbopack_context__.i("[project]/drivaq-web-app/node_modules/tslib/tslib.es6.mjs [app-client] (ecmascript) <export __generator as _>");
var __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/drivaq-web-app/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$fa$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/drivaq-web-app/node_modules/react-icons/fa/index.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/drivaq-web-app/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$components$2f$UserContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/drivaq-web-app/components/UserContext.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$components$2f$CustomerSearchContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/drivaq-web-app/components/CustomerSearchContext.tsx [app-client] (ecmascript)");
;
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
;
function HistoryPage() {
    var _this = this;
    _s();
    var user = (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$components$2f$UserContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useUser"])().user;
    var searchContext = (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$components$2f$CustomerSearchContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCustomerSearch"])();
    var searchTerm = (searchContext === null || searchContext === void 0 ? void 0 : searchContext.searchTerm) || "";
    var _useState = (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_sliced_to_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])([]), 2), rides = _useState[0], setRides = _useState[1];
    var _useState1 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_sliced_to_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(true), 2), isLoading = _useState1[0], setIsLoading = _useState1[1];
    var _useState2 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_sliced_to_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("All"), 2), dateFilter = _useState2[0], setDateFilter = _useState2[1];
    // Rating Modal State
    var _useState3 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_sliced_to_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null), 2), selectedRide = _useState3[0], setSelectedRide = _useState3[1];
    var _useState4 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_sliced_to_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(0), 2), rating = _useState4[0], setRating = _useState4[1];
    var _useState5 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_sliced_to_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(0), 2), hoverRating = _useState5[0], setHoverRating = _useState5[1];
    var _useState6 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_sliced_to_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(""), 2), feedback = _useState6[0], setFeedback = _useState6[1];
    var _useState7 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_sliced_to_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false), 2), isSubmitting = _useState7[0], setIsSubmitting = _useState7[1];
    // Filter Logic
    var filteredRides = rides.filter(function(ride) {
        // Search Term Filter
        var matchesSearch = function() {
            if (!searchTerm) return true;
            var lowerSearch = searchTerm.toLowerCase();
            return ride.driverName && ride.driverName.toLowerCase().includes(lowerSearch) || ride.pickup && ride.pickup.toLowerCase().includes(lowerSearch) || ride.vehicleType && ride.vehicleType.toLowerCase().includes(lowerSearch) || ride.status && ride.status.toLowerCase().includes(lowerSearch);
        }();
        // Date Filter
        var matchesDate = function() {
            if (dateFilter === "All") return true;
            var rideDate = new Date(ride.createdAt);
            var now = new Date();
            // Reset time part for accurate day comparison for 'Today'
            var todayStart = new Date(now.getFullYear(), now.getMonth(), now.getDate());
            var rideDateStart = new Date(rideDate.getFullYear(), rideDate.getMonth(), rideDate.getDate());
            if (dateFilter === "Today") {
                return rideDateStart.getTime() === todayStart.getTime();
            }
            var diffTime = Math.abs(now.getTime() - rideDate.getTime());
            var diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
            if (dateFilter === "Weekly") {
                return diffDays <= 7;
            }
            if (dateFilter === "Monthly") {
                return diffDays <= 30;
            }
            if (dateFilter === "Yearly") {
                return diffDays <= 365;
            }
            return true;
        }();
        return matchesSearch && matchesDate;
    });
    var submitRating = function() {
        return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_async_to_generator$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(function() {
            var res, error;
            return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$tslib$2f$tslib$2e$es6$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$5f$_generator__as__$5f3e$__["_"])(this, function(_state) {
                switch(_state.label){
                    case 0:
                        if (!selectedRide || rating === 0) return [
                            2
                        ];
                        setIsSubmitting(true);
                        _state.label = 1;
                    case 1:
                        _state.trys.push([
                            1,
                            3,
                            4,
                            5
                        ]);
                        return [
                            4,
                            fetch('/api/customer/rate-driver', {
                                method: 'POST',
                                headers: {
                                    'Content-Type': 'application/json'
                                },
                                body: JSON.stringify({
                                    jobId: selectedRide._id,
                                    rating: rating,
                                    feedback: feedback
                                })
                            })
                        ];
                    case 2:
                        res = _state.sent();
                        if (res.ok) {
                            // Update local state to reflect rating immediately
                            setRides(function(prev) {
                                return prev.map(function(r) {
                                    return r._id === selectedRide._id ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_object_spread_props$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_object_spread$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])({}, r), {
                                        customerRating: rating
                                    }) : r;
                                });
                            });
                            setSelectedRide(null);
                            setRating(0);
                            setFeedback("");
                        } else {
                            console.error("Failed to submit rating");
                        }
                        return [
                            3,
                            5
                        ];
                    case 3:
                        error = _state.sent();
                        console.error("Error submitting rating:", error);
                        return [
                            3,
                            5
                        ];
                    case 4:
                        setIsSubmitting(false);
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
        "HistoryPage.useEffect": function() {
            var fetchHistory = {
                "HistoryPage.useEffect.fetchHistory": function() {
                    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_async_to_generator$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])({
                        "HistoryPage.useEffect.fetchHistory": function() {
                            var res, data, error;
                            return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$tslib$2f$tslib$2e$es6$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$5f$_generator__as__$5f3e$__["_"])(this, {
                                "HistoryPage.useEffect.fetchHistory": function(_state) {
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
                                                fetch("/api/customer/history?email=".concat(user.email))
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
                                            setRides(data.jobs || []);
                                            _state.label = 4;
                                        case 4:
                                            return [
                                                3,
                                                7
                                            ];
                                        case 5:
                                            error = _state.sent();
                                            console.error("Error fetching history:", error);
                                            return [
                                                3,
                                                7
                                            ];
                                        case 6:
                                            setIsLoading(false);
                                            return [
                                                7
                                            ];
                                        case 7:
                                            return [
                                                2
                                            ];
                                    }
                                }
                            }["HistoryPage.useEffect.fetchHistory"]);
                        }
                    }["HistoryPage.useEffect.fetchHistory"])();
                }
            }["HistoryPage.useEffect.fetchHistory"];
            if (user === null || user === void 0 ? void 0 : user.email) {
                fetchHistory();
            } else {
                // If user is not immediately available, we might want to wait a bit.
                var timer = setTimeout({
                    "HistoryPage.useEffect.timer": function() {
                        return setIsLoading(false);
                    }
                }["HistoryPage.useEffect.timer"], 2000);
                return ({
                    "HistoryPage.useEffect": function() {
                        return clearTimeout(timer);
                    }
                })["HistoryPage.useEffect"];
            }
        }
    }["HistoryPage.useEffect"], [
        user === null || user === void 0 ? void 0 : user.email
    ]);
    if (isLoading) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "flex flex-col items-center justify-center h-full min-h-[50vh]",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "w-12 h-12 border-4 border-[#5D7DF3] border-t-transparent rounded-full animate-spin mb-4"
                }, void 0, false, {
                    fileName: "[project]/drivaq-web-app/app/customer/(protected)/history/page.tsx",
                    lineNumber: 129,
                    columnNumber: 17
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                    className: "text-[#110028] dark:text-gray-300 font-medium transition-colors",
                    children: "Loading your history..."
                }, void 0, false, {
                    fileName: "[project]/drivaq-web-app/app/customer/(protected)/history/page.tsx",
                    lineNumber: 130,
                    columnNumber: 17
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/drivaq-web-app/app/customer/(protected)/history/page.tsx",
            lineNumber: 128,
            columnNumber: 13
        }, this);
    }
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "flex flex-col h-full flex-1 relative",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "mb-6",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                        className: "text-4xl font-bold text-[#110028] dark:text-white mb-2",
                        children: "History"
                    }, void 0, false, {
                        fileName: "[project]/drivaq-web-app/app/customer/(protected)/history/page.tsx",
                        lineNumber: 138,
                        columnNumber: 17
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "text-[#110028] dark:text-gray-400 font-medium text-sm mb-4",
                        children: "View your complete recovery history"
                    }, void 0, false, {
                        fileName: "[project]/drivaq-web-app/app/customer/(protected)/history/page.tsx",
                        lineNumber: 139,
                        columnNumber: 17
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex flex-wrap gap-2",
                        children: [
                            "All",
                            "Today",
                            "Weekly",
                            "Monthly",
                            "Yearly"
                        ].map(function(filter) {
                            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                onClick: function() {
                                    return setDateFilter(filter);
                                },
                                className: "px-4 py-1.5 rounded-full text-sm font-bold transition-all ".concat(dateFilter === filter ? "bg-[#110028] dark:bg-white text-white dark:text-[#110028] shadow-md" : "bg-white dark:bg-[#1e1e1e] text-gray-500 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-white/10"),
                                children: filter
                            }, filter, false, {
                                fileName: "[project]/drivaq-web-app/app/customer/(protected)/history/page.tsx",
                                lineNumber: 144,
                                columnNumber: 25
                            }, _this);
                        })
                    }, void 0, false, {
                        fileName: "[project]/drivaq-web-app/app/customer/(protected)/history/page.tsx",
                        lineNumber: 142,
                        columnNumber: 17
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/drivaq-web-app/app/customer/(protected)/history/page.tsx",
                lineNumber: 137,
                columnNumber: 13
            }, this),
            filteredRides.length === 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex-1 flex flex-col items-center justify-center text-gray-400",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                    children: "No rides found matching your filters."
                }, void 0, false, {
                    fileName: "[project]/drivaq-web-app/app/customer/(protected)/history/page.tsx",
                    lineNumber: 160,
                    columnNumber: 21
                }, this)
            }, void 0, false, {
                fileName: "[project]/drivaq-web-app/app/customer/(protected)/history/page.tsx",
                lineNumber: 159,
                columnNumber: 17
            }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex-1 space-y-4 pb-10",
                children: filteredRides.map(function(ride) {
                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "bg-white dark:bg-[#1e1e1e] border border-[#5D7DF3] dark:border-gray-700 rounded-2xl p-3 md:p-6 grid grid-cols-2 md:flex md:flex-row justify-between items-start md:items-center gap-4 shadow-sm hover:shadow-md transition-all text-left",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "space-y-1 col-span-1 order-1 md:order-none",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                        className: "text-xl font-bold text-[#110028] dark:text-white",
                                        children: ride.driverName || ride.driverEmail || "Driver"
                                    }, void 0, false, {
                                        fileName: "[project]/drivaq-web-app/app/customer/(protected)/history/page.tsx",
                                        lineNumber: 170,
                                        columnNumber: 33
                                    }, _this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "text-gray-500 dark:text-gray-400 text-sm",
                                        children: ride.vehicleType || "Vehicle"
                                    }, void 0, false, {
                                        fileName: "[project]/drivaq-web-app/app/customer/(protected)/history/page.tsx",
                                        lineNumber: 171,
                                        columnNumber: 33
                                    }, _this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "flex items-center gap-2 text-gray-400 text-sm",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$fa$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["FaMapMarkerAlt"], {}, void 0, false, {
                                                fileName: "[project]/drivaq-web-app/app/customer/(protected)/history/page.tsx",
                                                lineNumber: 173,
                                                columnNumber: 37
                                            }, _this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "truncate max-w-[150px]",
                                                title: ride.pickup,
                                                children: ride.pickup || "Unknown Location"
                                            }, void 0, false, {
                                                fileName: "[project]/drivaq-web-app/app/customer/(protected)/history/page.tsx",
                                                lineNumber: 174,
                                                columnNumber: 37
                                            }, _this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/drivaq-web-app/app/customer/(protected)/history/page.tsx",
                                        lineNumber: 172,
                                        columnNumber: 33
                                    }, _this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/drivaq-web-app/app/customer/(protected)/history/page.tsx",
                                lineNumber: 169,
                                columnNumber: 29
                            }, _this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "space-y-2 min-w-[200px] col-span-2 order-3 md:order-none w-full md:w-auto flex flex-row flex-wrap md:flex-col items-center justify-between md:justify-start md:items-start gap-2 md:gap-0",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "flex items-center gap-2 text-gray-500 text-sm",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$fa$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["FaClock"], {
                                                className: "text-gray-400"
                                            }, void 0, false, {
                                                fileName: "[project]/drivaq-web-app/app/customer/(protected)/history/page.tsx",
                                                lineNumber: 180,
                                                columnNumber: 37
                                            }, _this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                children: ride.distance || "N/A"
                                            }, void 0, false, {
                                                fileName: "[project]/drivaq-web-app/app/customer/(protected)/history/page.tsx",
                                                lineNumber: 181,
                                                columnNumber: 37
                                            }, _this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/drivaq-web-app/app/customer/(protected)/history/page.tsx",
                                        lineNumber: 179,
                                        columnNumber: 33
                                    }, _this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "flex items-center gap-2 text-gray-500 text-sm",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$fa$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["FaCalendarAlt"], {
                                                className: "text-gray-400"
                                            }, void 0, false, {
                                                fileName: "[project]/drivaq-web-app/app/customer/(protected)/history/page.tsx",
                                                lineNumber: 184,
                                                columnNumber: 37
                                            }, _this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                children: [
                                                    new Date(ride.createdAt).toLocaleDateString(),
                                                    " ",
                                                    new Date(ride.createdAt).toLocaleTimeString([], {
                                                        hour: '2-digit',
                                                        minute: '2-digit'
                                                    })
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/drivaq-web-app/app/customer/(protected)/history/page.tsx",
                                                lineNumber: 185,
                                                columnNumber: 37
                                            }, _this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/drivaq-web-app/app/customer/(protected)/history/page.tsx",
                                        lineNumber: 183,
                                        columnNumber: 33
                                    }, _this),
                                    ride.recoveryMethod && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "flex items-center gap-2 text-gray-500 text-sm w-full md:w-auto",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "font-bold text-[#5D7DF3]",
                                                children: "Method:"
                                            }, void 0, false, {
                                                fileName: "[project]/drivaq-web-app/app/customer/(protected)/history/page.tsx",
                                                lineNumber: 189,
                                                columnNumber: 41
                                            }, _this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                children: ride.recoveryMethod
                                            }, void 0, false, {
                                                fileName: "[project]/drivaq-web-app/app/customer/(protected)/history/page.tsx",
                                                lineNumber: 190,
                                                columnNumber: 41
                                            }, _this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/drivaq-web-app/app/customer/(protected)/history/page.tsx",
                                        lineNumber: 188,
                                        columnNumber: 37
                                    }, _this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/drivaq-web-app/app/customer/(protected)/history/page.tsx",
                                lineNumber: 178,
                                columnNumber: 29
                            }, _this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex flex-col items-end gap-2 col-span-1 order-2 md:order-none",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "text-gray-500 dark:text-gray-400 text-sm",
                                        children: "Cost"
                                    }, void 0, false, {
                                        fileName: "[project]/drivaq-web-app/app/customer/(protected)/history/page.tsx",
                                        lineNumber: 197,
                                        columnNumber: 33
                                    }, _this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "text-2xl font-bold text-[#110028] dark:text-white",
                                        children: [
                                            "£",
                                            ride.price || "0.00"
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/drivaq-web-app/app/customer/(protected)/history/page.tsx",
                                        lineNumber: 198,
                                        columnNumber: 33
                                    }, _this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "flex flex-col items-end gap-1",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "px-4 py-1 rounded-full bg-[#110028] dark:bg-[#5D7DF3] text-white text-xs font-bold whitespace-nowrap",
                                                children: ride.status
                                            }, void 0, false, {
                                                fileName: "[project]/drivaq-web-app/app/customer/(protected)/history/page.tsx",
                                                lineNumber: 200,
                                                columnNumber: 37
                                            }, _this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "mt-1",
                                                children: ride.customerRating ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "flex gap-1",
                                                    title: "You rated: ".concat(ride.customerRating),
                                                    children: [
                                                        1,
                                                        2,
                                                        3,
                                                        4,
                                                        5
                                                    ].map(function(star) {
                                                        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$fa$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["FaStar"], {
                                                            className: "text-xs ".concat(star <= ride.customerRating ? "text-yellow-400" : "text-gray-300")
                                                        }, star, false, {
                                                            fileName: "[project]/drivaq-web-app/app/customer/(protected)/history/page.tsx",
                                                            lineNumber: 207,
                                                            columnNumber: 53
                                                        }, _this);
                                                    })
                                                }, void 0, false, {
                                                    fileName: "[project]/drivaq-web-app/app/customer/(protected)/history/page.tsx",
                                                    lineNumber: 205,
                                                    columnNumber: 45
                                                }, _this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                    onClick: function() {
                                                        return setSelectedRide(ride);
                                                    },
                                                    className: "text-[10px] font-bold text-[#5D7DF3] border border-[#5D7DF3] px-3 py-1 rounded-full hover:bg-blue-50 transition-colors",
                                                    children: "Rate Driver"
                                                }, void 0, false, {
                                                    fileName: "[project]/drivaq-web-app/app/customer/(protected)/history/page.tsx",
                                                    lineNumber: 214,
                                                    columnNumber: 45
                                                }, _this)
                                            }, void 0, false, {
                                                fileName: "[project]/drivaq-web-app/app/customer/(protected)/history/page.tsx",
                                                lineNumber: 203,
                                                columnNumber: 37
                                            }, _this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/drivaq-web-app/app/customer/(protected)/history/page.tsx",
                                        lineNumber: 199,
                                        columnNumber: 33
                                    }, _this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/drivaq-web-app/app/customer/(protected)/history/page.tsx",
                                lineNumber: 196,
                                columnNumber: 29
                            }, _this)
                        ]
                    }, ride._id, true, {
                        fileName: "[project]/drivaq-web-app/app/customer/(protected)/history/page.tsx",
                        lineNumber: 165,
                        columnNumber: 25
                    }, _this);
                })
            }, void 0, false, {
                fileName: "[project]/drivaq-web-app/app/customer/(protected)/history/page.tsx",
                lineNumber: 163,
                columnNumber: 17
            }, this),
            selectedRide && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "fixed inset-0 bg-black/50 dark:bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "bg-white dark:bg-[#1e1e1e] rounded-[20px] p-6 w-full max-w-md shadow-2xl animate-in fade-in zoom-in duration-200",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                            className: "text-2xl font-bold text-[#110028] dark:text-white mb-1",
                            children: "Rate Driver"
                        }, void 0, false, {
                            fileName: "[project]/drivaq-web-app/app/customer/(protected)/history/page.tsx",
                            lineNumber: 233,
                            columnNumber: 25
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "text-gray-500 dark:text-gray-400 text-sm mb-6",
                            children: [
                                "How was your experience with ",
                                selectedRide.driverName,
                                "?"
                            ]
                        }, void 0, true, {
                            fileName: "[project]/drivaq-web-app/app/customer/(protected)/history/page.tsx",
                            lineNumber: 234,
                            columnNumber: 25
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex justify-center gap-2 mb-6",
                            children: [
                                1,
                                2,
                                3,
                                4,
                                5
                            ].map(function(star) {
                                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    onMouseEnter: function() {
                                        return setHoverRating(star);
                                    },
                                    onMouseLeave: function() {
                                        return setHoverRating(0);
                                    },
                                    onClick: function() {
                                        return setRating(star);
                                    },
                                    className: "focus:outline-none transition-transform hover:scale-110",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$fa$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["FaStar"], {
                                        className: "text-3xl ".concat((hoverRating || rating) >= star ? "text-yellow-400" : "text-gray-200")
                                    }, void 0, false, {
                                        fileName: "[project]/drivaq-web-app/app/customer/(protected)/history/page.tsx",
                                        lineNumber: 245,
                                        columnNumber: 37
                                    }, _this)
                                }, star, false, {
                                    fileName: "[project]/drivaq-web-app/app/customer/(protected)/history/page.tsx",
                                    lineNumber: 238,
                                    columnNumber: 33
                                }, _this);
                            })
                        }, void 0, false, {
                            fileName: "[project]/drivaq-web-app/app/customer/(protected)/history/page.tsx",
                            lineNumber: 236,
                            columnNumber: 25
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("textarea", {
                            className: "w-full p-3 border border-gray-200 dark:border-gray-700 rounded-xl mb-6 text-sm text-black dark:text-white focus:ring-2 focus:ring-[#5D7DF3] focus:border-transparent outline-none resize-none bg-gray-50 dark:bg-[#2a2a2a]",
                            placeholder: "Write a review (optional)...",
                            rows: 3,
                            value: feedback,
                            onChange: function(e) {
                                return setFeedback(e.target.value);
                            }
                        }, void 0, false, {
                            fileName: "[project]/drivaq-web-app/app/customer/(protected)/history/page.tsx",
                            lineNumber: 252,
                            columnNumber: 25
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex gap-3",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    onClick: function() {
                                        setSelectedRide(null);
                                        setRating(0);
                                        setFeedback("");
                                    },
                                    className: "flex-1 py-3 rounded-xl border border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-300 font-bold hover:bg-gray-50 dark:hover:bg-white/5 transition-colors",
                                    children: "Cancel"
                                }, void 0, false, {
                                    fileName: "[project]/drivaq-web-app/app/customer/(protected)/history/page.tsx",
                                    lineNumber: 261,
                                    columnNumber: 29
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    onClick: submitRating,
                                    disabled: rating === 0 || isSubmitting,
                                    className: "flex-1 py-3 rounded-xl bg-[#110028] text-white font-bold hover:bg-opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed",
                                    children: isSubmitting ? "Submitting..." : "Submit Review"
                                }, void 0, false, {
                                    fileName: "[project]/drivaq-web-app/app/customer/(protected)/history/page.tsx",
                                    lineNumber: 267,
                                    columnNumber: 29
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/drivaq-web-app/app/customer/(protected)/history/page.tsx",
                            lineNumber: 260,
                            columnNumber: 25
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/drivaq-web-app/app/customer/(protected)/history/page.tsx",
                    lineNumber: 232,
                    columnNumber: 21
                }, this)
            }, void 0, false, {
                fileName: "[project]/drivaq-web-app/app/customer/(protected)/history/page.tsx",
                lineNumber: 231,
                columnNumber: 17
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/drivaq-web-app/app/customer/(protected)/history/page.tsx",
        lineNumber: 136,
        columnNumber: 9
    }, this);
}
_s(HistoryPage, "tWQx9L/lvZrwOojN33dUAFEo5dc=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$components$2f$UserContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useUser"],
        __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$components$2f$CustomerSearchContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCustomerSearch"]
    ];
});
_c = HistoryPage;
var _c;
__turbopack_context__.k.register(_c, "HistoryPage");
if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_type_of$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(globalThis.$RefreshHelpers$) === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
]);

//# sourceMappingURL=drivaq-web-app_app_customer_%28protected%29_history_page_tsx_9a716ab2._.js.map