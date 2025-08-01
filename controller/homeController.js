import Contacts from "../models/contacts.js"; // Ensure the .js extension is included

// Controller for root route
export const xyz = (req, res) => {
    console.log("controller");
    return res.send("<h1>hello chotu</h1>");
};

// Controller to add a contact
export const addContact = async (req, res) => {
    try {
        console.log("req data query", req?.query);

        const data = await Contacts.create(req.query);

        console.log("created:", data);
        return res.status(200).json({
            message: "Contact created successfully",
            contact: data
        });

    } catch (err) {
        console.error("not created", err);
        return res.status(400).json({
            message: "Failed to create contact",
            error: err.message
        });
    }
};
