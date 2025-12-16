'use strict';

/**
 * post-api service
 */

const { createCoreService } = require('@strapi/strapi').factories;

module.exports = createCoreService('api::post-api.post-api');
