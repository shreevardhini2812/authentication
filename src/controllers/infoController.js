
export const getInfo = (req, res) => {
    res.status(200).json({
        status: "success",
        message: "This is protected route",
        data: {
            info: "Some protected information",
            requestedby: req.user,
        },
    });
}