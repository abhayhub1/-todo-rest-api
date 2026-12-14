
const errorHandler = (err, req, res, next) => {

    console.error(err);

    // Validation errors
    if (
        err.name === "ValidationError" ||
        err.name === "CastError" ||
        err.code === 11000
    ) {
        return res.status(400).json({
            success: false,
            message: "Request validation failed"
        });
    }

    // Unexpected server errors
    res.status(500).json({
        success: false,
        message: "Internal Server Error"
    });
};

module.exports = errorHandler;
