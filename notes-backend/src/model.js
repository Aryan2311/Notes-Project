import mongoose from "mongoose";
const schema = mongoose.Schema;

const notesSchema = new schema({
    title : {
        type: String,
        required: true
    },
    content:{
        type: String,
        required: true
    },
    notebookId: {
        type: mongoose.Schema.Types.ObjectId,
        // ref: 'Notebooks',
        required: false,
        default: null
    }
}, {timestamps: true});

export default mongoose.model("Notes", notesSchema);