const mongoose = require('mongoose');
const Property = require('./models/Property');
require('dotenv').config({ path: './.env' });

async function seed() {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log("Connected to MongoDB for seeding.");

        const properties = await Property.find();
        let i = 0;
        
        // Let's scatter them around New York City
        // NYC roughly 40.7128° N, -74.0060° E
        
        for (let prop of properties) {
            if (!prop.lat || !prop.lng) {
                // random offset roughly within 10km
                const latOffset = (Math.random() - 0.5) * 0.1;
                const lngOffset = (Math.random() - 0.5) * 0.1;
                
                prop.lat = 40.7128 + latOffset;
                prop.lng = -74.0060 + lngOffset;
                
                // assign a random rating if not present
                if (!prop.rating) {
                    prop.rating = (Math.random() * (5 - 3.5) + 3.5).toFixed(2);
                }
                
                await prop.save();
                i++;
            }
        }
        
        console.log(`Updated ${i} properties with map coordinates.`);
        process.exit(0);
    } catch (e) {
        console.error("Error seeding properties:", e);
        process.exit(1);
    }
}

seed();
