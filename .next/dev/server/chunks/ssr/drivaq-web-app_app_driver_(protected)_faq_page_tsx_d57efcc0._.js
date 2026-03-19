module.exports = [
"[project]/drivaq-web-app/app/driver/(protected)/faq/page.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>FAQPage
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/drivaq-web-app/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/drivaq-web-app/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$fa$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/drivaq-web-app/node_modules/react-icons/fa/index.mjs [app-ssr] (ecmascript)");
"use client";
;
;
;
function FAQPage() {
    // Track open state by unique ID or string key combining section and index
    const [openKey, setOpenKey] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])("For Drivers-0");
    const faqSections = [
        {
            title: "General",
            items: [
                {
                    question: "What is Drivaq?",
                    answer: `Drivaq is a UK-based vehicle recovery platform that connects customers who need vehicle recovery with professional recovery drivers.
Our main aim is to help drivers avoid driving back empty by finding suitable jobs on their return routes.`
                },
                {
                    question: "Where does Drivaq operate?",
                    answer: `Drivaq operates across the UK, including England, Scotland, Wales, and Northern Ireland.`
                }
            ]
        },
        {
            title: "For Drivers",
            items: [
                {
                    question: "How does Drivaq help drivers?",
                    answer: `Drivaq is built to help recovery drivers:
• Find return loads instead of driving back empty
• Plan jobs in advance for the week or month
• Only see jobs that match their vehicle type and capability`
                },
                {
                    question: "What are return loads?",
                    answer: `Return loads are jobs that match the direction you are already travelling back.
For example:
• If you drop a vehicle in Birmingham and are returning to London, Drivaq helps you find a job going Birmingham → London so you don’t return empty.`
                },
                {
                    question: "Can I request jobs going a certain route?",
                    answer: `Yes. Drivers can:
• Set preferred from and to locations
• Indicate routes they frequently travel
• Plan ahead by seeing upcoming jobs on their routes
This helps you organise your schedule and maximise earnings.`
                },
                {
                    question: "What recovery vehicle types are supported?",
                    answer: `Drivers must select the correct UK recovery vehicle type during signup, such as:
• Flatbed
• Beavertail
• Spec Lift
• Wheel Lift
• Low Loader
• 4x4 Recovery Vehicle
• Transporter / Trailer
Only compatible jobs will be shown to you.`
                },
                {
                    question: "Why do I need to enter my vehicle details?",
                    answer: `Drivers are required to input:
• Recovery vehicle type
• Winch availability
• Weight limits
• Special capabilities
This ensures you only receive jobs you can actually complete, saving time and avoiding unsuitable requests.`
                },
                {
                    question: "Can I go online and offline anytime?",
                    answer: `Yes. Just like ride-hailing platforms, drivers can go online or offline whenever they choose.`
                },
                {
                    question: "How much does it cost to join as a driver?",
                    answer: `Drivers get the first month free.
After that, it’s £15 per month to stay active on the platform.
Drivaq also takes a small percentage per completed job.`
                }
            ]
        },
        {
            title: "Payments & Safety",
            items: [
                {
                    question: "Is payment secure?",
                    answer: `Yes. All payments are processed securely using trusted payment providers.`
                },
                {
                    question: "Are drivers verified?",
                    answer: `Yes. Drivers must provide:
• UK driving licence
• Relevant insurance
• Recovery vehicle details
This helps keep the platform safe and professional.`
                }
            ]
        },
        {
            title: "Support",
            items: [
                {
                    question: "What if I need help?",
                    answer: `You can visit the Help & Support section or contact us directly via the support page.`
                },
                {
                    question: "What if there is an issue with a job?",
                    answer: `Our support team is available to assist both customers and drivers in resolving any issues.`
                }
            ]
        }
    ];
    const toggleFAQ = (key)=>{
        setOpenKey(openKey === key ? null : key);
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "w-full pb-10",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                className: "text-3xl font-bold text-[#110028] dark:text-white mb-8",
                children: "FAQ"
            }, void 0, false, {
                fileName: "[project]/drivaq-web-app/app/driver/(protected)/faq/page.tsx",
                lineNumber: 120,
                columnNumber: 13
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "w-full max-w-4xl space-y-8",
                children: [
                    faqSections.map((section)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "space-y-4",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                    className: "text-xl font-bold text-[#110028] dark:text-white border-b border-gray-100 dark:border-gray-800 pb-2",
                                    children: section.title
                                }, void 0, false, {
                                    fileName: "[project]/drivaq-web-app/app/driver/(protected)/faq/page.tsx",
                                    lineNumber: 125,
                                    columnNumber: 25
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "space-y-4",
                                    children: section.items.map((faq, index)=>{
                                        const key = `${section.title}-${index}`;
                                        const isOpen = openKey === key;
                                        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "flex flex-col",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    onClick: ()=>toggleFAQ(key),
                                                    className: `bg-white dark:bg-[#1a1a1a] rounded-xl p-5 flex items-center justify-between shadow-sm cursor-pointer border transition-all
                                                ${isOpen ? 'border-[#5D7DF3] ring-1 ring-[#5D7DF3]/20' : 'border-transparent dark:border-gray-800 hover:border-blue-100 dark:hover:border-gray-700'}
                                            `,
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            className: `font-bold text-sm md:text-base ${isOpen ? 'text-[#5D7DF3] dark:text-blue-400' : 'text-[#110028] dark:text-white'}`,
                                                            children: faq.question
                                                        }, void 0, false, {
                                                            fileName: "[project]/drivaq-web-app/app/driver/(protected)/faq/page.tsx",
                                                            lineNumber: 141,
                                                            columnNumber: 45
                                                        }, this),
                                                        isOpen ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$fa$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["FaChevronUp"], {
                                                            className: "text-[#5D7DF3] dark:text-blue-400 text-sm"
                                                        }, void 0, false, {
                                                            fileName: "[project]/drivaq-web-app/app/driver/(protected)/faq/page.tsx",
                                                            lineNumber: 145,
                                                            columnNumber: 49
                                                        }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$fa$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["FaChevronDown"], {
                                                            className: "text-gray-400 dark:text-gray-500 text-sm"
                                                        }, void 0, false, {
                                                            fileName: "[project]/drivaq-web-app/app/driver/(protected)/faq/page.tsx",
                                                            lineNumber: 147,
                                                            columnNumber: 49
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/drivaq-web-app/app/driver/(protected)/faq/page.tsx",
                                                    lineNumber: 135,
                                                    columnNumber: 41
                                                }, this),
                                                isOpen && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "px-5 py-4 text-[#110028]/70 dark:text-gray-400 text-sm leading-relaxed whitespace-pre-line bg-gray-50/50 dark:bg-gray-800/20 rounded-b-xl mx-1 -mt-1 border-x border-b border-gray-100 dark:border-gray-800",
                                                    children: faq.answer
                                                }, void 0, false, {
                                                    fileName: "[project]/drivaq-web-app/app/driver/(protected)/faq/page.tsx",
                                                    lineNumber: 153,
                                                    columnNumber: 45
                                                }, this)
                                            ]
                                        }, key, true, {
                                            fileName: "[project]/drivaq-web-app/app/driver/(protected)/faq/page.tsx",
                                            lineNumber: 133,
                                            columnNumber: 37
                                        }, this);
                                    })
                                }, void 0, false, {
                                    fileName: "[project]/drivaq-web-app/app/driver/(protected)/faq/page.tsx",
                                    lineNumber: 127,
                                    columnNumber: 25
                                }, this)
                            ]
                        }, section.title, true, {
                            fileName: "[project]/drivaq-web-app/app/driver/(protected)/faq/page.tsx",
                            lineNumber: 124,
                            columnNumber: 21
                        }, this)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "pt-8 text-center text-gray-500 dark:text-gray-400 text-sm",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            children: [
                                "For further help, visit the ",
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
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
}),
];

//# sourceMappingURL=drivaq-web-app_app_driver_%28protected%29_faq_page_tsx_d57efcc0._.js.map