import express from "express";
const errorHandler = (res, req, err, next) => {
    console.error(err.stack);
    res.status(err.status || 500).json({
        status: "error",
        message: err.message || 'Internal server error',
    });
    next();

};

export default errorHandler;