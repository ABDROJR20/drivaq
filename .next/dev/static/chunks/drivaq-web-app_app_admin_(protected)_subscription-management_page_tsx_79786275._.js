(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/drivaq-web-app/app/admin/(protected)/subscription-management/page.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>SubscriptionManagement
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_sliced_to_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/drivaq-web-app/node_modules/@swc/helpers/esm/_sliced_to_array.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_type_of$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/drivaq-web-app/node_modules/@swc/helpers/esm/_type_of.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/drivaq-web-app/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/drivaq-web-app/node_modules/next/image.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/drivaq-web-app/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$fi$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/drivaq-web-app/node_modules/react-icons/fi/index.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$bs$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/drivaq-web-app/node_modules/react-icons/bs/index.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$components$2f$AdminSearchContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/drivaq-web-app/components/AdminSearchContext.tsx [app-client] (ecmascript)");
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
function SubscriptionManagement() {
    var _this = this;
    _s();
    // Search and Filter States
    var _useAdminSearch = (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$components$2f$AdminSearchContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useAdminSearch"])(), searchTerm = _useAdminSearch.searchTerm, setSearchTerm = _useAdminSearch.setSearchTerm;
    var _useState = (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_sliced_to_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("All"), 2), cycleFilter = _useState[0], setCycleFilter = _useState[1];
    var _useState1 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_sliced_to_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false), 2), isFilterOpen = _useState1[0], setIsFilterOpen = _useState1[1];
    var stats = [
        {
            title: "Active Subscriptions",
            value: "25",
            icon: "/Assets/subscription.png"
        },
        {
            title: "MRR",
            value: "£12,450",
            icon: "/Assets/dollar.png",
            iconSize: 10
        },
        {
            title: "Renewal Rate",
            value: "94.5%",
            icon: "/Assets/pending.png"
        },
        {
            title: "Upcoming Renewals",
            value: "8",
            icon: "/Assets/file report.png"
        }
    ];
    var subscriptions = [
        {
            id: 1,
            customer: "Acme Corp",
            plan: "Professional",
            status: "Active",
            amount: "£2150",
            nextBilling: "2025-12-01",
            cycle: "Monthly"
        },
        {
            id: 2,
            customer: "Tech Logistics",
            plan: "Enterprise",
            status: "Pending",
            amount: "£2150",
            nextBilling: "2025-12-01",
            cycle: "Monthly"
        },
        {
            id: 3,
            customer: "Quick Delivery",
            plan: "Starter",
            status: "Inactive",
            amount: "£2150",
            nextBilling: "2025-12-01",
            cycle: "Monthly"
        },
        {
            id: 4,
            customer: "Acme Corp",
            plan: "Professional",
            status: "Completed",
            amount: "£2150",
            nextBilling: "2025-11-30",
            cycle: "Monthly"
        },
        {
            id: 5,
            customer: "Tech Logistics",
            plan: "Enterprise",
            status: "Active",
            amount: "£2150",
            nextBilling: "2025-12-01",
            cycle: "Monthly"
        },
        {
            id: 6,
            customer: "Airport Pickup",
            plan: "Professional",
            status: "Completed",
            amount: "£2150",
            nextBilling: "2025-12-01",
            cycle: "Yearly"
        }
    ];
    var filteredSubscriptions = subscriptions.filter(function(sub) {
        var matchesSearch = sub.customer.toLowerCase().includes(searchTerm.toLowerCase()) || sub.plan.toLowerCase().includes(searchTerm.toLowerCase());
        var matchesCycle = true;
        if (cycleFilter !== "All") {
            matchesCycle = sub.cycle === cycleFilter;
        }
        return matchesSearch && matchesCycle;
    });
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "space-y-8 font-sans",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                        className: "text-[#110028] mb-1",
                        style: {
                            fontFamily: '"Segoe UI", sans-serif',
                            fontWeight: 700,
                            fontSize: '35px',
                            lineHeight: '100%',
                            letterSpacing: '0%'
                        },
                        children: "Subscription Management"
                    }, void 0, false, {
                        fileName: "[project]/drivaq-web-app/app/admin/(protected)/subscription-management/page.tsx",
                        lineNumber: 48,
                        columnNumber: 17
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "text-gray-600 text-sm",
                        children: "Manage and monitor your business operations"
                    }, void 0, false, {
                        fileName: "[project]/drivaq-web-app/app/admin/(protected)/subscription-management/page.tsx",
                        lineNumber: 60,
                        columnNumber: 17
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/drivaq-web-app/app/admin/(protected)/subscription-management/page.tsx",
                lineNumber: 47,
                columnNumber: 13
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6",
                children: stats.map(function(stat, index) {
                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "bg-white rounded-[20px] p-5 flex items-center gap-2 shadow-sm border border-gray-100",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0",
                                style: {
                                    background: "linear-gradient(147.84deg, #6359E8 7.16%, #110028 92.84%)"
                                },
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                    src: stat.icon,
                                    alt: stat.title,
                                    width: stat.iconSize || 20,
                                    height: stat.iconSize || 20,
                                    className: "object-contain brightness-0 invert",
                                    unoptimized: true
                                }, void 0, false, {
                                    fileName: "[project]/drivaq-web-app/app/admin/(protected)/subscription-management/page.tsx",
                                    lineNumber: 71,
                                    columnNumber: 29
                                }, _this)
                            }, void 0, false, {
                                fileName: "[project]/drivaq-web-app/app/admin/(protected)/subscription-management/page.tsx",
                                lineNumber: 67,
                                columnNumber: 25
                            }, _this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "text-xs font-bold text-[#110028] mb-0.5 whitespace-nowrap",
                                        children: stat.title
                                    }, void 0, false, {
                                        fileName: "[project]/drivaq-web-app/app/admin/(protected)/subscription-management/page.tsx",
                                        lineNumber: 81,
                                        columnNumber: 29
                                    }, _this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "text-lg font-bold text-[#110028]",
                                        children: stat.value
                                    }, void 0, false, {
                                        fileName: "[project]/drivaq-web-app/app/admin/(protected)/subscription-management/page.tsx",
                                        lineNumber: 82,
                                        columnNumber: 29
                                    }, _this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/drivaq-web-app/app/admin/(protected)/subscription-management/page.tsx",
                                lineNumber: 80,
                                columnNumber: 25
                            }, _this)
                        ]
                    }, index, true, {
                        fileName: "[project]/drivaq-web-app/app/admin/(protected)/subscription-management/page.tsx",
                        lineNumber: 66,
                        columnNumber: 21
                    }, _this);
                })
            }, void 0, false, {
                fileName: "[project]/drivaq-web-app/app/admin/(protected)/subscription-management/page.tsx",
                lineNumber: 64,
                columnNumber: 13
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "space-y-6",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                className: "text-[#110028]",
                                style: {
                                    fontFamily: '"Segoe UI", sans-serif',
                                    fontWeight: 700,
                                    fontSize: '25px',
                                    lineHeight: '100%',
                                    letterSpacing: '0%'
                                },
                                children: "All Subscriptions"
                            }, void 0, false, {
                                fileName: "[project]/drivaq-web-app/app/admin/(protected)/subscription-management/page.tsx",
                                lineNumber: 91,
                                columnNumber: 21
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                className: "w-full sm:w-48 py-3 bg-[#110028] text-white font-medium rounded-xl hover:bg-[#2a1b4e] transition-colors shadow-lg shadow-indigo-500/20",
                                children: "+ Add Subscription"
                            }, void 0, false, {
                                fileName: "[project]/drivaq-web-app/app/admin/(protected)/subscription-management/page.tsx",
                                lineNumber: 105,
                                columnNumber: 21
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/drivaq-web-app/app/admin/(protected)/subscription-management/page.tsx",
                        lineNumber: 90,
                        columnNumber: 17
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex flex-col sm:flex-row gap-4 justify-between",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "relative flex-1 max-w-2xl",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                        type: "text",
                                        placeholder: "Search Subscriptions",
                                        className: "w-full pl-6 pr-12 py-3 bg-white border border-[#5D7DF3] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#5D7DF3]/20 text-gray-600 placeholder:text-gray-400",
                                        value: searchTerm,
                                        onChange: function(e) {
                                            return setSearchTerm(e.target.value);
                                        }
                                    }, void 0, false, {
                                        fileName: "[project]/drivaq-web-app/app/admin/(protected)/subscription-management/page.tsx",
                                        lineNumber: 113,
                                        columnNumber: 25
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$fi$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["FiSearch"], {
                                        className: "absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 text-xl"
                                    }, void 0, false, {
                                        fileName: "[project]/drivaq-web-app/app/admin/(protected)/subscription-management/page.tsx",
                                        lineNumber: 120,
                                        columnNumber: 25
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/drivaq-web-app/app/admin/(protected)/subscription-management/page.tsx",
                                lineNumber: 112,
                                columnNumber: 21
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "relative",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        onClick: function() {
                                            return setIsFilterOpen(!isFilterOpen);
                                        },
                                        onBlur: function() {
                                            return setTimeout(function() {
                                                return setIsFilterOpen(false);
                                            }, 200);
                                        },
                                        className: "w-full sm:w-48 py-3 bg-white border border-[#5D7DF3] text-[#110028] font-bold rounded-xl hover:bg-gray-50 transition-colors flex items-center justify-center gap-2",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            children: [
                                                "Filter ",
                                                cycleFilter !== 'All' ? "(".concat(cycleFilter, ")") : ''
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/drivaq-web-app/app/admin/(protected)/subscription-management/page.tsx",
                                            lineNumber: 128,
                                            columnNumber: 29
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/drivaq-web-app/app/admin/(protected)/subscription-management/page.tsx",
                                        lineNumber: 123,
                                        columnNumber: 25
                                    }, this),
                                    isFilterOpen && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "absolute top-full right-0 mt-2 w-48 bg-white rounded-xl shadow-xl border border-gray-100 z-20 overflow-hidden py-1",
                                        children: [
                                            "All",
                                            "Monthly",
                                            "Yearly"
                                        ].map(function(option) {
                                            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                onClick: function() {
                                                    return setCycleFilter(option);
                                                },
                                                className: "w-full text-left px-4 py-2 text-sm hover:bg-gray-50 ".concat(cycleFilter === option ? 'text-[#5D7DF3] font-bold' : 'text-gray-700'),
                                                children: option
                                            }, option, false, {
                                                fileName: "[project]/drivaq-web-app/app/admin/(protected)/subscription-management/page.tsx",
                                                lineNumber: 134,
                                                columnNumber: 37
                                            }, _this);
                                        })
                                    }, void 0, false, {
                                        fileName: "[project]/drivaq-web-app/app/admin/(protected)/subscription-management/page.tsx",
                                        lineNumber: 132,
                                        columnNumber: 29
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/drivaq-web-app/app/admin/(protected)/subscription-management/page.tsx",
                                lineNumber: 122,
                                columnNumber: 21
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/drivaq-web-app/app/admin/(protected)/subscription-management/page.tsx",
                        lineNumber: 111,
                        columnNumber: 17
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "bg-white rounded-xl shadow-sm overflow-hidden border border-gray-100",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "overflow-x-auto",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("table", {
                                className: "w-full",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("thead", {
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("tr", {
                                            className: "bg-[#110028] text-white",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("th", {
                                                    className: "px-8 py-5 text-left font-medium text-sm",
                                                    children: "Customer"
                                                }, void 0, false, {
                                                    fileName: "[project]/drivaq-web-app/app/admin/(protected)/subscription-management/page.tsx",
                                                    lineNumber: 153,
                                                    columnNumber: 37
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("th", {
                                                    className: "px-6 py-5 text-left font-medium text-sm",
                                                    children: "Plan"
                                                }, void 0, false, {
                                                    fileName: "[project]/drivaq-web-app/app/admin/(protected)/subscription-management/page.tsx",
                                                    lineNumber: 154,
                                                    columnNumber: 37
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("th", {
                                                    className: "px-6 py-5 text-left font-medium text-sm",
                                                    children: "Status"
                                                }, void 0, false, {
                                                    fileName: "[project]/drivaq-web-app/app/admin/(protected)/subscription-management/page.tsx",
                                                    lineNumber: 155,
                                                    columnNumber: 37
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("th", {
                                                    className: "px-6 py-5 text-left font-medium text-sm",
                                                    children: "Amount"
                                                }, void 0, false, {
                                                    fileName: "[project]/drivaq-web-app/app/admin/(protected)/subscription-management/page.tsx",
                                                    lineNumber: 156,
                                                    columnNumber: 37
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("th", {
                                                    className: "px-6 py-5 text-left font-medium text-sm",
                                                    children: "Next Billing"
                                                }, void 0, false, {
                                                    fileName: "[project]/drivaq-web-app/app/admin/(protected)/subscription-management/page.tsx",
                                                    lineNumber: 157,
                                                    columnNumber: 37
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("th", {
                                                    className: "px-6 py-5 text-left font-medium text-sm",
                                                    children: "Billing Cycle"
                                                }, void 0, false, {
                                                    fileName: "[project]/drivaq-web-app/app/admin/(protected)/subscription-management/page.tsx",
                                                    lineNumber: 158,
                                                    columnNumber: 37
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("th", {
                                                    className: "px-6 py-5 text-center font-medium text-sm",
                                                    children: "Action"
                                                }, void 0, false, {
                                                    fileName: "[project]/drivaq-web-app/app/admin/(protected)/subscription-management/page.tsx",
                                                    lineNumber: 159,
                                                    columnNumber: 37
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/drivaq-web-app/app/admin/(protected)/subscription-management/page.tsx",
                                            lineNumber: 152,
                                            columnNumber: 33
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/drivaq-web-app/app/admin/(protected)/subscription-management/page.tsx",
                                        lineNumber: 151,
                                        columnNumber: 29
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("tbody", {
                                        className: "divide-y divide-gray-100",
                                        children: [
                                            filteredSubscriptions.map(function(sub) {
                                                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("tr", {
                                                    className: "hover:bg-gray-50/50 transition-colors",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                                            className: "px-8 py-5 text-sm text-[#110028]",
                                                            children: sub.customer
                                                        }, void 0, false, {
                                                            fileName: "[project]/drivaq-web-app/app/admin/(protected)/subscription-management/page.tsx",
                                                            lineNumber: 165,
                                                            columnNumber: 41
                                                        }, _this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                                            className: "px-6 py-5 text-sm text-[#110028]",
                                                            children: sub.plan
                                                        }, void 0, false, {
                                                            fileName: "[project]/drivaq-web-app/app/admin/(protected)/subscription-management/page.tsx",
                                                            lineNumber: 166,
                                                            columnNumber: 41
                                                        }, _this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                                            className: "px-6 py-5",
                                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                className: "text-sm whitespace-nowrap ".concat(sub.status === 'Active' ? 'text-green-600' : sub.status === 'Pending' ? 'text-orange-500' : sub.status === 'Inactive' ? 'text-red-500' : 'text-gray-600'),
                                                                children: sub.status
                                                            }, void 0, false, {
                                                                fileName: "[project]/drivaq-web-app/app/admin/(protected)/subscription-management/page.tsx",
                                                                lineNumber: 168,
                                                                columnNumber: 45
                                                            }, _this)
                                                        }, void 0, false, {
                                                            fileName: "[project]/drivaq-web-app/app/admin/(protected)/subscription-management/page.tsx",
                                                            lineNumber: 167,
                                                            columnNumber: 41
                                                        }, _this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                                            className: "px-6 py-5 text-sm text-[#110028]",
                                                            children: sub.amount
                                                        }, void 0, false, {
                                                            fileName: "[project]/drivaq-web-app/app/admin/(protected)/subscription-management/page.tsx",
                                                            lineNumber: 176,
                                                            columnNumber: 41
                                                        }, _this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                                            className: "px-6 py-5 text-sm text-[#110028]",
                                                            children: sub.nextBilling
                                                        }, void 0, false, {
                                                            fileName: "[project]/drivaq-web-app/app/admin/(protected)/subscription-management/page.tsx",
                                                            lineNumber: 177,
                                                            columnNumber: 41
                                                        }, _this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                                            className: "px-6 py-5 text-sm text-[#110028]",
                                                            children: sub.cycle
                                                        }, void 0, false, {
                                                            fileName: "[project]/drivaq-web-app/app/admin/(protected)/subscription-management/page.tsx",
                                                            lineNumber: 178,
                                                            columnNumber: 41
                                                        }, _this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                                            className: "px-6 py-5 text-center",
                                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                                className: "text-[#110028] hover:bg-gray-100 p-1 rounded-full transition-colors",
                                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$bs$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["BsThreeDotsVertical"], {}, void 0, false, {
                                                                    fileName: "[project]/drivaq-web-app/app/admin/(protected)/subscription-management/page.tsx",
                                                                    lineNumber: 181,
                                                                    columnNumber: 49
                                                                }, _this)
                                                            }, void 0, false, {
                                                                fileName: "[project]/drivaq-web-app/app/admin/(protected)/subscription-management/page.tsx",
                                                                lineNumber: 180,
                                                                columnNumber: 45
                                                            }, _this)
                                                        }, void 0, false, {
                                                            fileName: "[project]/drivaq-web-app/app/admin/(protected)/subscription-management/page.tsx",
                                                            lineNumber: 179,
                                                            columnNumber: 41
                                                        }, _this)
                                                    ]
                                                }, sub.id, true, {
                                                    fileName: "[project]/drivaq-web-app/app/admin/(protected)/subscription-management/page.tsx",
                                                    lineNumber: 164,
                                                    columnNumber: 37
                                                }, _this);
                                            }),
                                            filteredSubscriptions.length === 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("tr", {
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                                    colSpan: 7,
                                                    className: "px-8 py-10 text-center text-gray-500 font-medium",
                                                    children: "No subscriptions found"
                                                }, void 0, false, {
                                                    fileName: "[project]/drivaq-web-app/app/admin/(protected)/subscription-management/page.tsx",
                                                    lineNumber: 188,
                                                    columnNumber: 41
                                                }, this)
                                            }, void 0, false, {
                                                fileName: "[project]/drivaq-web-app/app/admin/(protected)/subscription-management/page.tsx",
                                                lineNumber: 187,
                                                columnNumber: 37
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/drivaq-web-app/app/admin/(protected)/subscription-management/page.tsx",
                                        lineNumber: 162,
                                        columnNumber: 29
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/drivaq-web-app/app/admin/(protected)/subscription-management/page.tsx",
                                lineNumber: 150,
                                columnNumber: 25
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/drivaq-web-app/app/admin/(protected)/subscription-management/page.tsx",
                            lineNumber: 149,
                            columnNumber: 21
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/drivaq-web-app/app/admin/(protected)/subscription-management/page.tsx",
                        lineNumber: 148,
                        columnNumber: 17
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/drivaq-web-app/app/admin/(protected)/subscription-management/page.tsx",
                lineNumber: 89,
                columnNumber: 13
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/drivaq-web-app/app/admin/(protected)/subscription-management/page.tsx",
        lineNumber: 45,
        columnNumber: 9
    }, this);
}
_s(SubscriptionManagement, "RGmQoNl+EFAo3ojGxJRDhNalq6o=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$components$2f$AdminSearchContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useAdminSearch"]
    ];
});
_c = SubscriptionManagement;
var _c;
__turbopack_context__.k.register(_c, "SubscriptionManagement");
if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_type_of$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(globalThis.$RefreshHelpers$) === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
]);

//# sourceMappingURL=drivaq-web-app_app_admin_%28protected%29_subscription-management_page_tsx_79786275._.js.map