const app = require("./app");

const config = {
    app: {
        port: 3000,
    },
};

app.listen(config.app.port, () => {
    console.log(`Server is running on port ${config.app.port}`);
});