//const mongoose = require("mongoose");
import mongoose from "mongoose";

const contactSchema = ({
    name: {type: String, required: true},
    email: {type: String, required: true},
    message: {type: String, required: true}
});
const ContactSchema = mongoose.model("Contact", contactSchema);
export default ContactSchema