import mongoose from "mongoose";

/**
 * Generates a sequential lab number in the format XXX-XXX-XXX.
 * Uses a MongoDB counter collection to ensure atomicity and avoid duplicates.
 * 
 * @returns {Promise<string>} - Formatted lab number (e.g., "000-000-001")
 * @throws {Error} - If database operations fail
 */
export const generateLabNumber = async () => {
  try {
    // 1. Atomic Operation: Find or create the counter document and increment the sequence
    const sequence = await mongoose.connection.db.collection('counters').findOneAndUpdate(
      { _id: 'labNumber' }, // Identifier for the lab number counter
      { $inc: { seq: 1 } }, // Increment the sequence by 1
      { 
        upsert: true, // Create the document if it doesn't exist
        returnDocument: 'after', // Return the updated document
        projection: { _id: 0, seq: 1 } // Only return the sequence value
      }
    );

    // 2. Validate Counter Document
    if (!sequence || !sequence.seq) {
      throw new Error("Failed to retrieve or initialize lab number sequence");
    }

    // 3. Convert the numeric sequence to the standardized format
    return formatLabNumber(sequence.seq);
  } catch (error) {
    // 4. Graceful Error Handling
    console.error('[Lab Number Generation Error]', error.message);
    throw new Error(
      error.message.includes("database connection") 
        ? "Database unavailable. Please try again later."
        : "Failed to generate lab number. Contact support."
    );
  }
};

/**
 * Formats a numeric sequence into the standardized XXX-XXX-XXX format.
 * Pads the number with leading zeros to ensure 9 digits before splitting.
 * 
 * @param {number} number - Raw sequence number (e.g., 1, 1000)
 * @returns {string} - Formatted lab number (e.g., "000-000-001")
 */
const formatLabNumber = (number) => {
  // Pad to 9 digits: 1 → "000000001", 1000 → "000001000"
  const padded = String(number).padStart(9, '0');
  
  // Split into XXX-XXX-XXX format
  return [
    padded.slice(0, 3), // First segment (e.g., "000")
    padded.slice(3, 6), // Second segment (e.g., "000")
    padded.slice(6, 9)  // Third segment (e.g., "001")
  ].join('-');
};