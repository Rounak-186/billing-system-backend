import mongoose, { Schema } from "mongoose";

const billDetailsSchema = new Schema({
    name: {
        type: String,
        required: true
    },
    phone: {
        type: String,
        required: true
    },
    address: {
        type: String,
        required: true
    }
}, { _id: false });

const itemSchema = new Schema({
    productId: {
        type: Schema.Types.ObjectId,
        ref: "Product",
    },
    title: {
        type: "String",
        required: true
    },
    quantity: {
        type: Number,
        default: 0
    },
    price: {
        typr: Number,
        default: 0
    }

})

const billSchema = new Schema({
    billingDetails: {
        type: billDetailsSchema
    },
    items: {
        type: [itemSchema],
        default: []
    },
    Price: {
        totalPrice: {
            type: Number,
            default: 0
        },
        billingPrice: {
            type: Number,
            default: 0
        }
    },
    discount: {
        discountPercent: {
            type: Number,
            default: 0
        },
        discountAmount: {
            type: Number,
            default: 0
        }
    },
    billCopy: {
        type: String
    },
    createdBy: {
        type: Schema.Types.ObjectId,
        ref: "User"
    }
}, { timestamps: true });

export const Bill = mongoose.model("Bill", billingSchema);