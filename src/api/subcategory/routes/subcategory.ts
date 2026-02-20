
export default {
  routes: [
    {
      method: 'GET',
      path: '/subcategories',
      handler: 'subcategory.find',
      config: {
        policies: [],
        middlewares: [],
      },
    },
    {
      method: 'GET',
      path: '/subcategories/:id',
      handler: 'subcategory.findOne',
      config: {
        policies: [],
        middlewares: [],
      },
    },
    {
      method: 'POST',
      path: '/subcategories',
      handler: 'subcategory.create',
      config: {
        policies: [],
        middlewares: [],
      },
    },
    {
      method: 'PUT',
      path: '/subcategories/:id',
      handler: 'subcategory.update',
      config: {
        policies: [],
        middlewares: [],
      },
    },
    {
      method: 'DELETE',
      path: '/subcategories/:id',
      handler: 'subcategory.delete',
      config: {
        policies: [],
        middlewares: [],
      },
    },
  ],
};