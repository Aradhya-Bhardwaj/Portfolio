const mongoose = require('mongoose');
const dotenv = require('dotenv');

dotenv.config();

const contactSchema = new mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, required: true },
    message: { type: String, required: true },
    date: { type: Date, default: Date.now }
});

const Contact = mongoose.model('Contact', contactSchema);

mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/portfolio')
    .then(async () => {
        console.log('Connected to MongoDB');

        try {
            // Find the specific test contact we just created
            const contact = await Contact.findOne({ email: 'script@test.com' });

            if (contact) {
                console.log('VERIFICATION SUCCESS: Contact found in database:');
                console.log(contact);
            } else {
                console.error('VERIFICATION FAILED: Contact not found in database.');
            }
        } catch (err) {
            console.error('Error querying database:', err);
        } finally {
            mongoose.connection.close();
        }
    })
    .catch(err => console.error('Connection error:', err));
