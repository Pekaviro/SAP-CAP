const cds = require('@sap/cds');

cds.on('bootstrap', (app) => {
    // Перехватываем ВСЕ запросы к RiskManagementService
    app.use('/service/RiskManagementService', (req, res, next) => {
        if (req.query && req.query.$skip !== undefined) {
            console.log('🔄 Удаляю $skip из запроса:', req.originalUrl);
            delete req.query.$skip;
        }
        next();
    });
});

module.exports = cds.server;