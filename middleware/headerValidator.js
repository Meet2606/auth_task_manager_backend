import localizify from 'localizify';
import Validator from 'Validator';
import jwt from 'jsonwebtoken';
import GLOBALS from '../app-config/constants.js';
import CODES from '../app-config/status_code.js';
import en from '../languages/en.js';

const { default: local } = localizify;
const { t } = localizify;

// Public routes that do not require token authentication
const bypassPaths = [
    '/api/v1/auth/login',
    '/api/v1/auth/register',
];

const isPathBypassed = (fullPath) => {
    return bypassPaths.some((bp) => fullPath === bp);
};

const validateHeaderApiKey = (req, res, callback) => {
    try {
        const apiKey = req.headers['api-key'] || '';
        if (apiKey && apiKey === GLOBALS.API_KEY) {
            callback();
        } else if (!apiKey) {
            sendApiResponse(res, CODES.UNAUTHORIZED, t('rest_keywords_apikey_not_found'), null);
        } else {
            sendApiResponse(res, CODES.UNAUTHORIZED, t('rest_keywords_invalid_api_key'), null);
        }
    } catch (error) {
        sendApiResponse(res, CODES.UNAUTHORIZED, error.message, null);
    }
};

const extractHeaderLanguage = (req, res, callback) => {
    const language = req.headers['accept-language'] || 'en';
    req.language = language;
    local.add('en', en).setLocale('en');
    callback();
};

const validateHeaderToken = async (req, res, callback) => {
    try {
        const headerToken = req.headers.token || '';
        const fullPath = req.originalUrl.split('?')[0];

        if (isPathBypassed(fullPath)) {
            return callback();
        }

        if (!headerToken) {
            return sendApiResponse(res, CODES.UNAUTHORIZED, t('rest_keywords_token_not_found'), null);
        }

        jwt.verify(headerToken, GLOBALS.JWT_SECRET, (err, decoded) => {
            if (err) {
                if (err.name === 'TokenExpiredError') {
                    return sendApiResponse(res, CODES.UNAUTHORIZED, t('rest_keywords_token_expired'), null);
                }
                return sendApiResponse(res, CODES.UNAUTHORIZED, t('rest_keywords_tokeninvalid'), null);
            }
            req.user_id = decoded.user_id;
            callback();
        });
    } catch (error) {
        sendApiResponse(res, CODES.UNAUTHORIZED, error.message, null);
    }
};

const checkValidationRules = (request, rules) => {
    try {
        if (!rules) return { status: true };
        const v = Validator.make(request, rules);
        const validator = { status: true };
        if (v.fails()) {
            const errors = v.getErrors();
            validator.status = false;
            for (const key in errors) {
                validator.error = errors[key][0];
                break;
            }
        }
        return validator;
    } catch (error) {
        return { status: false, error: error.message };
    }
};

const sendApiResponse = (res, resCode, msgKey, resData) => {
    const responsejson = { code: resCode, message: msgKey };
    if (resData !== null) responsejson.data = resData;
    res.status(resCode).json(responsejson);
};

export default {
    validateHeaderApiKey,
    extractHeaderLanguage,
    validateHeaderToken,
    checkValidationRules,
    sendApiResponse,
};
