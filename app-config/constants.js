import dotenv from 'dotenv';

const environment = process.env.NODE_ENV;
console.log('environment: ', environment);
if (!environment) {
    throw new Error("Please select value environment");
}
dotenv.config({ path: `.env.${environment}` });

const GLOBALS = {
    APP_NAME: process.env.APP_NAME,
    API_KEY: process.env.API_KEY,
    BASE_URL: process.env.BASE_URL,
    PORT_BASE_URL: process.env.PORT_BASE_URL,
    BASE_URL_WITHOUT_API: process.env.BASE_URL_WITHOUT_API,
    PORT: process.env.PORT,
    DB_URL: process.env.DB_URL,
    JWT_SECRET: process.env.JWT_SECRET,
};

export default GLOBALS;
