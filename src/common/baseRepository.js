import mongoose from "mongoose";

export const getRecords = async (modelName, filter = {}, options = {}) => {
  try {
    // Dynamically import the model based on modelName
    const dynamicImportModel = await import(`../models/${modelName}.js`).then(
      (module) => module.default
    );

    // Extract pagination and projection options
    const { page, limit, projection = {} } = options;
    // Extracting pagination and projection options from the options parameter
    let queryOptions = { projection };

    // Setting up basic query options including field projections
    // let usePagination = page && limit;
    // console.log("🚀 ~ getRecords ~ usePagination:", usePagination);

    // If pagination is enabled, calculate skip and limit for MongoDB query
    // if (usePagination) {
    //   const skip = (page - 1) * limit;
    //   queryOptions.skip = skip;
    //   queryOptions.limit = limit;
    // }

    // Query to find documents based on the filter and options
    const documents = await dynamicImportModel.find(
      filter,
      projection,
      queryOptions
    );

    // If no documents found, return empty result with pagination meta if applicable
    if (!documents || documents.length === 0) {
      return usePagination
        ? { data: [], total: 0, page, limit, totalPages: 0 }
        : [];
    }

    // If using pagination, get total document count for the given filter
    if (usePagination) {
      const total = await dynamicImportModel.countDocuments(filter);
      return {
        data: documents,
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
      };
    }

    // If not using pagination, return the fetched data directly
    return documents;
  } catch (error) {
    // If there's an error, throw a custom error object with relevant info
    throw {
      statusCode: error.statusCode || 500,
      message: error.message || "Error fetching records",
      details: error.details || error.message,
    };
  }
};
