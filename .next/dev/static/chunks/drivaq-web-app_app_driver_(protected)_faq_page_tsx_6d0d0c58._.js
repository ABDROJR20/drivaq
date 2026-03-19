(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/drivaq-web-app/app/driver/(protected)/faq/page.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>FAQPage
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_sliced_to_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/drivaq-web-app/node_modules/@swc/helpers/esm/_sliced_to_array.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_type_of$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/drivaq-web-app/node_modules/@swc/helpers/esm/_type_of.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/drivaq-web-app/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/drivaq-web-app/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$fa$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/drivaq-web-app/node_modules/react-icons/fa/index.mjs [app-client] (ecmascript)");
;
;
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
function FAQPage() {
    var _this = this;
    _s();
    // Track open state by unique ID or string key combining section and index
    var _useState = (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_sliced_to_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("For Drivers-0"), 2), openKey = _useState[0], setOpenKey = _useState[1];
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
            title: "For Drivers",
            items: [
                {
                    question: "How does Drivaq help drivers?",
                    answer: "Drivaq is built to help recovery drivers:\n• Find return loads instead of driving back empty\n• Plan jobs in advance for the week or month\n• Only see jobs that match their vehicle type and capability"
                },
                {
                    question: "What are return loads?",
                    answer: "Return loads are jobs that match the direction you are already travelling back.\nFor example:\n• If you drop a vehicle in Birmingham and are returning to London, Drivaq helps you find a job going Birmingham → London so you don’t return empty."
                },
                {
                    question: "Can I request jobs going a certain route?",
                    answer: "Yes. Drivers can:\n• Set preferred from and to locations\n• Indicate routes they frequently travel\n• Plan ahead by seeing upcoming jobs on their routes\nThis helps you organise your schedule and maximise earnings."
                },
                {
                    question: "What recovery vehicle types are supported?",
                    answer: "Drivers must select the correct UK recovery vehicle type during signup, such as:\n• Flatbed\n• Beavertail\n• Spec Lift\n• Wheel Lift\n• Low Loader\n• 4x4 Recovery Vehicle\n• Transporter / Trailer\nOnly compatible jobs will be shown to you."
                },
                {
                    question: "Why do I need to enter my vehicle details?",
                    answer: "Drivers are required to input:\n• Recovery vehicle type\n• Winch availability\n• Weight limits\n• Special capabilities\nThis ensures you only receive jobs you can actually complete, saving time and avoiding unsuitable requests."
                },
                {
                    question: "Can I go online and offline anytime?",
                    answer: "Yes. Just like ride-hailing platforms, drivers can go online or offline whenever they choose."
                },
                {
                    question: "How much does it cost to join as a driver?",
                    answer: "Drivers get the first month free.\nAfter that, it’s £15 per month to stay active on the platform.\nDrivaq also takes a small percentage per completed job."
                }
            ]
        },
        {
            title: "Payments & Safety",
            items: [
                {
                    question: "Is payment secure?",
                    answer: "Yes. All payments are processed securely using trusted payment providers."
                },
                {
                    question: "Are drivers verified?",
                    answer: "Yes. Drivers must provide:\n• UK driving licence\n• Relevant insurance\n• Recovery vehicle details\nThis helps keep the platform safe and professional."
                }
            ]
        },
        {
            title: "Support",
            items: [
                {
                    question: "What if I need help?",
                    answer: "You can visit the Help & Support section or contact us directly via the support page."
                },
                {
                    question: "What if there is an issue with a job?",
                    answer: "Our support team is available to assist both customers and drivers in resolving any issues."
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
                fileName: "[project]/drivaq-web-app/app/driver/(protected)/faq/page.tsx",
                lineNumber: 120,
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
                                    fileName: "[project]/drivaq-web-app/app/driver/(protected)/faq/page.tsx",
                                    lineNumber: 125,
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
                                                    className: "bg-white dark:bg-[#1a1a1a] rounded-xl p-5 flex items-center justify-between shadow-sm cursor-pointer border transition-all\n                                                ".concat(isOpen ? 'border-[#5D7DF3] ring-1 ring-[#5D7DF3]/20' : 'border-transparent dark:border-gray-800 hover:border-blue-100 dark:hover:border-gray-700', "\n                                            "),
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            className: "font-bold text-sm md:text-base ".concat(isOpen ? 'text-[#5D7DF3] dark:text-blue-400' : 'text-[#110028] dark:text-white'),
                                                            children: faq.question
                                                        }, void 0, false, {
                                                            fileName: "[project]/drivaq-web-app/app/driver/(protected)/faq/page.tsx",
                                                            lineNumber: 141,
                                                            columnNumber: 45
                                                        }, _this),
                                                        isOpen ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$fa$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["FaChevronUp"], {
                                                            className: "text-[#5D7DF3] dark:text-blue-400 text-sm"
                                                        }, void 0, false, {
                                                            fileName: "[project]/drivaq-web-app/app/driver/(protected)/faq/page.tsx",
                                                            lineNumber: 145,
                                                            columnNumber: 49
                                                        }, _this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$fa$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["FaChevronDown"], {
                                                            className: "text-gray-400 dark:text-gray-500 text-sm"
                                                        }, void 0, false, {
                                                            fileName: "[project]/drivaq-web-app/app/driver/(protected)/faq/page.tsx",
                                                            lineNumber: 147,
                                                            columnNumber: 49
                                                        }, _this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/drivaq-web-app/app/driver/(protected)/faq/page.tsx",
                                                    lineNumber: 135,
                                                    columnNumber: 41
                                                }, _this),
                                                isOpen && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "px-5 py-4 text-[#110028]/70 dark:text-gray-400 text-sm leading-relaxed whitespace-pre-line bg-gray-50/50 dark:bg-gray-800/20 rounded-b-xl mx-1 -mt-1 border-x border-b border-gray-100 dark:border-gray-800",
                                                    children: faq.answer
                                                }, void 0, false, {
                                                    fileName: "[project]/drivaq-web-app/app/driver/(protected)/faq/page.tsx",
                                                    lineNumber: 153,
                                                    columnNumber: 45
                                                }, _this)
                                            ]
                                        }, key, true, {
                                            fileName: "[project]/drivaq-web-app/app/driver/(protected)/faq/page.tsx",
                                            lineNumber: 133,
                                            columnNumber: 37
                                        }, _this);
                                    })
                                }, void 0, false, {
                                    fileName: "[project]/drivaq-web-app/app/driver/(protected)/faq/page.tsx",
                                    lineNumber: 127,
                                    columnNumber: 25
                                }, _this)
                            ]
                        }, section.title, true, {
                            fileName: "[project]/drivaq-web-app/app/driver/(protected)/faq/page.tsx",
                            lineNumber: 124,
                            columnNumber: 21
                        }, _this);
                    }),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "pt-8 text-center text-gray-500 dark:text-gray-400 text-sm",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            children: [
                                "For further help, visit the ",
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                    href: "/driver/contact",
                                    className: "text-[#5D7DF3] dark:text-blue-400 hover:underline",
                                    children: "Help & Support"
                                }, void 0, false, {
                                    fileName: "[project]/drivaq-web-app/app/driver/(protected)/faq/page.tsx",
                                    lineNumber: 165,
                                    columnNumber: 52
                                }, this),
                                " section on Drivaq."
                            ]
                        }, void 0, true, {
                            fileName: "[project]/drivaq-web-app/app/driver/(protected)/faq/page.tsx",
                            lineNumber: 165,
                            columnNumber: 21
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/drivaq-web-app/app/driver/(protected)/faq/page.tsx",
                        lineNumber: 164,
                        columnNumber: 17
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/drivaq-web-app/app/driver/(protected)/faq/page.tsx",
                lineNumber: 122,
                columnNumber: 13
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/drivaq-web-app/app/driver/(protected)/faq/page.tsx",
        lineNumber: 119,
        columnNumber: 9
    }, this);
}
_s(FAQPage, "2FBC/tnjIN+hF8OhQCn94Yrk/iU=");
_c = FAQPage;
var _c;
__turbopack_context__.k.register(_c, "FAQPage");
if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_type_of$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(globalThis.$RefreshHelpers$) === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
]);

//# sourceMappingURL=drivaq-web-app_app_driver_%28protected%29_faq_page_tsx_6d0d0c58._.js.map