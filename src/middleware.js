export const logger = (req, res, next) => {
    console.log(`${req.method} ${req.url}`);
    next();
};

export const measureTime = (req, res, next) => {
    const start = Date.now();

    res.on("finish", () => {
        const duration = Date.now() - start;
        console.log(`⏱ ${req.method} ${req.url} - ${duration}ms`);
    });

    next();
};