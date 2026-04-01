import winston from 'winston';

const isDev = process.env.NODE_ENV !== "production";
const logDir = "logs";

const logger = winston.createLogger({
  level: 'info',
  format: winston.format.combine(
    winston.format.timestamp(),
    winston.format.errors({ stack: true }),
    winston.format.json()
  ),
  transports: [
    new winston.transports.File({ filename: `${logDir}/error.log`, level: 'error' }),
    new winston.transports.File({ filename: `${logDir}/combined.log` }),
  ],
});

if (isDev) {
  logger.add(new winston.transports.Console({
    format: winston.format.simple(),
  }));
}

export default logger;