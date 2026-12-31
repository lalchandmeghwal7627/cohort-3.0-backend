import 'dotenv/config';
import connectDb from './src/config/db.js';
import app from './src/app.js';



await connectDb();


const port = process.env.PORT;

app.listen(port, () => {
    console.log(`server is runing at http://localhost:${port}`);
});
