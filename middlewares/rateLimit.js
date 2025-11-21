// set window and max requests
const WINDOW_MS =  30 * 1000; // 30 seconds
const MAX_REQUESTS = 10; // max requests per window

const hit = new Map();

const rateLimit = (req, res, next) =>{
        const ip = req.ip || req.connection.remoteAddress;
        const now = Date.now();
        const entry = hit.get(ip);

        if(!entry || entry.expiresAt <= now){
            // craate new entry with new window 
            hit.set(ip, {count:1, expiresAt: now + WINDOW_MS});
            return next();
        }
        if(entry.count < MAX_REQUESTS){
            // increase count and allow request
            entry.count +=1;
            return next();
        }

        // rate limit exceeded block request
        console.log(`Too many requests, please try again after ${Math.round((entry.expiresAt - now)/1000)}s.`);
        res.set('Retry-After', Math.ceil((entry.expiresAt - now) / 1000)); // header,  must be string 
        res.status(429).json({message: `Too many requests, please try again after ${Math.round((entry.expiresAt - now)/1000)}s.`});
}

// clean up expired entries every minute
setInterval(() => {
    
    for(const [ip, entry] of hit){
        const now = Date.now();
        if(entry.expiresAt <= now) hit.delete(ip);
    }
}, 60*1000);

module.exports = rateLimit;