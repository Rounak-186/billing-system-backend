import mongoose, { Schema } from "mongoose";

const priceListSchema = new Schema({
    quantity: {
        type: Number,
        default: 1
    },
    price: {
        type: Number,
        default: 0
    }
}, { _id: false });

const productSchema = new Schema({
    title: {
        type: String,
        index: true,
        trim: true,
        required: true
    },
    searchKey: {
        type: String
    },
    createdBy: {
        type: Schema.Types.ObjectId,
        ref: "User",
        required: true
    },
    priceList: {
        type: [priceListSchema],
        default: []
    }
}, { timestamps: true });

export const Product = mongoose.model("Product", productSchema);