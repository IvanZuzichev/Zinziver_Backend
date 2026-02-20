import { factories } from '@strapi/strapi';

export default factories.createCoreController('api::subcategory.subcategory', ({ strapi }) => ({
  async findOne(ctx) {
    try {
      const { id } = ctx.params;
      
      if (/^\d+$/.test(id)) {
        const results = await strapi.entityService.findMany('api::subcategory.subcategory', {
          filters: { id: parseInt(id) },
          populate: ctx.query.populate || '*',
        });

        if (!results || results.length === 0) {
          return ctx.notFound('Subcategory not found');
        }

        const sanitizedResults = await this.sanitizeOutput(results[0], ctx);
        return this.transformResponse(sanitizedResults);
      } else {
        return await super.findOne(ctx);
      }
    } catch (error) {
      ctx.throw(500, error);
    }
  },

  async update(ctx) {
    try {
      const { id } = ctx.params;
      
      if (/^\d+$/.test(id)) {
        const results = await strapi.entityService.findMany('api::subcategory.subcategory', {
          filters: { id: parseInt(id) },
        });

        if (!results || results.length === 0) {
          return ctx.notFound('Subcategory not found');
        }

        const documentId = results[0].documentId;
        ctx.params.id = documentId;
      }
      
      return await super.update(ctx);
    } catch (error) {
      ctx.throw(500, error);
    }
  },

  async delete(ctx) {
    try {
      const { id } = ctx.params;
      
      if (/^\d+$/.test(id)) {
        const results = await strapi.entityService.findMany('api::subcategory.subcategory', {
          filters: { id: parseInt(id) },
        });

        if (!results || results.length === 0) {
          return ctx.notFound('Subcategory not found');
        }

        const documentId = results[0].documentId;
        ctx.params.id = documentId;
      }
      
      return await super.delete(ctx);
    } catch (error) {
      ctx.throw(500, error);
    }
  }
}));