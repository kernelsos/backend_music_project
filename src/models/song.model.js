const mongoose = require("mongoose");


const songSchema = new mongoose.Schema({
    uri: {
        type: String,
        required: true,
    },
    
    title: {
        type: String,
        required: true,
        trim: true,

    },

    artist: {
        type: String,
        required: true,
        trim: true,

    },

    uploadedBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true,
    },
},{ timestamps: true})


module.exports = mongoose.model("Song", songSchema)