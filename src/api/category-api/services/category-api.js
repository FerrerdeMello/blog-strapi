'use strict';

/**
 * category-api service
 */

const { createCoreService } = require('@strapi/strapi').factories;

module.exports = createCoreService('api::category-api.category-api');
