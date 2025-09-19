import { clerkMiddleware, createRouteMatcher } from '@clerk/nextjs/server';


const isProtectedRoute= createRouteMatcher([
    "/dashboard(.*)",
    "/account(.*)",
    "/transaction(.*)"
]); 
// createRouteMatcher takes an array of route patterns (using regex-like matching) and returns a function.





export default clerkMiddleware( async(auth, req)=>{
    const {userId}= await auth();


//     Checks if no user is logged in (!userId) and if the request path matches any of the protected routes using the function created earlier.
// If both conditions are true, it means an unauthenticated user is trying to access a protected page.


    if(!userId && isProtectedRoute(req)){
        const {redirectToSignIn} = await auth();
         return redirectToSignIn();
    }
});



export const config = {
  matcher: [
    // Skip Next.js internals and all static files, unless found in search params
    '/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)',
    // Always run for API routes
    '/(api|trpc)(.*)',
  ],
};