module.exports=[18622,(e,t,r)=>{t.exports=e.x("next/dist/compiled/next-server/app-page-turbo.runtime.prod.js",()=>require("next/dist/compiled/next-server/app-page-turbo.runtime.prod.js"))},56704,(e,t,r)=>{t.exports=e.x("next/dist/server/app-render/work-async-storage.external.js",()=>require("next/dist/server/app-render/work-async-storage.external.js"))},32319,(e,t,r)=>{t.exports=e.x("next/dist/server/app-render/work-unit-async-storage.external.js",()=>require("next/dist/server/app-render/work-unit-async-storage.external.js"))},24725,(e,t,r)=>{t.exports=e.x("next/dist/server/app-render/after-task-async-storage.external.js",()=>require("next/dist/server/app-render/after-task-async-storage.external.js"))},24361,(e,t,r)=>{t.exports=e.x("util",()=>require("util"))},14747,(e,t,r)=>{t.exports=e.x("path",()=>require("path"))},70406,(e,t,r)=>{t.exports=e.x("next/dist/compiled/@opentelemetry/api",()=>require("next/dist/compiled/@opentelemetry/api"))},93695,(e,t,r)=>{t.exports=e.x("next/dist/shared/lib/no-fallback-error.external.js",()=>require("next/dist/shared/lib/no-fallback-error.external.js"))},26046,(e,t,r)=>{t.exports=e.x("mongoose",()=>require("mongoose"))},48188,e=>{"use strict";var t=e.i(26046);let r=new t.default.Schema({name:{type:String,required:!0},email:{type:String,unique:!0,required:!0},phone:{type:String,unique:!0},password:{type:String,required:!0},role:{type:String,enum:["admin","driver","customer"],default:"customer"},otp:{type:String},otpExpiry:{type:Date},location:{type:String,default:"Manchester, UK"},companyName:{type:String},status:{type:String,enum:["active","inactive","pending","suspended","rejected"],default:"pending"},declineReason:{type:String},isVerified:{type:Boolean,default:!1},profileImage:{type:String},documents:{driverLicense:{status:{type:String,enum:["pending","approved","rejected"],default:"pending"},declineReason:String,frontUrl:String,backUrl:String,expiryDate:Date},insurance:{status:{type:String,enum:["pending","approved","rejected"],default:"pending"},url:String,declineReason:String,expiryDate:Date},mot:{status:{type:String,enum:["pending","approved","rejected"],default:"pending"},url:String,declineReason:String,expiryDate:Date},v5c:{status:{type:String,enum:["pending","approved","rejected"],default:"pending"},url:String,declineReason:String,expiryDate:Date},proofOfAddress:{status:{type:String,enum:["pending","approved","rejected"],default:"pending"},url:String,declineReason:String,expiryDate:Date},rightToWork:{status:{type:String,enum:["pending","approved","rejected"],default:"pending"},url:String,declineReason:String,expiryDate:Date}},vehicleDetails:{carModel:String,regNumber:String,recoveryTruckType:String,weightCapacity:String,winchType:String,rampType:String,winchAvailability:String,recoveryVehicleType:String,vehicleType:String,sizeLimits:String,vehicleTypesCarried:String,coverageArea:String,coverageCoords:{lat:Number,lng:Number},status:{type:String,enum:["pending","approved","rejected"],default:"pending"}},isOnline:{type:Boolean,default:!1},currentSessionStart:{type:Date},onlineSessions:[{startTime:Date,endTime:Date,durationMinutes:Number}],contactDetails:{firstName:String,lastName:String,phoneNumber:String,email:String,countryCode:String},driverStats:{averageRating:{type:Number,default:0},totalReviews:{type:Number,default:0}},stripeCustomerId:{type:String},stripeSubscriptionId:{type:String},subscriptionStatus:{type:String,enum:["active","inactive","past_due","canceled","incomplete"],default:"inactive"},stripeConnectedAccountId:{type:String},notificationPreferences:{jobUpdates:{type:Boolean,default:!0},promotionalOffers:{type:Boolean,default:!0}},createdAt:{type:Date,default:Date.now}}),n=t.default.models.User||t.default.model("User",r,"users");e.s(["default",0,n])},54799,(e,t,r)=>{t.exports=e.x("crypto",()=>require("crypto"))},27699,(e,t,r)=>{t.exports=e.x("events",()=>require("events"))},21517,(e,t,r)=>{t.exports=e.x("http",()=>require("http"))},24836,(e,t,r)=>{t.exports=e.x("https",()=>require("https"))},33405,(e,t,r)=>{t.exports=e.x("child_process",()=>require("child_process"))},92509,(e,t,r)=>{t.exports=e.x("url",()=>require("url"))},22734,(e,t,r)=>{t.exports=e.x("fs",()=>require("fs"))},6461,(e,t,r)=>{t.exports=e.x("zlib",()=>require("zlib"))},88947,(e,t,r)=>{t.exports=e.x("stream",()=>require("stream"))},4446,(e,t,r)=>{t.exports=e.x("net",()=>require("net"))},46786,(e,t,r)=>{t.exports=e.x("os",()=>require("os"))},55004,(e,t,r)=>{t.exports=e.x("tls",()=>require("tls"))},87379,e=>{"use strict";var t=e.i(32707);let r=process.env.SMTP_USER||process.env.EMAIL_USER,n=process.env.SMTP_PASS||process.env.EMAIL_PASS,o=n?n.trim():void 0,a=process.env.SMTP_HOST||(r?.includes("gmail")?"smtp.gmail.com":"smtp.mailtrap.io"),i=process.env.SMTP_PORT||(r?.includes("gmail")?"465":"2525");console.log("--- Email Debug Info ---"),console.log("SMTP User:",r),console.log("SMTP Pass Length:",o?o.length:"undefined"),console.log("SMTP Host:",a),console.log("SMTP Port:",i),console.log("Env Source (User):",process.env.SMTP_USER?"SMTP_USER":"EMAIL_USER"),console.log("------------------------");let s=t.default.createTransport({host:a,port:parseInt(i),secure:"465"===i,auth:{user:r,pass:o}});async function p({to:e,subject:t,html:n,replyTo:o}){if(!r)return void console.log(`
[Mock Email] To: ${e}
Subject: ${t}
HTML Length: ${n.length}
(Configure EMAIL_USER & EMAIL_PASS or SMTP options to send real emails)
`);try{await s.sendMail({from:`"Drivaq Support" <${r}>`,to:e,replyTo:o,subject:t,html:n}),console.log(`[Email] Sent to ${e}: ${t}`)}catch(t){console.error(`[Email] Failed to send to ${e}:`,t)}}e.s(["EMAIL_TEMPLATES",0,{driverRegister:e=>`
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
    `},"sendEmail",()=>p])},19751,e=>{"use strict";var t=e.i(94936),r=e.i(30303),n=e.i(83388),o=e.i(90606),a=e.i(78627),i=e.i(3212),s=e.i(24398),p=e.i(81228),l=e.i(17800),d=e.i(506),u=e.i(86928),c=e.i(27389),g=e.i(99147),m=e.i(80342),f=e.i(95253),y=e.i(12351),v=e.i(93695);e.i(12443);var h=e.i(65897),x=e.i(63462),b=e.i(24430),S=e.i(48188),R=e.i(87379);async function w(e){try{await (0,b.default)();let{firstName:t,lastName:r,email:n,phoneNumber:o,countryCode:a,message:i}=await e.json();if(!n)return x.NextResponse.json({message:"Email is required"},{status:400});let s=await S.default.findOneAndUpdate({email:n},{$set:{contactDetails:{firstName:t,lastName:r,phoneNumber:o,email:n,countryCode:a}}},{new:!0,upsert:!1});if(!s)return x.NextResponse.json({message:"User not found"},{status:404});try{await (0,R.sendEmail)({to:"info@drivaq.com",replyTo:n,subject:`New Support Inquiry from ${t} ${r}`,html:R.EMAIL_TEMPLATES.supportEmail({firstName:t,lastName:r,phoneNumber:o,countryCode:a,contactEmail:n,loginEmail:n,message:i,source:"Customer App"})})}catch(e){console.error("Failed to send support email:",e)}return x.NextResponse.json({message:"Contact information updated and sent to support",contact:s.contactDetails},{status:200})}catch(e){return console.error("Error updating contact info:",e),x.NextResponse.json({message:e.message||"Internal Server Error"},{status:500})}}async function E(e){try{await (0,b.default)();let{searchParams:t}=new URL(e.url),r=t.get("email");if(r){let e=await S.default.findOne({email:r});if(e&&e.contactDetails)return x.NextResponse.json({contact:e.contactDetails},{status:200});if(e)return x.NextResponse.json({contact:{firstName:e.name?.split(" ")[0]||"",lastName:e.name?.split(" ")[1]||"",email:e.email,phoneNumber:e.phone||""}},{status:200});return x.NextResponse.json({message:"User not found"},{status:404})}return x.NextResponse.json({contacts:[]},{status:200})}catch(e){return console.error("Error fetching contact info:",e),x.NextResponse.json({message:"Failed to fetch contact info"},{status:500})}}e.s(["GET",()=>E,"POST",()=>w],85040);var D=e.i(85040);let T=new t.AppRouteRouteModule({definition:{kind:r.RouteKind.APP_ROUTE,page:"/api/customer/contact/route",pathname:"/api/customer/contact",filename:"route",bundlePath:""},distDir:".next",relativeProjectDir:"",resolvedPagePath:"[project]/drivaq-web-app/app/api/customer/contact/route.ts",nextConfigOutput:"",userland:D}),{workAsyncStorage:k,workUnitAsyncStorage:A,serverHooks:q}=T;function C(){return(0,n.patchFetch)({workAsyncStorage:k,workUnitAsyncStorage:A})}async function N(e,t,n){T.isDev&&(0,o.addRequestMeta)(e,"devRequestTimingInternalsEnd",process.hrtime.bigint());let x="/api/customer/contact/route";x=x.replace(/\/index$/,"")||"/";let b=await T.prepare(e,t,{srcPage:x,multiZoneDraftMode:!1});if(!b)return t.statusCode=400,t.end("Bad Request"),null==n.waitUntil||n.waitUntil.call(n,Promise.resolve()),null;let{buildId:S,params:R,nextConfig:w,parsedUrl:E,isDraftMode:D,prerenderManifest:k,routerServerContext:A,isOnDemandRevalidate:q,revalidateOnlyGenerated:C,resolvedPathname:N,clientReferenceManifest:P,serverActionsManifest:j}=b,$=(0,p.normalizeAppPath)(x),M=!!(k.dynamicRoutes[$]||k.routes[N]),_=async()=>((null==A?void 0:A.render404)?await A.render404(e,t,E,!1):t.end("This page could not be found"),null);if(M&&!D){let e=!!k.routes[N],t=k.dynamicRoutes[$];if(t&&!1===t.fallback&&!e){if(w.experimental.adapterPath)return await _();throw new v.NoFallbackError}}let I=null;!M||T.isDev||D||(I="/index"===(I=N)?"/":I);let U=!0===T.isDev||!M,O=M&&!U;j&&P&&(0,i.setReferenceManifestsSingleton)({page:x,clientReferenceManifest:P,serverActionsManifest:j,serverModuleMap:(0,s.createServerModuleMap)({serverActionsManifest:j})});let L=e.method||"GET",H=(0,a.getTracer)(),F=H.getActiveScopeSpan(),B={params:R,prerenderManifest:k,renderOpts:{experimental:{authInterrupts:!!w.experimental.authInterrupts},cacheComponents:!!w.cacheComponents,supportsDynamicResponse:U,incrementalCache:(0,o.getRequestMeta)(e,"incrementalCache"),cacheLifeProfiles:w.cacheLife,waitUntil:n.waitUntil,onClose:e=>{t.on("close",e)},onAfterTaskError:void 0,onInstrumentationRequestError:(t,r,n)=>T.onRequestError(e,t,n,A)},sharedContext:{buildId:S}},Y=new l.NodeNextRequest(e),K=new l.NodeNextResponse(t),V=d.NextRequestAdapter.fromNodeNextRequest(Y,(0,d.signalFromNodeResponse)(t));try{let i=async e=>T.handle(V,B).finally(()=>{if(!e)return;e.setAttributes({"http.status_code":t.statusCode,"next.rsc":!1});let r=H.getRootSpanAttributes();if(!r)return;if(r.get("next.span_type")!==u.BaseServerSpan.handleRequest)return void console.warn(`Unexpected root span type '${r.get("next.span_type")}'. Please report this Next.js issue https://github.com/vercel/next.js`);let n=r.get("next.route");if(n){let t=`${L} ${n}`;e.setAttributes({"next.route":n,"http.route":n,"next.span_name":t}),e.updateName(t)}else e.updateName(`${L} ${x}`)}),s=!!(0,o.getRequestMeta)(e,"minimalMode"),p=async o=>{var a,p;let l=async({previousCacheEntry:r})=>{try{if(!s&&q&&C&&!r)return t.statusCode=404,t.setHeader("x-nextjs-cache","REVALIDATED"),t.end("This page could not be found"),null;let a=await i(o);e.fetchMetrics=B.renderOpts.fetchMetrics;let p=B.renderOpts.pendingWaitUntil;p&&n.waitUntil&&(n.waitUntil(p),p=void 0);let l=B.renderOpts.collectedTags;if(!M)return await (0,g.sendResponse)(Y,K,a,B.renderOpts.pendingWaitUntil),null;{let e=await a.blob(),t=(0,m.toNodeOutgoingHttpHeaders)(a.headers);l&&(t[y.NEXT_CACHE_TAGS_HEADER]=l),!t["content-type"]&&e.type&&(t["content-type"]=e.type);let r=void 0!==B.renderOpts.collectedRevalidate&&!(B.renderOpts.collectedRevalidate>=y.INFINITE_CACHE)&&B.renderOpts.collectedRevalidate,n=void 0===B.renderOpts.collectedExpire||B.renderOpts.collectedExpire>=y.INFINITE_CACHE?void 0:B.renderOpts.collectedExpire;return{value:{kind:h.CachedRouteKind.APP_ROUTE,status:a.status,body:Buffer.from(await e.arrayBuffer()),headers:t},cacheControl:{revalidate:r,expire:n}}}}catch(t){throw(null==r?void 0:r.isStale)&&await T.onRequestError(e,t,{routerKind:"App Router",routePath:x,routeType:"route",revalidateReason:(0,c.getRevalidateReason)({isStaticGeneration:O,isOnDemandRevalidate:q})},A),t}},d=await T.handleResponse({req:e,nextConfig:w,cacheKey:I,routeKind:r.RouteKind.APP_ROUTE,isFallback:!1,prerenderManifest:k,isRoutePPREnabled:!1,isOnDemandRevalidate:q,revalidateOnlyGenerated:C,responseGenerator:l,waitUntil:n.waitUntil,isMinimalMode:s});if(!M)return null;if((null==d||null==(a=d.value)?void 0:a.kind)!==h.CachedRouteKind.APP_ROUTE)throw Object.defineProperty(Error(`Invariant: app-route received invalid cache entry ${null==d||null==(p=d.value)?void 0:p.kind}`),"__NEXT_ERROR_CODE",{value:"E701",enumerable:!1,configurable:!0});s||t.setHeader("x-nextjs-cache",q?"REVALIDATED":d.isMiss?"MISS":d.isStale?"STALE":"HIT"),D&&t.setHeader("Cache-Control","private, no-cache, no-store, max-age=0, must-revalidate");let u=(0,m.fromNodeOutgoingHttpHeaders)(d.value.headers);return s&&M||u.delete(y.NEXT_CACHE_TAGS_HEADER),!d.cacheControl||t.getHeader("Cache-Control")||u.get("Cache-Control")||u.set("Cache-Control",(0,f.getCacheControlHeader)(d.cacheControl)),await (0,g.sendResponse)(Y,K,new Response(d.value.body,{headers:u,status:d.value.status||200})),null};F?await p(F):await H.withPropagatedContext(e.headers,()=>H.trace(u.BaseServerSpan.handleRequest,{spanName:`${L} ${x}`,kind:a.SpanKind.SERVER,attributes:{"http.method":L,"http.target":e.url}},p))}catch(t){if(t instanceof v.NoFallbackError||await T.onRequestError(e,t,{routerKind:"App Router",routePath:$,routeType:"route",revalidateReason:(0,c.getRevalidateReason)({isStaticGeneration:O,isOnDemandRevalidate:q})}),M)throw t;return await (0,g.sendResponse)(Y,K,new Response(null,{status:500})),null}}e.s(["handler",()=>N,"patchFetch",()=>C,"routeModule",()=>T,"serverHooks",()=>q,"workAsyncStorage",()=>k,"workUnitAsyncStorage",()=>A],19751)}];

//# sourceMappingURL=%5Broot-of-the-server%5D__9fa27ef6._.js.map