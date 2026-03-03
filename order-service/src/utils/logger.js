module.exports = require("winston").createLogger({
  transports: [new (require("winston").transports.Console)()],
});
