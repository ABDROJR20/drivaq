module.exports=[18622,(e,t,r)=>{t.exports=e.x("next/dist/compiled/next-server/app-page-turbo.runtime.prod.js",()=>require("next/dist/compiled/next-server/app-page-turbo.runtime.prod.js"))},56704,(e,t,r)=>{t.exports=e.x("next/dist/server/app-render/work-async-storage.external.js",()=>require("next/dist/server/app-render/work-async-storage.external.js"))},32319,(e,t,r)=>{t.exports=e.x("next/dist/server/app-render/work-unit-async-storage.external.js",()=>require("next/dist/server/app-render/work-unit-async-storage.external.js"))},24725,(e,t,r)=>{t.exports=e.x("next/dist/server/app-render/after-task-async-storage.external.js",()=>require("next/dist/server/app-render/after-task-async-storage.external.js"))},24361,(e,t,r)=>{t.exports=e.x("util",()=>require("util"))},14747,(e,t,r)=>{t.exports=e.x("path",()=>require("path"))},70406,(e,t,r)=>{t.exports=e.x("next/dist/compiled/@opentelemetry/api",()=>require("next/dist/compiled/@opentelemetry/api"))},93695,(e,t,r)=>{t.exports=e.x("next/dist/shared/lib/no-fallback-error.external.js",()=>require("next/dist/shared/lib/no-fallback-error.external.js"))},26046,(e,t,r)=>{t.exports=e.x("mongoose",()=>require("mongoose"))},48188,e=>{"use strict";var t=e.i(26046);let r=new t.default.Schema({name:{type:String,required:!0},email:{type:String,unique:!0,required:!0},phone:{type:String,unique:!0},password:{type:String,required:!0},role:{type:String,enum:["admin","driver","customer"],default:"customer"},otp:{type:String},otpExpiry:{type:Date},location:{type:String,default:"Manchester, UK"},companyName:{type:String},status:{type:String,enum:["active","inactive","pending","suspended","rejected"],default:"pending"},declineReason:{type:String},isVerified:{type:Boolean,default:!1},profileImage:{type:String},documents:{driverLicense:{status:{type:String,enum:["pending","approved","rejected"],default:"pending"},declineReason:String,frontUrl:String,backUrl:String,expiryDate:Date},insurance:{status:{type:String,enum:["pending","approved","rejected"],default:"pending"},url:String,declineReason:String,expiryDate:Date},mot:{status:{type:String,enum:["pending","approved","rejected"],default:"pending"},url:String,declineReason:String,expiryDate:Date},v5c:{status:{type:String,enum:["pending","approved","rejected"],default:"pending"},url:String,declineReason:String,expiryDate:Date},proofOfAddress:{status:{type:String,enum:["pending","approved","rejected"],default:"pending"},url:String,declineReason:String,expiryDate:Date},rightToWork:{status:{type:String,enum:["pending","approved","rejected"],default:"pending"},url:String,declineReason:String,expiryDate:Date}},vehicleDetails:{carModel:String,regNumber:String,recoveryTruckType:String,weightCapacity:String,winchType:String,rampType:String,winchAvailability:String,recoveryVehicleType:String,vehicleType:String,sizeLimits:String,vehicleTypesCarried:String,coverageArea:String,coverageCoords:{lat:Number,lng:Number},status:{type:String,enum:["pending","approved","rejected"],default:"pending"}},isOnline:{type:Boolean,default:!1},currentSessionStart:{type:Date},onlineSessions:[{startTime:Date,endTime:Date,durationMinutes:Number}],contactDetails:{firstName:String,lastName:String,phoneNumber:String,email:String,countryCode:String},driverStats:{averageRating:{type:Number,default:0},totalReviews:{type:Number,default:0}},stripeCustomerId:{type:String},stripeSubscriptionId:{type:String},subscriptionStatus:{type:String,enum:["active","inactive","past_due","canceled","incomplete"],default:"inactive"},stripeConnectedAccountId:{type:String},notificationPreferences:{jobUpdates:{type:Boolean,default:!0},promotionalOffers:{type:Boolean,default:!0}},createdAt:{type:Date,default:Date.now}}),i=t.default.models.User||t.default.model("User",r,"users");e.s(["default",0,i])},27699,(e,t,r)=>{t.exports=e.x("events",()=>require("events"))},54799,(e,t,r)=>{t.exports=e.x("crypto",()=>require("crypto"))},21517,(e,t,r)=>{t.exports=e.x("http",()=>require("http"))},24836,(e,t,r)=>{t.exports=e.x("https",()=>require("https"))},33405,(e,t,r)=>{t.exports=e.x("child_process",()=>require("child_process"))},92509,(e,t,r)=>{t.exports=e.x("url",()=>require("url"))},22734,(e,t,r)=>{t.exports=e.x("fs",()=>require("fs"))},6461,(e,t,r)=>{t.exports=e.x("zlib",()=>require("zlib"))},88947,(e,t,r)=>{t.exports=e.x("stream",()=>require("stream"))},4446,(e,t,r)=>{t.exports=e.x("net",()=>require("net"))},46786,(e,t,r)=>{t.exports=e.x("os",()=>require("os"))},55004,(e,t,r)=>{t.exports=e.x("tls",()=>require("tls"))},87379,e=>{"use strict";var t=e.i(32707);let r=process.env.SMTP_USER||process.env.EMAIL_USER,i=process.env.SMTP_PASS||process.env.EMAIL_PASS,n=i?i.trim():void 0,a=process.env.SMTP_HOST||(r?.includes("gmail")?"smtp.gmail.com":"smtp.mailtrap.io"),o=process.env.SMTP_PORT||(r?.includes("gmail")?"465":"2525");console.log("--- Email Debug Info ---"),console.log("SMTP User:",r),console.log("SMTP Pass Length:",n?n.length:"undefined"),console.log("SMTP Host:",a),console.log("SMTP Port:",o),console.log("Env Source (User):",process.env.SMTP_USER?"SMTP_USER":"EMAIL_USER"),console.log("------------------------");let s=t.default.createTransport({host:a,port:parseInt(o),secure:"465"===o,auth:{user:r,pass:n}});async function p({to:e,subject:t,html:i,replyTo:n}){if(!r)return void console.log(`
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
    `},"sendEmail",()=>p])},69727,e=>{"use strict";var t=e.i(94936),r=e.i(30303),i=e.i(83388),n=e.i(90606),a=e.i(78627),o=e.i(3212),s=e.i(24398),p=e.i(81228),d=e.i(17800),l=e.i(506),u=e.i(86928),c=e.i(27389),g=e.i(99147),m=e.i(80342),v=e.i(95253),y=e.i(12351),f=e.i(93695);e.i(12443);var h=e.i(65897),x=e.i(63462),b=e.i(24430),S=e.i(48188),R=e.i(63188),w=e.i(87379);async function E(e){try{await (0,b.default)();let{name:t,lastName:r,email:i,phone:n,password:a,role:o}=await e.json();if(!t||!i||!a||!n||!o)return x.NextResponse.json({message:"Missing required fields"},{status:400});if(!["driver","customer"].includes(o))return x.NextResponse.json({message:"Invalid role"},{status:400});if(await S.default.findOne({$or:[{email:i},{phone:n}]}))return x.NextResponse.json({message:"User already exists with this email or phone"},{status:409});let s=await R.default.hash(a,10),p=r?`${t} ${r}`:t,d=await S.default.create({name:p,email:i,phone:n,password:s,role:o});return"driver"===o&&await (0,w.sendEmail)({to:i,subject:"Driver Registration Received",html:w.EMAIL_TEMPLATES.driverRegister(d)}),x.NextResponse.json({message:"Account created successfully",success:!0,userId:d._id,role:d.role},{status:201})}catch(e){return console.error("Signup error:",e),x.NextResponse.json({message:"Internal server error",error:e.message},{status:500})}}e.s(["POST",()=>E],86615);var D=e.i(86615);let T=new t.AppRouteRouteModule({definition:{kind:r.RouteKind.APP_ROUTE,page:"/api/auth/signup/route",pathname:"/api/auth/signup",filename:"route",bundlePath:""},distDir:".next",relativeProjectDir:"",resolvedPagePath:"[project]/drivaq-web-app/app/api/auth/signup/route.ts",nextConfigOutput:"",userland:D}),{workAsyncStorage:k,workUnitAsyncStorage:A,serverHooks:q}=T;function C(){return(0,i.patchFetch)({workAsyncStorage:k,workUnitAsyncStorage:A})}async function P(e,t,i){T.isDev&&(0,n.addRequestMeta)(e,"devRequestTimingInternalsEnd",process.hrtime.bigint());let x="/api/auth/signup/route";x=x.replace(/\/index$/,"")||"/";let b=await T.prepare(e,t,{srcPage:x,multiZoneDraftMode:!1});if(!b)return t.statusCode=400,t.end("Bad Request"),null==i.waitUntil||i.waitUntil.call(i,Promise.resolve()),null;let{buildId:S,params:R,nextConfig:w,parsedUrl:E,isDraftMode:D,prerenderManifest:k,routerServerContext:A,isOnDemandRevalidate:q,revalidateOnlyGenerated:C,resolvedPathname:P,clientReferenceManifest:$,serverActionsManifest:j}=b,N=(0,p.normalizeAppPath)(x),M=!!(k.dynamicRoutes[N]||k.routes[P]),_=async()=>((null==A?void 0:A.render404)?await A.render404(e,t,E,!1):t.end("This page could not be found"),null);if(M&&!D){let e=!!k.routes[P],t=k.dynamicRoutes[N];if(t&&!1===t.fallback&&!e){if(w.experimental.adapterPath)return await _();throw new f.NoFallbackError}}let I=null;!M||T.isDev||D||(I="/index"===(I=P)?"/":I);let U=!0===T.isDev||!M,O=M&&!U;j&&$&&(0,o.setReferenceManifestsSingleton)({page:x,clientReferenceManifest:$,serverActionsManifest:j,serverModuleMap:(0,s.createServerModuleMap)({serverActionsManifest:j})});let H=e.method||"GET",L=(0,a.getTracer)(),B=L.getActiveScopeSpan(),F={params:R,prerenderManifest:k,renderOpts:{experimental:{authInterrupts:!!w.experimental.authInterrupts},cacheComponents:!!w.cacheComponents,supportsDynamicResponse:U,incrementalCache:(0,n.getRequestMeta)(e,"incrementalCache"),cacheLifeProfiles:w.cacheLife,waitUntil:i.waitUntil,onClose:e=>{t.on("close",e)},onAfterTaskError:void 0,onInstrumentationRequestError:(t,r,i)=>T.onRequestError(e,t,i,A)},sharedContext:{buildId:S}},Y=new d.NodeNextRequest(e),K=new d.NodeNextResponse(t),V=l.NextRequestAdapter.fromNodeNextRequest(Y,(0,l.signalFromNodeResponse)(t));try{let o=async e=>T.handle(V,F).finally(()=>{if(!e)return;e.setAttributes({"http.status_code":t.statusCode,"next.rsc":!1});let r=L.getRootSpanAttributes();if(!r)return;if(r.get("next.span_type")!==u.BaseServerSpan.handleRequest)return void console.warn(`Unexpected root span type '${r.get("next.span_type")}'. Please report this Next.js issue https://github.com/vercel/next.js`);let i=r.get("next.route");if(i){let t=`${H} ${i}`;e.setAttributes({"next.route":i,"http.route":i,"next.span_name":t}),e.updateName(t)}else e.updateName(`${H} ${x}`)}),s=!!(0,n.getRequestMeta)(e,"minimalMode"),p=async n=>{var a,p;let d=async({previousCacheEntry:r})=>{try{if(!s&&q&&C&&!r)return t.statusCode=404,t.setHeader("x-nextjs-cache","REVALIDATED"),t.end("This page could not be found"),null;let a=await o(n);e.fetchMetrics=F.renderOpts.fetchMetrics;let p=F.renderOpts.pendingWaitUntil;p&&i.waitUntil&&(i.waitUntil(p),p=void 0);let d=F.renderOpts.collectedTags;if(!M)return await (0,g.sendResponse)(Y,K,a,F.renderOpts.pendingWaitUntil),null;{let e=await a.blob(),t=(0,m.toNodeOutgoingHttpHeaders)(a.headers);d&&(t[y.NEXT_CACHE_TAGS_HEADER]=d),!t["content-type"]&&e.type&&(t["content-type"]=e.type);let r=void 0!==F.renderOpts.collectedRevalidate&&!(F.renderOpts.collectedRevalidate>=y.INFINITE_CACHE)&&F.renderOpts.collectedRevalidate,i=void 0===F.renderOpts.collectedExpire||F.renderOpts.collectedExpire>=y.INFINITE_CACHE?void 0:F.renderOpts.collectedExpire;return{value:{kind:h.CachedRouteKind.APP_ROUTE,status:a.status,body:Buffer.from(await e.arrayBuffer()),headers:t},cacheControl:{revalidate:r,expire:i}}}}catch(t){throw(null==r?void 0:r.isStale)&&await T.onRequestError(e,t,{routerKind:"App Router",routePath:x,routeType:"route",revalidateReason:(0,c.getRevalidateReason)({isStaticGeneration:O,isOnDemandRevalidate:q})},A),t}},l=await T.handleResponse({req:e,nextConfig:w,cacheKey:I,routeKind:r.RouteKind.APP_ROUTE,isFallback:!1,prerenderManifest:k,isRoutePPREnabled:!1,isOnDemandRevalidate:q,revalidateOnlyGenerated:C,responseGenerator:d,waitUntil:i.waitUntil,isMinimalMode:s});if(!M)return null;if((null==l||null==(a=l.value)?void 0:a.kind)!==h.CachedRouteKind.APP_ROUTE)throw Object.defineProperty(Error(`Invariant: app-route received invalid cache entry ${null==l||null==(p=l.value)?void 0:p.kind}`),"__NEXT_ERROR_CODE",{value:"E701",enumerable:!1,configurable:!0});s||t.setHeader("x-nextjs-cache",q?"REVALIDATED":l.isMiss?"MISS":l.isStale?"STALE":"HIT"),D&&t.setHeader("Cache-Control","private, no-cache, no-store, max-age=0, must-revalidate");let u=(0,m.fromNodeOutgoingHttpHeaders)(l.value.headers);return s&&M||u.delete(y.NEXT_CACHE_TAGS_HEADER),!l.cacheControl||t.getHeader("Cache-Control")||u.get("Cache-Control")||u.set("Cache-Control",(0,v.getCacheControlHeader)(l.cacheControl)),await (0,g.sendResponse)(Y,K,new Response(l.value.body,{headers:u,status:l.value.status||200})),null};B?await p(B):await L.withPropagatedContext(e.headers,()=>L.trace(u.BaseServerSpan.handleRequest,{spanName:`${H} ${x}`,kind:a.SpanKind.SERVER,attributes:{"http.method":H,"http.target":e.url}},p))}catch(t){if(t instanceof f.NoFallbackError||await T.onRequestError(e,t,{routerKind:"App Router",routePath:N,routeType:"route",revalidateReason:(0,c.getRevalidateReason)({isStaticGeneration:O,isOnDemandRevalidate:q})}),M)throw t;return await (0,g.sendResponse)(Y,K,new Response(null,{status:500})),null}}e.s(["handler",()=>P,"patchFetch",()=>C,"routeModule",()=>T,"serverHooks",()=>q,"workAsyncStorage",()=>k,"workUnitAsyncStorage",()=>A],69727)}];

//# sourceMappingURL=%5Broot-of-the-server%5D__cf1c9dd3._.js.map