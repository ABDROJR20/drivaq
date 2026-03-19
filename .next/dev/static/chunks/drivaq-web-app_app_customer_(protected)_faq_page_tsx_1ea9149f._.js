(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/drivaq-web-app/app/customer/(protected)/faq/page.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>CustomerFAQPage
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_sliced_to_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/drivaq-web-app/node_modules/@swc/helpers/esm/_sliced_to_array.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_type_of$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/drivaq-web-app/node_modules/@swc/helpers/esm/_type_of.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/drivaq-web-app/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/drivaq-web-app/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$fa$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/drivaq-web-app/node_modules/react-icons/fa/index.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/drivaq-web-app/node_modules/next/dist/client/app-dir/link.js [app-client] (ecmascript)");
;
;
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
function CustomerFAQPage() {
    var _this = this;
    _s();
    // Using string keys for sections/items tracking
    var _useState = (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_sliced_to_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("General-0"), 2), openKey = _useState[0], setOpenKey = _useState[1];
    var faqSections = [
        {
            title: "General",
            items: [
                {
                    question: "What is Drivaq?",
                    answer: "Drivaq is a UK-based vehicle recovery platform that connects customers who need vehicle recovery with professional recovery drivers.\nOur main aim is to help drivers avoid driving back empty by finding suitable jobs on their return routes."
                },
                {
                    question: "Where does Drivaq operate?",
                    answer: "Drivaq operates across the UK, including England, Scotland, Wales, and Northern Ireland."
                }
            ]
        },
        {
            title: "For Customers",
            items: [
                {
                    question: "What services can I request on Drivaq?",
                    answer: "You can request vehicle recovery for:\n• Breakdown recovery\n• Non-runner vehicles\n• Accident damaged vehicles\n• Vehicles with no keys\n• Vehicles needing winching\n• Vehicles requiring specialist recovery trucks"
                },
                {
                    question: "What information do I need to provide when requesting recovery?",
                    answer: "To ensure the correct recovery vehicle is sent, you’ll be asked for:\n• Pickup and drop-off location (UK addresses)\n• Vehicle make, model, and registration\n• Type of breakdown or damage\n• Whether the vehicle has keys\n• Whether the vehicle can roll or needs winching/lifting\n• Any special requirements (low clearance, electric vehicle, etc.)"
                },
                {
                    question: "Can I track the recovery driver?",
                    answer: "Yes. Once a driver accepts your job, you’ll be able to see live tracking of the recovery vehicle and an estimated arrival time (ETA)."
                },
                {
                    question: "How do I pay?",
                    answer: "Payments are handled securely through the platform. You’ll see the price before confirming your request."
                }
            ]
        }
    ];
    var toggleFAQ = function(key) {
        setOpenKey(openKey === key ? null : key);
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "w-full pb-10",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                className: "text-3xl font-bold text-[#110028] dark:text-white mb-8",
                children: "FAQ"
            }, void 0, false, {
                fileName: "[project]/drivaq-web-app/app/customer/(protected)/faq/page.tsx",
                lineNumber: 55,
                columnNumber: 13
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "w-full max-w-4xl space-y-8",
                children: [
                    faqSections.map(function(section) {
                        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "space-y-4",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                    className: "text-xl font-bold text-[#110028] dark:text-white border-b border-gray-100 dark:border-gray-800 pb-2",
                                    children: section.title
                                }, void 0, false, {
                                    fileName: "[project]/drivaq-web-app/app/customer/(protected)/faq/page.tsx",
                                    lineNumber: 60,
                                    columnNumber: 25
                                }, _this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "space-y-4",
                                    children: section.items.map(function(faq, index) {
                                        var key = "".concat(section.title, "-").concat(index);
                                        var isOpen = openKey === key;
                                        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "flex flex-col",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    onClick: function() {
                                                        return toggleFAQ(key);
                                                    },
                                                    className: "bg-white dark:bg-[#1e1e1e] rounded-xl p-5 flex items-center justify-between shadow-sm cursor-pointer border transition-all\n                                                ".concat(isOpen ? 'border-[#5D7DF3] ring-1 ring-[#5D7DF3]/20' : 'border-transparent dark:border-gray-700 hover:border-blue-100 dark:hover:border-gray-600', "\n                                            "),
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            className: "font-bold text-sm md:text-base ".concat(isOpen ? 'text-[#5D7DF3]' : 'text-[#110028] dark:text-gray-200'),
                                                            children: faq.question
                                                        }, void 0, false, {
                                                            fileName: "[project]/drivaq-web-app/app/customer/(protected)/faq/page.tsx",
                                                            lineNumber: 74,
                                                            columnNumber: 45
                                                        }, _this),
                                                        isOpen ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$fa$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["FaChevronUp"], {
                                                            className: "text-[#5D7DF3] text-sm"
                                                        }, void 0, false, {
                                                            fileName: "[project]/drivaq-web-app/app/customer/(protected)/faq/page.tsx",
                                                            lineNumber: 78,
                                                            columnNumber: 49
                                                        }, _this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$fa$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["FaChevronDown"], {
                                                            className: "text-gray-400 text-sm"
                                                        }, void 0, false, {
                                                            fileName: "[project]/drivaq-web-app/app/customer/(protected)/faq/page.tsx",
                                                            lineNumber: 80,
                                                            columnNumber: 49
                                                        }, _this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/drivaq-web-app/app/customer/(protected)/faq/page.tsx",
                                                    lineNumber: 68,
                                                    columnNumber: 41
                                                }, _this),
                                                isOpen && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "px-5 py-4 text-[#110028]/70 dark:text-gray-400 text-sm leading-relaxed whitespace-pre-line bg-gray-50/50 dark:bg-[#2a2a2a] rounded-b-xl mx-1 -mt-1 border-x border-b border-gray-100 dark:border-gray-700",
                                                    children: faq.answer
                                                }, void 0, false, {
                                                    fileName: "[project]/drivaq-web-app/app/customer/(protected)/faq/page.tsx",
                                                    lineNumber: 84,
                                                    columnNumber: 45
                                                }, _this)
                                            ]
                                        }, key, true, {
                                            fileName: "[project]/drivaq-web-app/app/customer/(protected)/faq/page.tsx",
                                            lineNumber: 67,
                                            columnNumber: 37
                                        }, _this);
                                    })
                                }, void 0, false, {
                                    fileName: "[project]/drivaq-web-app/app/customer/(protected)/faq/page.tsx",
                                    lineNumber: 61,
                                    columnNumber: 25
                                }, _this)
                            ]
                        }, section.title, true, {
                            fileName: "[project]/drivaq-web-app/app/customer/(protected)/faq/page.tsx",
                            lineNumber: 59,
                            columnNumber: 21
                        }, _this);
                    }),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "pt-8 text-center text-gray-500 dark:text-gray-400 text-sm",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            children: [
                                "For further help, visit the ",
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                    href: "/customer/contact",
                                    className: "text-[#5D7DF3] hover:underline",
                                    children: "Help & Support"
                                }, void 0, false, {
                                    fileName: "[project]/drivaq-web-app/app/customer/(protected)/faq/page.tsx",
                                    lineNumber: 96,
                                    columnNumber: 52
                                }, this),
                                " section on Drivaq."
                            ]
                        }, void 0, true, {
                            fileName: "[project]/drivaq-web-app/app/customer/(protected)/faq/page.tsx",
                            lineNumber: 96,
                            columnNumber: 21
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/drivaq-web-app/app/customer/(protected)/faq/page.tsx",
                        lineNumber: 95,
                        columnNumber: 17
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/drivaq-web-app/app/customer/(protected)/faq/page.tsx",
                lineNumber: 57,
                columnNumber: 13
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/drivaq-web-app/app/customer/(protected)/faq/page.tsx",
        lineNumber: 54,
        columnNumber: 9
    }, this);
}
_s(CustomerFAQPage, "YI0nI8zDkXtNKgF94pVpjJh7YMk=");
_c = CustomerFAQPage;
var _c;
__turbopack_context__.k.register(_c, "CustomerFAQPage");
if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_type_of$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(globalThis.$RefreshHelpers$) === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
]);

//# sourceMappingURL=drivaq-web-app_app_customer_%28protected%29_faq_page_tsx_1ea9149f._.js.map