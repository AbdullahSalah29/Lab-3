function loggerMiddleware(req, res, next) {
 console.log(
    `Time: ${new Date().toISOString()} | Method: ${req.method} | URL: ${req.url}`
  ); 
   next();
}

module.exports = loggerMiddleware;