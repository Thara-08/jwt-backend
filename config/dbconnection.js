const mongoose = require("mongoose");
async function dbConnection(){
    try{
       
        await mongoose.connect("mongodb+srv://tharani19082002_db_user:thara19@jwt.fr2t6y6.mongodb.net/?retryWrites=true&w=majority&appName=jwt",
             {
                ssl: true, 
                tlsAllowInvalidCertificates: false
            }
        );
        console.log("Database connected");        
    }catch(err){
        console.error(err);        
    }
}

module.exports = dbConnection;