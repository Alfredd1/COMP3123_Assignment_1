const dotenv = require('dotenv');
const connectDB = require('./db');

dotenv.config({ path: `./config.env` });

connectDB()
  .then(() => console.log(`MongoDB Connected successfully.`))
  .catch((err) => {
    console.error(`MongoDB connection failed: ${err.message}`);
    process.exit(1);
  });

const app = require('./app');

const port = process.env.PORT || 3000;
app.listen(port, () => {
  console.log(`App listening on port ${port}`);
});
