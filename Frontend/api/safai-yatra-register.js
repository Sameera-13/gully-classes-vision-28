export default async function handler(req, res) {
    if (req.method !== 'POST') {
        return res.status(405).json({ error: 'Method not allowed' });
    }

    try {
        const { full_name, email, phone, location, day, message } = req.body;

        if (!full_name || !email || !phone || !location) {
            return res.status(400).json({ error: "Required fields missing" });
        }

        // Optional: If you want to handle the database insertion here via server
        // This acts as a secondary path if the frontend's direct supabase insert is not used or fails
        console.log("Registration received on serverless function:", { full_name, email, location });
        
        // Return success as the frontend expects a JSON response
        return res.status(200).json({ 
            success: true, 
            message: "Registration received successfully",
            receivedData: { full_name, location, day }
        });
    } catch (error) {
        console.error("Error in registration function:", error);
        return res.status(500).json({ error: "Internal server error" });
    }
}
