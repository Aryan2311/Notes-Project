import mongoose from "mongoose";
const schema = mongoose.Schema;

const notebooksSchema = new schema({
    title : {
        type: String,
        required: true
    },
    description:{
        type: String
    }
}, {timestamps: true});

export default mongoose.model("Notebooks", notebooksSchema);