const { ServerConfig, Logger } = require('./config/index.js');
const express = require('express');
const app = express();
const routes = require('./routes'); // adjust path/name to your routes file

app.use(express.json());
app.use('/api', routes);

app.listen(ServerConfig.PORT, () => {
    Logger.info(`Server started on port ${ServerConfig.PORT}`, "root", {});
    console.log(`Server is running on port ${ServerConfig.PORT}`);
})