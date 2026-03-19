module.exports=[18622,(e,t,r)=>{t.exports=e.x("next/dist/compiled/next-server/app-page-turbo.runtime.prod.js",()=>require("next/dist/compiled/next-server/app-page-turbo.runtime.prod.js"))},56704,(e,t,r)=>{t.exports=e.x("next/dist/server/app-render/work-async-storage.external.js",()=>require("next/dist/server/app-render/work-async-storage.external.js"))},32319,(e,t,r)=>{t.exports=e.x("next/dist/server/app-render/work-unit-async-storage.external.js",()=>require("next/dist/server/app-render/work-unit-async-storage.external.js"))},24725,(e,t,r)=>{t.exports=e.x("next/dist/server/app-render/after-task-async-storage.external.js",()=>require("next/dist/server/app-render/after-task-async-storage.external.js"))},24361,(e,t,r)=>{t.exports=e.x("util",()=>require("util"))},14747,(e,t,r)=>{t.exports=e.x("path",()=>require("path"))},70406,(e,t,r)=>{t.exports=e.x("next/dist/compiled/@opentelemetry/api",()=>require("next/dist/compiled/@opentelemetry/api"))},93695,(e,t,r)=>{t.exports=e.x("next/dist/shared/lib/no-fallback-error.external.js",()=>require("next/dist/shared/lib/no-fallback-error.external.js"))},26046,(e,t,r)=>{t.exports=e.x("mongoose",()=>require("mongoose"))},48188,e=>{"use strict";var t=e.i(26046);let r=new t.default.Schema({name:{type:String,required:!0},email:{type:String,unique:!0,required:!0},phone:{type:String,unique:!0},password:{type:String,required:!0},role:{type:String,enum:["admin","driver","customer"],default:"customer"},otp:{type:String},otpExpiry:{type:Date},location:{type:String,default:"Manchester, UK"},companyName:{type:String},status:{type:String,enum:["active","inactive","pending","suspended","rejected"],default:"pending"},declineReason:{type:String},isVerified:{type:Boolean,default:!1},profileImage:{type:String},documents:{driverLicense:{status:{type:String,enum:["pending","approved","rejected"],default:"pending"},declineReason:String,frontUrl:String,backUrl:String,expiryDate:Date},insurance:{status:{type:String,enum:["pending","approved","rejected"],default:"pending"},url:String,declineReason:String,expiryDate:Date},mot:{status:{type:String,enum:["pending","approved","rejected"],default:"pending"},url:String,declineReason:String,expiryDate:Date},v5c:{status:{type:String,enum:["pending","approved","rejected"],default:"pending"},url:String,declineReason:String,expiryDate:Date},proofOfAddress:{status:{type:String,enum:["pending","approved","rejected"],default:"pending"},url:String,declineReason:String,expiryDate:Date},rightToWork:{status:{type:String,enum:["pending","approved","rejected"],default:"pending"},url:String,declineReason:String,expiryDate:Date}},vehicleDetails:{carModel:String,regNumber:String,recoveryTruckType:String,weightCapacity:String,winchType:String,rampType:String,winchAvailability:String,recoveryVehicleType:String,vehicleType:String,sizeLimits:String,vehicleTypesCarried:String,coverageArea:String,coverageCoords:{lat:Number,lng:Number},status:{type:String,enum:["pending","approved","rejected"],default:"pending"}},isOnline:{type:Boolean,default:!1},currentSessionStart:{type:Date},onlineSessions:[{startTime:Date,endTime:Date,durationMinutes:Number}],contactDetails:{firstName:String,lastName:String,phoneNumber:String,email:String,countryCode:String},driverStats:{averageRating:{type:Number,default:0},totalReviews:{type:Number,default:0}},stripeCustomerId:{type:String},stripeSubscriptionId:{type:String},subscriptionStatus:{type:String,enum:["active","inactive","past_due","canceled","incomplete"],default:"inactive"},stripeConnectedAccountId:{type:String},notificationPreferences:{jobUpdates:{type:Boolean,default:!0},promotionalOffers:{type:Boolean,default:!0}},createdAt:{type:Date,default:Date.now}}),i=t.default.models.User||t.default.model("User",r,"users");e.s(["default",0,i])},27699,(e,t,r)=>{t.exports=e.x("events",()=>require("events"))},54799,(e,t,r)=>{t.exports=e.x("crypto",()=>require("crypto"))},21517,(e,t,r)=>{t.exports=e.x("http",()=>require("http"))},24836,(e,t,r)=>{t.exports=e.x("https",()=>require("https"))},33405,(e,t,r)=>{t.exports=e.x("child_process",()=>require("child_process"))},92509,(e,t,r)=>{t.exports=e.x("url",()=>require("url"))},22734,(e,t,r)=>{t.exports=e.x("fs",()=>require("fs"))},6461,(e,t,r)=>{t.exports=e.x("zlib",()=>require("zlib"))},88947,(e,t,r)=>{t.exports=e.x("stream",()=>require("stream"))},4446,(e,t,r)=>{t.exports=e.x("net",()=>require("net"))},46786,(e,t,r)=>{t.exports=e.x("os",()=>require("os"))},55004,(e,t,r)=>{t.exports=e.x("tls",()=>require("tls"))},39744,e=>{"use strict";var t=e.i(26046);let r=new t.Schema({title:{type:String,required:!0},message:{type:String,required:!0},recipientRole:{type:String,enum:["admin","driver","customer"]},recipientId:{type:t.default.Schema.Types.ObjectId,ref:"User"},type:{type:String,default:"system"},read:{type:Boolean,default:!1},metadata:{type:t.Schema.Types.Mixed},createdAt:{type:Date,default:Date.now}}),i=t.models.Notification||(0,t.model)("Notification",r);e.s(["default",0,i])},81404,e=>{"use strict";var t=e.i(27699);let r=Symbol.for("drivaq.notificationEmitter");if(!e.g[r]){let i=new t.EventEmitter;i.setMaxListeners(100),e.g[r]=i,console.log("[EventBus] Global Notification Emitter Initialized")}let i=e.g[r],n="notification";e.s(["NOTIFICATION_EVENT",0,n,"emitNotification",0,e=>{let t=e.toObject?e.toObject():e,r=t.title||"Notification",o=t.recipientId?.toString()||"unknown";console.log(`[EventBus] EMITTING: "${r}" for recipient: ${o}`),i.emit(n,t)},"notificationEmitter",0,i])},87379,e=>{"use strict";var t=e.i(32707);let r=process.env.SMTP_USER||process.env.EMAIL_USER,i=process.env.SMTP_PASS||process.env.EMAIL_PASS,n=i?i.trim():void 0,o=process.env.SMTP_HOST||(r?.includes("gmail")?"smtp.gmail.com":"smtp.mailtrap.io"),a=process.env.SMTP_PORT||(r?.includes("gmail")?"465":"2525");console.log("--- Email Debug Info ---"),console.log("SMTP User:",r),console.log("SMTP Pass Length:",n?n.length:"undefined"),console.log("SMTP Host:",o),console.log("SMTP Port:",a),console.log("Env Source (User):",process.env.SMTP_USER?"SMTP_USER":"EMAIL_USER"),console.log("------------------------");let s=t.default.createTransport({host:o,port:parseInt(a),secure:"465"===a,auth:{user:r,pass:n}});async function d({to:e,subject:t,html:i,replyTo:n}){if(!r)return void console.log(`
[Mock Email] To: ${e}
Subject: ${t}
HTML Length: ${i.length}
(Configure EMAIL_USER & EMAIL_PASS or SMTP options to send real emails)
`);try{await s.sendMail({from:`"Drivaq Support" <${r}>`,to:e,replyTo:n,subject:t,html:i}),console.log(`[Email] Sent to ${e}: ${t}`)}catch(t){console.error(`[Email] Failed to send to ${e}:`,t)}}e.s(["EMAIL_TEMPLATES",0,{driverRegister:e=>`
        <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto;">
        <h1 style="color: #110028;">Driver Registration Received</h1>

        <p>Hi ${e.name||"Driver"},</p>

        <p>
            Thank you for registering as a driver with <strong>Drivaq</strong>.
            Your account has been successfully created and is currently
            <strong>pending approval</strong> by our admin team.
        </p>

        <div style="background: #f4f4f4; padding: 15px; border-radius: 8px; margin: 20px 0;">
            <p><strong>Status:</strong> Pending Admin Approval</p>
        </div>

        <p>
            Once your account is reviewed and approved, you will receive another
            email notifying you that you can start accepting rides.
        </p>

        <p>
            If you have any questions or need to update your information, feel free
            to contact our support team.
        </p>
        </div>
    `,driverApprove:e=>`
        <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto;">
        <h1 style="color: #110028;">Driver Registration Approved</h1>

        <p>Hi ${e.name||"Driver"},</p>

        <p>
            Your driver registration has been approved by our admin team.
            You can now start accepting rides.
        </p>

        <div style="background: #f4f4f4; padding: 15px; border-radius: 8px; margin: 20px 0;">
            <p><strong>Status:</strong> Approved</p>
        </div>

        <p>
            If you have any questions or need to update your information, feel free
            to contact our support team.
        </p>
        </div>
    `,driverReject:e=>`
        <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto;">
        <h1 style="color: #110028;">Driver Registration Rejected</h1>

        <p>Hi ${e.name||"Driver"},</p>

        <p>
            Your driver registration has been rejected by our admin team.
        </p>

        <div style="background: #f4f4f4; padding: 15px; border-radius: 8px; margin: 20px 0;">
            <p><strong>Status:</strong> Rejected</p>
        </div>

        <p style="margin: 20px 0;">Reason: ${e.declineReason}</p>

        <p style="margin: 20px 0;">
            If you have any questions or need to update your information, feel free
            to contact our support team.
        </p>
        </div>
    `,jobConfirmation:e=>`
        <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto;">
            <h1 style="color: #110028;">Booking Confirmed</h1>
            <p>Hi ${e.customerName||"Customer"},</p>
            <p>Your vehicle recovery booking has been confirmed.</p>
            <div style="background: #f4f4f4; padding: 15px; border-radius: 8px; margin: 20px 0;">
                <p><strong>Job ID:</strong> ${e._id}</p>
                <p><strong>Pickup:</strong> ${e.pickupLocation}</p>
                <p><strong>Dropoff:</strong> ${e.dropoffLocation}</p>
                <p><strong>Vehicle:</strong> ${e.vehicleDetails?.make} ${e.vehicleDetails?.model} (${e.vehicleDetails?.registration})</p>
                <p><strong>Price:</strong> \xa3${e.price}</p>
            </div>
            <p>We are currently locating a nearby driver for you. You will receive another email once a driver is assigned.</p>
            <a href="https://drivaq.islpulse.com/customer/track/${e._id}" style="display: inline-block; background: #110028; color: white; padding: 10px 20px; text-decoration: none; border-radius: 5px;">Track Booking</a>
        </div>
    `,driverAssigned:(e,t)=>`
        <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto;">
            <h1 style="color: #110028;">Driver Assigned</h1>
            <p>Good news! A driver is on their way.</p>
            <div style="background: #e6f7ff; padding: 15px; border-radius: 8px; margin: 20px 0;">
                <p><strong>Driver:</strong> ${t}</p>
                <p><strong>Job ID:</strong> ${e._id}</p>
            </div>
            <p>You can track their live location here:</p>
            <a href="https://drivaq.islpulse.com/customer/track/${e._id}" style="display: inline-block; background: #5D7DF3; color: white; padding: 10px 20px; text-decoration: none; border-radius: 5px;">Track Driver</a>
        </div>
    `,jobCompleted:e=>`
        <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto;">
            <h1 style="color: #110028;">Job Completed & Receipt</h1>
            <p>Your recovery job has been successfully completed.</p>
            <div style="border: 1px solid #ddd; padding: 20px; border-radius: 8px; margin: 20px 0;">
                <h3 style="margin-top: 0;">Payment Receipt</h3>
                <p><strong>Total Paid:</strong> \xa3${e.price}</p>
                <hr>
                <p style="font-size: 0.9em; color: #666;">Service: Vehicle Recovery<br>Date: ${new Date().toLocaleDateString()}</p>
            </div>
            <p>Thank you for using Drivaq!</p>
        </div>
    `,jobCancelled:e=>`
        <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto;">
            <h1 style="color: #d32f2f;">Booking Cancelled</h1>
            <p>Your booking (ID: ${e._id}) has been cancelled.</p>
            <p>If you have already paid, a refund will be processed shortly (typically takes 5-10 business days).</p>
            <p>If you need to re-book, please visit our website.</p>
            <a href="https://drivaq.islpulse.com/customer/booking" style="display: inline-block; background: #110028; color: white; padding: 10px 20px; text-decoration: none; border-radius: 5px;">Book Again</a>
        </div>
    `,newJobAvailable:e=>`
        <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto;">
            <h1 style="color: #110028;">New Job Alert!</h1>
            <p>A new recovery job is available near you.</p>
            <div style="background: #e6f7ff; padding: 15px; border-radius: 8px; margin: 20px 0;">
                <p><strong>Pickup:</strong> ${e.pickup}</p>
                <p><strong>Vehicle:</strong> ${e.vehicleType}</p>
                <p><strong>Est. Earnings:</strong> \xa3${e.price}</p>
            </div>
            <p>Log in now to accept it before it's gone!</p>
            <a href="https://drivaq.islpulse.com/driver/active-jobs" style="display: inline-block; background: #5D7DF3; color: white; padding: 10px 20px; text-decoration: none; border-radius: 5px;">View Jobs</a>
        </div>
    `,jobCancelledDriver:e=>`
        <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto;">
            <h1 style="color: #d32f2f;">Job Cancelled</h1>
            <p>The job (ID: ${e._id}) you accepted has been cancelled by the customer.</p>
            <p>You may be eligible for a cancellation fee if you were already en route.</p>
            <p>Please check your dashboard for details.</p>
        </div>
    `,supportEmail:e=>`
        <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto;">
            <h1 style="color: #110028;">New Support Inquiry</h1>
            <p><strong>From:</strong> ${e.firstName} ${e.lastName}</p>
            <p><strong>Email:</strong> ${e.contactEmail}</p>
            <p><strong>Phone:</strong> ${e.countryCode} ${e.phoneNumber}</p>
            <p><strong>User Login Email:</strong> ${e.loginEmail}</p>
            
            <div style="background: #f9f9f9; padding: 15px; border-radius: 5px; margin-top: 20px; border: 1px solid #eee;">
                <h3 style="margin-top: 0; color: #333;">Query:</h3>
                <p style="white-space: pre-wrap; margin-bottom: 0; color: #555;">${e.message||"No message provided."}</p>
            </div>

            <hr style="margin-top: 20px; border: 0; border-top: 1px solid #ddd;">
            <p style="color: #888; font-size: 12px;">This inquiry was submitted via the <strong>${e.source||"App"}</strong>'s "Contact Support" form.</p>
        </div>
    `},"sendEmail",()=>d])},47122,e=>{"use strict";var t=e.i(94936),r=e.i(30303),i=e.i(83388),n=e.i(90606),o=e.i(78627),a=e.i(3212),s=e.i(24398),d=e.i(81228),p=e.i(17800),l=e.i(506),c=e.i(86928),u=e.i(27389),g=e.i(99147),m=e.i(80342),f=e.i(95253),v=e.i(12351),y=e.i(93695);e.i(12443);var h=e.i(65897),x=e.i(63462),b=e.i(24430),S=e.i(48188),R=e.i(39744),w=e.i(81404),E=e.i(87379);async function A(e,{params:t}){try{let{id:r}=await t,i=await e.json(),{status:n,declineReason:o,documentId:a,documentStatus:s}=i;await (0,b.default)();let d=await S.default.findById(r);if(!d)return x.NextResponse.json({message:"Driver not found"},{status:404});if(a&&s){let e=d.documents;e&&e[a]&&(e[a].status=s,"rejected"===s&&o?e[a].declineReason=o:"approved"===s&&(e[a].declineReason=void 0))}if("boolean"==typeof i.isVerified&&(d.isVerified=i.isVerified),n&&(d.status=n,void 0===i.isVerified?"active"===n?(d.isVerified=!0,d.declineReason=void 0,d.documents&&(["driverLicense","insurance","mot","v5c","proofOfAddress","rightToWork"].forEach(e=>{d.documents[e]&&(d.documents[e].status="approved",d.documents[e].declineReason=void 0)}),d.markModified("documents"))):"rejected"===n&&(d.isVerified=!1,o&&(d.declineReason=o)):"rejected"===n&&o&&(d.declineReason=o)),await d.save(),n)try{let e="",t="",r="";if("active"===n?(e="Account Approved!",t="Congratulations! Your driver account has been approved. You can now start accepting jobs.",r="account_approved"):"rejected"===n?(e="Account Verification Failed",t=`Unfortunately, your account verification was not successful. Reason: ${o||"Incomplete information"}`,r="account_rejected"):"suspended"===n&&(e="Account Suspended",t="Your account has been suspended. Please contact support for more information.",r="account_suspended"),e){let i=await R.default.create({title:e,message:t,recipientRole:"driver",recipientId:d._id,type:r,metadata:{status:n,declineReason:o}});(0,w.emitNotification)(i),console.log(`[Admin] Verification notification sent to driver: ${d.email} (${n})`)}}catch(e){console.error("[Admin] Failed to send verification notification:",e)}return"active"===n&&await (0,E.sendEmail)({to:d.email,subject:"Driver Account Approved",html:E.EMAIL_TEMPLATES.driverApprove(d)}),"rejected"===n&&await (0,E.sendEmail)({to:d.email,subject:"Driver Account Rejected",html:E.EMAIL_TEMPLATES.driverReject(d)}),x.NextResponse.json({message:"Driver updated successfully",user:d},{status:200})}catch(e){return console.error("Update Driver error:",e),x.NextResponse.json({message:"Internal server error"},{status:500})}}async function D(e,{params:t}){try{let{id:e}=await t;if(await (0,b.default)(),!await S.default.findByIdAndDelete(e))return x.NextResponse.json({message:"Driver not found"},{status:404});return x.NextResponse.json({message:"Driver deleted successfully"},{status:200})}catch(e){return console.error("Delete Driver error:",e),x.NextResponse.json({message:"Internal server error"},{status:500})}}e.s(["DELETE",()=>D,"PUT",()=>A],61205);var T=e.i(61205);let k=new t.AppRouteRouteModule({definition:{kind:r.RouteKind.APP_ROUTE,page:"/api/admin/drivers/[id]/route",pathname:"/api/admin/drivers/[id]",filename:"route",bundlePath:""},distDir:".next",relativeProjectDir:"",resolvedPagePath:"[project]/drivaq-web-app/app/api/admin/drivers/[id]/route.ts",nextConfigOutput:"",userland:T}),{workAsyncStorage:j,workUnitAsyncStorage:q,serverHooks:N}=k;function C(){return(0,i.patchFetch)({workAsyncStorage:j,workUnitAsyncStorage:q})}async function I(e,t,i){k.isDev&&(0,n.addRequestMeta)(e,"devRequestTimingInternalsEnd",process.hrtime.bigint());let x="/api/admin/drivers/[id]/route";x=x.replace(/\/index$/,"")||"/";let b=await k.prepare(e,t,{srcPage:x,multiZoneDraftMode:!1});if(!b)return t.statusCode=400,t.end("Bad Request"),null==i.waitUntil||i.waitUntil.call(i,Promise.resolve()),null;let{buildId:S,params:R,nextConfig:w,parsedUrl:E,isDraftMode:A,prerenderManifest:D,routerServerContext:T,isOnDemandRevalidate:j,revalidateOnlyGenerated:q,resolvedPathname:N,clientReferenceManifest:C,serverActionsManifest:I}=b,P=(0,d.normalizeAppPath)(x),$=!!(D.dynamicRoutes[P]||D.routes[N]),M=async()=>((null==T?void 0:T.render404)?await T.render404(e,t,E,!1):t.end("This page could not be found"),null);if($&&!A){let e=!!D.routes[N],t=D.dynamicRoutes[P];if(t&&!1===t.fallback&&!e){if(w.experimental.adapterPath)return await M();throw new y.NoFallbackError}}let _=null;!$||k.isDev||A||(_="/index"===(_=N)?"/":_);let U=!0===k.isDev||!$,O=$&&!U;I&&C&&(0,a.setReferenceManifestsSingleton)({page:x,clientReferenceManifest:C,serverActionsManifest:I,serverModuleMap:(0,s.createServerModuleMap)({serverActionsManifest:I})});let L=e.method||"GET",H=(0,o.getTracer)(),B=H.getActiveScopeSpan(),V={params:R,prerenderManifest:D,renderOpts:{experimental:{authInterrupts:!!w.experimental.authInterrupts},cacheComponents:!!w.cacheComponents,supportsDynamicResponse:U,incrementalCache:(0,n.getRequestMeta)(e,"incrementalCache"),cacheLifeProfiles:w.cacheLife,waitUntil:i.waitUntil,onClose:e=>{t.on("close",e)},onAfterTaskError:void 0,onInstrumentationRequestError:(t,r,i)=>k.onRequestError(e,t,i,T)},sharedContext:{buildId:S}},F=new p.NodeNextRequest(e),Y=new p.NodeNextResponse(t),K=l.NextRequestAdapter.fromNodeNextRequest(F,(0,l.signalFromNodeResponse)(t));try{let a=async e=>k.handle(K,V).finally(()=>{if(!e)return;e.setAttributes({"http.status_code":t.statusCode,"next.rsc":!1});let r=H.getRootSpanAttributes();if(!r)return;if(r.get("next.span_type")!==c.BaseServerSpan.handleRequest)return void console.warn(`Unexpected root span type '${r.get("next.span_type")}'. Please report this Next.js issue https://github.com/vercel/next.js`);let i=r.get("next.route");if(i){let t=`${L} ${i}`;e.setAttributes({"next.route":i,"http.route":i,"next.span_name":t}),e.updateName(t)}else e.updateName(`${L} ${x}`)}),s=!!(0,n.getRequestMeta)(e,"minimalMode"),d=async n=>{var o,d;let p=async({previousCacheEntry:r})=>{try{if(!s&&j&&q&&!r)return t.statusCode=404,t.setHeader("x-nextjs-cache","REVALIDATED"),t.end("This page could not be found"),null;let o=await a(n);e.fetchMetrics=V.renderOpts.fetchMetrics;let d=V.renderOpts.pendingWaitUntil;d&&i.waitUntil&&(i.waitUntil(d),d=void 0);let p=V.renderOpts.collectedTags;if(!$)return await (0,g.sendResponse)(F,Y,o,V.renderOpts.pendingWaitUntil),null;{let e=await o.blob(),t=(0,m.toNodeOutgoingHttpHeaders)(o.headers);p&&(t[v.NEXT_CACHE_TAGS_HEADER]=p),!t["content-type"]&&e.type&&(t["content-type"]=e.type);let r=void 0!==V.renderOpts.collectedRevalidate&&!(V.renderOpts.collectedRevalidate>=v.INFINITE_CACHE)&&V.renderOpts.collectedRevalidate,i=void 0===V.renderOpts.collectedExpire||V.renderOpts.collectedExpire>=v.INFINITE_CACHE?void 0:V.renderOpts.collectedExpire;return{value:{kind:h.CachedRouteKind.APP_ROUTE,status:o.status,body:Buffer.from(await e.arrayBuffer()),headers:t},cacheControl:{revalidate:r,expire:i}}}}catch(t){throw(null==r?void 0:r.isStale)&&await k.onRequestError(e,t,{routerKind:"App Router",routePath:x,routeType:"route",revalidateReason:(0,u.getRevalidateReason)({isStaticGeneration:O,isOnDemandRevalidate:j})},T),t}},l=await k.handleResponse({req:e,nextConfig:w,cacheKey:_,routeKind:r.RouteKind.APP_ROUTE,isFallback:!1,prerenderManifest:D,isRoutePPREnabled:!1,isOnDemandRevalidate:j,revalidateOnlyGenerated:q,responseGenerator:p,waitUntil:i.waitUntil,isMinimalMode:s});if(!$)return null;if((null==l||null==(o=l.value)?void 0:o.kind)!==h.CachedRouteKind.APP_ROUTE)throw Object.defineProperty(Error(`Invariant: app-route received invalid cache entry ${null==l||null==(d=l.value)?void 0:d.kind}`),"__NEXT_ERROR_CODE",{value:"E701",enumerable:!1,configurable:!0});s||t.setHeader("x-nextjs-cache",j?"REVALIDATED":l.isMiss?"MISS":l.isStale?"STALE":"HIT"),A&&t.setHeader("Cache-Control","private, no-cache, no-store, max-age=0, must-revalidate");let c=(0,m.fromNodeOutgoingHttpHeaders)(l.value.headers);return s&&$||c.delete(v.NEXT_CACHE_TAGS_HEADER),!l.cacheControl||t.getHeader("Cache-Control")||c.get("Cache-Control")||c.set("Cache-Control",(0,f.getCacheControlHeader)(l.cacheControl)),await (0,g.sendResponse)(F,Y,new Response(l.value.body,{headers:c,status:l.value.status||200})),null};B?await d(B):await H.withPropagatedContext(e.headers,()=>H.trace(c.BaseServerSpan.handleRequest,{spanName:`${L} ${x}`,kind:o.SpanKind.SERVER,attributes:{"http.method":L,"http.target":e.url}},d))}catch(t){if(t instanceof y.NoFallbackError||await k.onRequestError(e,t,{routerKind:"App Router",routePath:P,routeType:"route",revalidateReason:(0,u.getRevalidateReason)({isStaticGeneration:O,isOnDemandRevalidate:j})}),$)throw t;return await (0,g.sendResponse)(F,Y,new Response(null,{status:500})),null}}e.s(["handler",()=>I,"patchFetch",()=>C,"routeModule",()=>k,"serverHooks",()=>N,"workAsyncStorage",()=>j,"workUnitAsyncStorage",()=>q],47122)}];

//# sourceMappingURL=%5Broot-of-the-server%5D__cf02dec9._.js.map