//const Contact = require("../models/contact");
import ContactSchema from "../models/contact.js";

const userFeedback = async (req, res)=> {
    const {name, email, message} = req.body;
    try{
        // const userExists = await ContactSchema.findOne({email});
        // if (userExists) {
        //    return res.status(400).json("An account with this email already exists")
        // }

        const newContact = new ContactSchema({name, email, message});
        await newContact.save();
        res.status(200).json({message: "Your message has been received."})
    } catch(error) {
        res.status(500).json({message: "Something went wrong"})
    }
}
export default userFeedback

