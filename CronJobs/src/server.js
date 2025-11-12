const app = require("./app");
require("./config/cron"); // CRON Job import here

const PORT = 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
