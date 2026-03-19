(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/drivaq-web-app/lib/dateUtils.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "formatDateToUK",
    ()=>formatDateToUK,
    "formatTimeTo12Hour",
    ()=>formatTimeTo12Hour
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_type_of$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/drivaq-web-app/node_modules/@swc/helpers/esm/_type_of.js [app-client] (ecmascript)");
;
function formatDateToUK(dateString) {
    if (!dateString) return "";
    var date = new Date(dateString);
    if (isNaN(date.getTime())) return "";
    var day = String(date.getDate()).padStart(2, '0');
    var month = String(date.getMonth() + 1).padStart(2, '0');
    var year = date.getFullYear();
    return "".concat(day, "/").concat(month, "/").concat(year);
}
function formatTimeTo12Hour(dateString) {
    if (!dateString) return "";
    var date = new Date(dateString);
    if (isNaN(date.getTime())) return "";
    return date.toLocaleTimeString([], {
        hour: 'numeric',
        minute: '2-digit',
        hour12: true
    });
}
if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_type_of$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(globalThis.$RefreshHelpers$) === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/drivaq-web-app/app/driver/(protected)/chat/page.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>DriverChatPage
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_async_to_generator$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/drivaq-web-app/node_modules/@swc/helpers/esm/_async_to_generator.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_object_spread$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/drivaq-web-app/node_modules/@swc/helpers/esm/_object_spread.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_object_spread_props$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/drivaq-web-app/node_modules/@swc/helpers/esm/_object_spread_props.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_sliced_to_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/drivaq-web-app/node_modules/@swc/helpers/esm/_sliced_to_array.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_to_consumable_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/drivaq-web-app/node_modules/@swc/helpers/esm/_to_consumable_array.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_type_of$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/drivaq-web-app/node_modules/@swc/helpers/esm/_type_of.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$tslib$2f$tslib$2e$es6$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$5f$_generator__as__$5f3e$__ = __turbopack_context__.i("[project]/drivaq-web-app/node_modules/tslib/tslib.es6.mjs [app-client] (ecmascript) <export __generator as _>");
var __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/drivaq-web-app/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/drivaq-web-app/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$components$2f$UserContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/drivaq-web-app/components/UserContext.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$fa$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/drivaq-web-app/node_modules/react-icons/fa/index.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$bs$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/drivaq-web-app/node_modules/react-icons/bs/index.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$components$2f$NotificationProvider$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/drivaq-web-app/components/NotificationProvider.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$lib$2f$dateUtils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/drivaq-web-app/lib/dateUtils.ts [app-client] (ecmascript)");
;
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
;
;
function DriverChatPage() {
    var _this = this;
    _s();
    var user = (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$components$2f$UserContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useUser"])().user;
    var _useNotifications = (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$components$2f$NotificationProvider$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useNotifications"])(), socket = _useNotifications.socket, refreshChatUnreadCount = _useNotifications.refreshChatUnreadCount;
    // State
    var _useState = (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_sliced_to_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])([]), 2), conversations = _useState[0], setConversations = _useState[1];
    var _useState1 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_sliced_to_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null), 2), selectedJob = _useState1[0], setSelectedJob = _useState1[1];
    var _useState2 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_sliced_to_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])([]), 2), messages = _useState2[0], setMessages = _useState2[1];
    var _useState3 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_sliced_to_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(""), 2), text = _useState3[0], setText = _useState3[1];
    var _useState4 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_sliced_to_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(true), 2), loading = _useState4[0], setLoading = _useState4[1];
    // const [socket, setSocket] = useState<any>(null); // Shared socket
    var messagesEndRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    // Listen for incoming messages via Notification channel (Chat)
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "DriverChatPage.useEffect": function() {
            if (!socket) return;
            var handleRealTimeMessage = {
                "DriverChatPage.useEffect.handleRealTimeMessage": function(notif) {
                    var _notif_metadata;
                    if (notif.type === 'chat_message' && ((_notif_metadata = notif.metadata) === null || _notif_metadata === void 0 ? void 0 : _notif_metadata.message)) {
                        var newMessage = notif.metadata.message;
                        setMessages({
                            "DriverChatPage.useEffect.handleRealTimeMessage": function(prev) {
                                // Check duplicate
                                if (prev.some({
                                    "DriverChatPage.useEffect.handleRealTimeMessage": function(m) {
                                        return m._id === newMessage._id;
                                    }
                                }["DriverChatPage.useEffect.handleRealTimeMessage"])) return prev;
                                // If focused on the job, add it.
                                // Note: For multi-conversation view, we might also want to update the conversation list to show latest msg preview
                                // For now, updating the message list if focused is key.
                                if (selectedJob && newMessage.jobId === selectedJob._id) {
                                    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_to_consumable_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(prev).concat([
                                        newMessage
                                    ]);
                                }
                                return prev;
                            }
                        }["DriverChatPage.useEffect.handleRealTimeMessage"]);
                        // If we receive a message for the CURRENTLY selected job, we should mark it as read immediately?
                        // Or let the user interaction (click/fetch) handle it?
                        // If the user is staring at the chat, it should probably clear the badge.
                        if (selectedJob && newMessage.jobId === selectedJob._id) {
                        // We could optimistically decrement unread count or just call refresh
                        // But calling refresh API on every msg might be heavy. 
                        // Let's assume fetching handles "marking read", and here we just view.
                        }
                    }
                }
            }["DriverChatPage.useEffect.handleRealTimeMessage"];
            socket.on('notification', handleRealTimeMessage);
            return ({
                "DriverChatPage.useEffect": function() {
                    socket.off('notification', handleRealTimeMessage);
                }
            })["DriverChatPage.useEffect"];
        }
    }["DriverChatPage.useEffect"], [
        socket,
        selectedJob
    ]);
    // Join Room when Job Selected
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "DriverChatPage.useEffect": function() {
            if (socket && (selectedJob === null || selectedJob === void 0 ? void 0 : selectedJob._id)) {
                socket.emit("join_room", selectedJob._id);
                // Also fetch history
                fetchMessages();
            }
        }
    }["DriverChatPage.useEffect"], [
        selectedJob === null || selectedJob === void 0 ? void 0 : selectedJob._id,
        socket
    ]);
    // Fetch All Conversations (Sorted by Latest Message)
    var fetchConversations = function() {
        return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_async_to_generator$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(function() {
            var res, data, sortedJobs, error;
            return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$tslib$2f$tslib$2e$es6$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$5f$_generator__as__$5f3e$__["_"])(this, function(_state) {
                switch(_state.label){
                    case 0:
                        if (!user || !user.email) return [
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
                            fetch("/api/chat/conversations?email=".concat(user.email, "&role=driver"))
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
                        sortedJobs = data.jobs || [];
                        setConversations(sortedJobs);
                        // Auto-select first job if none selected
                        if (!selectedJob && sortedJobs.length > 0) {
                            setSelectedJob(sortedJobs[0]);
                        }
                        _state.label = 4;
                    case 4:
                        return [
                            3,
                            7
                        ];
                    case 5:
                        error = _state.sent();
                        console.error("Error fetching conversations:", error);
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
            });
        })();
    };
    // Fetch Messages for Selected Job
    var fetchMessages = function() {
        return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_async_to_generator$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(function() {
            var res, data, error;
            return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$tslib$2f$tslib$2e$es6$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$5f$_generator__as__$5f3e$__["_"])(this, function(_state) {
                switch(_state.label){
                    case 0:
                        if (!selectedJob || !selectedJob._id) return [
                            2
                        ];
                        _state.label = 1;
                    case 1:
                        _state.trys.push([
                            1,
                            5,
                            ,
                            6
                        ]);
                        return [
                            4,
                            fetch("/api/chat?jobId=".concat(selectedJob._id, "&userEmail=").concat(user === null || user === void 0 ? void 0 : user.email))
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
                        setMessages(data.messages || []);
                        refreshChatUnreadCount(); // Refresh the count when messages are loaded (read)
                        _state.label = 4;
                    case 4:
                        return [
                            3,
                            6
                        ];
                    case 5:
                        error = _state.sent();
                        console.error("Error fetching messages:", error);
                        return [
                            3,
                            6
                        ];
                    case 6:
                        return [
                            2
                        ];
                }
            });
        })();
    };
    // Initial Load
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "DriverChatPage.useEffect": function() {
            fetchConversations();
        }
    }["DriverChatPage.useEffect"], [
        user === null || user === void 0 ? void 0 : user.email
    ]);
    // Auto-scroll
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "DriverChatPage.useEffect": function() {
            var _messagesEndRef_current;
            (_messagesEndRef_current = messagesEndRef.current) === null || _messagesEndRef_current === void 0 ? void 0 : _messagesEndRef_current.scrollIntoView({
                behavior: "smooth"
            });
        }
    }["DriverChatPage.useEffect"], [
        messages
    ]);
    var handleSend = function() {
        return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_async_to_generator$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(function() {
            var payload, tempMsg, res, data, savedMessage, error;
            return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$tslib$2f$tslib$2e$es6$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$5f$_generator__as__$5f3e$__["_"])(this, function(_state) {
                switch(_state.label){
                    case 0:
                        if (!text.trim() || !selectedJob) return [
                            2
                        ];
                        // Double check status client side
                        if (selectedJob.status === 'COMPLETED' || selectedJob.status === 'CANCELLED') return [
                            2
                        ];
                        payload = {
                            jobId: selectedJob._id,
                            senderEmail: user === null || user === void 0 ? void 0 : user.email,
                            senderRole: 'driver',
                            text: text.trim()
                        };
                        _state.label = 1;
                    case 1:
                        _state.trys.push([
                            1,
                            5,
                            ,
                            6
                        ]);
                        // Optimistic update
                        tempMsg = (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_object_spread_props$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_object_spread$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])({}, payload), {
                            createdAt: new Date().toISOString(),
                            _id: "temp-" + Date.now()
                        });
                        setMessages(function(prev) {
                            return (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_to_consumable_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(prev).concat([
                                tempMsg
                            ]);
                        });
                        setText("");
                        return [
                            4,
                            fetch('/api/chat', {
                                method: 'POST',
                                headers: {
                                    'Content-Type': 'application/json'
                                },
                                body: JSON.stringify(payload)
                            })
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
                        savedMessage = data.data; // The real message from DB
                        // Emit to others via Socket
                        if (socket) {
                            socket.emit("send_message", savedMessage, selectedJob._id);
                        }
                        // Replace temp message with real one
                        setMessages(function(prev) {
                            return prev.map(function(m) {
                                return m._id === tempMsg._id ? savedMessage : m;
                            });
                        });
                        _state.label = 4;
                    case 4:
                        return [
                            3,
                            6
                        ];
                    case 5:
                        error = _state.sent();
                        console.error("Failed to send message", error);
                        return [
                            3,
                            6
                        ];
                    case 6:
                        return [
                            2
                        ];
                }
            });
        })();
    };
    var isJobActive = function(status) {
        return [
            'ACCEPTED',
            'IN_PROGRESS',
            'ARRIVED'
        ].includes(status);
    };
    if (loading) return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "flex flex-col items-center justify-center p-8 min-h-[400px]",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "w-12 h-12 border-4 border-[#5D7DF3] border-t-transparent rounded-full animate-spin mb-4"
            }, void 0, false, {
                fileName: "[project]/drivaq-web-app/app/driver/(protected)/chat/page.tsx",
                lineNumber: 167,
                columnNumber: 13
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "text-[#110028] dark:text-white font-medium",
                children: "Loading conversations..."
            }, void 0, false, {
                fileName: "[project]/drivaq-web-app/app/driver/(protected)/chat/page.tsx",
                lineNumber: 168,
                columnNumber: 13
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/drivaq-web-app/app/driver/(protected)/chat/page.tsx",
        lineNumber: 166,
        columnNumber: 9
    }, this);
    if (conversations.length === 0) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "flex flex-col items-center justify-center p-8 bg-white dark:bg-[#1a1a1a] rounded-3xl border border-gray-100 dark:border-gray-800 shadow-sm text-center min-h-[400px]",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "w-16 h-16 bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center text-3xl mb-4 text-gray-400",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$bs$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["BsChatDots"], {}, void 0, false, {
                        fileName: "[project]/drivaq-web-app/app/driver/(protected)/chat/page.tsx",
                        lineNumber: 176,
                        columnNumber: 21
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/drivaq-web-app/app/driver/(protected)/chat/page.tsx",
                    lineNumber: 175,
                    columnNumber: 17
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                    className: "text-2xl font-bold text-[#110028] dark:text-white mb-2",
                    children: "No Conversations"
                }, void 0, false, {
                    fileName: "[project]/drivaq-web-app/app/driver/(protected)/chat/page.tsx",
                    lineNumber: 178,
                    columnNumber: 17
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                    className: "text-gray-500 dark:text-gray-400",
                    children: "You don't have any chat history yet."
                }, void 0, false, {
                    fileName: "[project]/drivaq-web-app/app/driver/(protected)/chat/page.tsx",
                    lineNumber: 179,
                    columnNumber: 17
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/drivaq-web-app/app/driver/(protected)/chat/page.tsx",
            lineNumber: 174,
            columnNumber: 13
        }, this);
    }
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "flex h-[calc(100vh-120px)] bg-white dark:bg-[#111111] rounded-3xl border border-[#110028] dark:border-gray-800 shadow-sm overflow-hidden",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "".concat(selectedJob ? 'hidden lg:flex' : 'flex', " flex-col w-full lg:w-80 border-r border-gray-100 dark:border-gray-800 bg-gray-50/50 dark:bg-[#1a1a1a]/50"),
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "p-4 border-b border-gray-100 dark:border-gray-800 bg-white dark:bg-[#1a1a1a]",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                            className: "font-bold text-[#110028] dark:text-white text-lg",
                            children: "Messages"
                        }, void 0, false, {
                            fileName: "[project]/drivaq-web-app/app/driver/(protected)/chat/page.tsx",
                            lineNumber: 190,
                            columnNumber: 21
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/drivaq-web-app/app/driver/(protected)/chat/page.tsx",
                        lineNumber: 189,
                        columnNumber: 17
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex-1 overflow-y-auto",
                        children: conversations.map(function(job) {
                            var active = isJobActive(job.status);
                            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                onClick: function() {
                                    return setSelectedJob(job);
                                },
                                className: "p-4 border-b border-gray-100 dark:border-gray-800 cursor-pointer hover:bg-white dark:hover:bg-gray-800 transition-colors ".concat((selectedJob === null || selectedJob === void 0 ? void 0 : selectedJob._id) === job._id ? 'bg-white dark:bg-gray-800 border-l-4 border-l-[#5D7DF3]' : 'border-l-4 border-l-transparent'),
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "flex justify-between items-start mb-1",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "text-xs font-bold px-2 py-0.5 rounded-full ".concat(active ? 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400' : 'bg-gray-200 dark:bg-gray-700 text-gray-600 dark:text-gray-400'),
                                                children: active ? 'Active' : job.status
                                            }, void 0, false, {
                                                fileName: "[project]/drivaq-web-app/app/driver/(protected)/chat/page.tsx",
                                                lineNumber: 202,
                                                columnNumber: 37
                                            }, _this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "text-[10px] text-gray-400",
                                                children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$lib$2f$dateUtils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["formatDateToUK"])(job.createdAt)
                                            }, void 0, false, {
                                                fileName: "[project]/drivaq-web-app/app/driver/(protected)/chat/page.tsx",
                                                lineNumber: 205,
                                                columnNumber: 37
                                            }, _this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/drivaq-web-app/app/driver/(protected)/chat/page.tsx",
                                        lineNumber: 201,
                                        columnNumber: 33
                                    }, _this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                        className: "font-bold text-[#110028] dark:text-white text-sm mb-0.5 max-w-[140px] truncate",
                                        children: job.displayName || job.customerName || "Customer"
                                    }, void 0, false, {
                                        fileName: "[project]/drivaq-web-app/app/driver/(protected)/chat/page.tsx",
                                        lineNumber: 209,
                                        columnNumber: 33
                                    }, _this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "text-xs text-gray-500 dark:text-gray-400 truncate",
                                        children: [
                                            job.pickup,
                                            " • ",
                                            job.vehicleType
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/drivaq-web-app/app/driver/(protected)/chat/page.tsx",
                                        lineNumber: 210,
                                        columnNumber: 33
                                    }, _this)
                                ]
                            }, job._id, true, {
                                fileName: "[project]/drivaq-web-app/app/driver/(protected)/chat/page.tsx",
                                lineNumber: 196,
                                columnNumber: 29
                            }, _this);
                        })
                    }, void 0, false, {
                        fileName: "[project]/drivaq-web-app/app/driver/(protected)/chat/page.tsx",
                        lineNumber: 192,
                        columnNumber: 17
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/drivaq-web-app/app/driver/(protected)/chat/page.tsx",
                lineNumber: 188,
                columnNumber: 13
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "".concat(!selectedJob ? 'hidden lg:flex' : 'flex', " flex-1 flex-col bg-white dark:bg-[#111111] relative"),
                children: selectedJob ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "p-4 border-b border-gray-100 dark:border-gray-800 bg-[#EBEFFF] dark:bg-indigo-900/20 flex items-center justify-between",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "flex items-center gap-3",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                            onClick: function() {
                                                return setSelectedJob(null);
                                            },
                                            className: "lg:hidden bg-white dark:bg-gray-800 p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-600 dark:text-gray-300 shadow-sm",
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$fa$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["FaArrowLeft"], {
                                                className: "text-sm"
                                            }, void 0, false, {
                                                fileName: "[project]/drivaq-web-app/app/driver/(protected)/chat/page.tsx",
                                                lineNumber: 228,
                                                columnNumber: 37
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/drivaq-web-app/app/driver/(protected)/chat/page.tsx",
                                            lineNumber: 224,
                                            columnNumber: 33
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                                    className: "font-bold text-[#110028] dark:text-white text-lg",
                                                    children: selectedJob.displayName || selectedJob.customerName || "Customer"
                                                }, void 0, false, {
                                                    fileName: "[project]/drivaq-web-app/app/driver/(protected)/chat/page.tsx",
                                                    lineNumber: 231,
                                                    columnNumber: 37
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                    className: "text-xs text-gray-500 dark:text-gray-400",
                                                    children: isJobActive(selectedJob.status) ? 'Active Job' : 'Job Completed'
                                                }, void 0, false, {
                                                    fileName: "[project]/drivaq-web-app/app/driver/(protected)/chat/page.tsx",
                                                    lineNumber: 232,
                                                    columnNumber: 37
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/drivaq-web-app/app/driver/(protected)/chat/page.tsx",
                                            lineNumber: 230,
                                            columnNumber: 33
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/drivaq-web-app/app/driver/(protected)/chat/page.tsx",
                                    lineNumber: 223,
                                    columnNumber: 29
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "bg-white/50 dark:bg-gray-800/50 px-3 py-1 rounded-lg",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "text-xs font-bold ".concat(isJobActive(selectedJob.status) ? 'text-green-600' : 'text-gray-500'),
                                        children: selectedJob.status
                                    }, void 0, false, {
                                        fileName: "[project]/drivaq-web-app/app/driver/(protected)/chat/page.tsx",
                                        lineNumber: 238,
                                        columnNumber: 33
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/drivaq-web-app/app/driver/(protected)/chat/page.tsx",
                                    lineNumber: 237,
                                    columnNumber: 29
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/drivaq-web-app/app/driver/(protected)/chat/page.tsx",
                            lineNumber: 222,
                            columnNumber: 25
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50 dark:bg-[#0a0a0a]",
                            children: [
                                messages.length === 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "flex flex-col items-center justify-center h-full text-gray-400",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$bs$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["BsChatDots"], {
                                            className: "text-4xl mb-2 opacity-50"
                                        }, void 0, false, {
                                            fileName: "[project]/drivaq-web-app/app/driver/(protected)/chat/page.tsx",
                                            lineNumber: 248,
                                            columnNumber: 37
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            className: "text-sm",
                                            children: "No messages yet."
                                        }, void 0, false, {
                                            fileName: "[project]/drivaq-web-app/app/driver/(protected)/chat/page.tsx",
                                            lineNumber: 249,
                                            columnNumber: 37
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/drivaq-web-app/app/driver/(protected)/chat/page.tsx",
                                    lineNumber: 247,
                                    columnNumber: 33
                                }, this),
                                messages.map(function(msg, idx) {
                                    var isMe = msg.senderRole === 'driver';
                                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "flex ".concat(isMe ? 'justify-end' : 'justify-start'),
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "max-w-[75%] p-3 rounded-2xl text-sm shadow-sm ".concat(isMe ? 'bg-[#5D7DF3] text-white rounded-tr-none' : 'bg-white dark:bg-[#1a1a1a] border border-gray-200 dark:border-gray-800 text-gray-800 dark:text-gray-100 rounded-tl-none'),
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                    children: msg.text
                                                }, void 0, false, {
                                                    fileName: "[project]/drivaq-web-app/app/driver/(protected)/chat/page.tsx",
                                                    lineNumber: 261,
                                                    columnNumber: 45
                                                }, _this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "text-[10px] block mt-1 text-right ".concat(isMe ? 'text-blue-100' : 'text-gray-400'),
                                                    children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$lib$2f$dateUtils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["formatTimeTo12Hour"])(msg.createdAt)
                                                }, void 0, false, {
                                                    fileName: "[project]/drivaq-web-app/app/driver/(protected)/chat/page.tsx",
                                                    lineNumber: 262,
                                                    columnNumber: 45
                                                }, _this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/drivaq-web-app/app/driver/(protected)/chat/page.tsx",
                                            lineNumber: 257,
                                            columnNumber: 41
                                        }, _this)
                                    }, idx, false, {
                                        fileName: "[project]/drivaq-web-app/app/driver/(protected)/chat/page.tsx",
                                        lineNumber: 256,
                                        columnNumber: 37
                                    }, _this);
                                }),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    ref: messagesEndRef
                                }, void 0, false, {
                                    fileName: "[project]/drivaq-web-app/app/driver/(protected)/chat/page.tsx",
                                    lineNumber: 269,
                                    columnNumber: 29
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/drivaq-web-app/app/driver/(protected)/chat/page.tsx",
                            lineNumber: 245,
                            columnNumber: 25
                        }, this),
                        isJobActive(selectedJob.status) ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "p-4 bg-white dark:bg-[#111111] border-t border-gray-100 dark:border-gray-800 flex gap-2",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                    type: "text",
                                    value: text,
                                    onChange: function(e) {
                                        return setText(e.target.value);
                                    },
                                    onKeyDown: function(e) {
                                        return e.key === 'Enter' && handleSend();
                                    },
                                    placeholder: "Type a message...",
                                    className: "flex-1 bg-[#F3F4F6] dark:bg-gray-800/50 text-black dark:text-white rounded-full px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500/20 text-sm"
                                }, void 0, false, {
                                    fileName: "[project]/drivaq-web-app/app/driver/(protected)/chat/page.tsx",
                                    lineNumber: 275,
                                    columnNumber: 33
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    onClick: handleSend,
                                    disabled: !text.trim(),
                                    className: "w-12 h-12 bg-[#110028] dark:bg-white text-white dark:text-[#110028] rounded-full flex items-center justify-center hover:bg-black dark:hover:bg-gray-200 transition-colors disabled:opacity-50",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$fa$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["FaPaperPlane"], {
                                        className: "text-sm"
                                    }, void 0, false, {
                                        fileName: "[project]/drivaq-web-app/app/driver/(protected)/chat/page.tsx",
                                        lineNumber: 288,
                                        columnNumber: 37
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/drivaq-web-app/app/driver/(protected)/chat/page.tsx",
                                    lineNumber: 283,
                                    columnNumber: 33
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/drivaq-web-app/app/driver/(protected)/chat/page.tsx",
                            lineNumber: 274,
                            columnNumber: 29
                        }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "p-4 bg-gray-50 dark:bg-gray-900 border-t border-gray-100 dark:border-gray-800 text-center text-gray-500 dark:text-gray-400 text-sm font-medium",
                            children: "Job completed. Chat closed."
                        }, void 0, false, {
                            fileName: "[project]/drivaq-web-app/app/driver/(protected)/chat/page.tsx",
                            lineNumber: 292,
                            columnNumber: 29
                        }, this)
                    ]
                }, void 0, true) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "hidden lg:flex flex-col items-center justify-center h-full text-gray-400",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$react$2d$icons$2f$bs$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["BsChatDots"], {
                            className: "text-6xl mb-4 opacity-20"
                        }, void 0, false, {
                            fileName: "[project]/drivaq-web-app/app/driver/(protected)/chat/page.tsx",
                            lineNumber: 299,
                            columnNumber: 25
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "font-medium",
                            children: "Select a conversation to start chatting"
                        }, void 0, false, {
                            fileName: "[project]/drivaq-web-app/app/driver/(protected)/chat/page.tsx",
                            lineNumber: 300,
                            columnNumber: 25
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/drivaq-web-app/app/driver/(protected)/chat/page.tsx",
                    lineNumber: 298,
                    columnNumber: 21
                }, this)
            }, void 0, false, {
                fileName: "[project]/drivaq-web-app/app/driver/(protected)/chat/page.tsx",
                lineNumber: 218,
                columnNumber: 13
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/drivaq-web-app/app/driver/(protected)/chat/page.tsx",
        lineNumber: 185,
        columnNumber: 9
    }, this);
}
_s(DriverChatPage, "PHk031TvBjgY3wpXdDoQK36vr7w=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$components$2f$UserContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useUser"],
        __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$components$2f$NotificationProvider$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useNotifications"]
    ];
});
_c = DriverChatPage;
var _c;
__turbopack_context__.k.register(_c, "DriverChatPage");
if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$drivaq$2d$web$2d$app$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_type_of$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(globalThis.$RefreshHelpers$) === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
]);

//# sourceMappingURL=drivaq-web-app_998c840c._.js.map