import mongoose from "mongoose";

const orderItemSchema = new mongoose.Schema({
  productId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Product",
    required: true,
  },
  name: { type: String, required: true },
  price: { type: Number, required: true },
  quantity: { type: Number, required: true, min: 1 },
  image: { type: String, default: "" },
});

const orderSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    items: [orderItemSchema],
    totalAmount: { type: Number, required: true },
    shippingAddress: {
      fullName: { type: String, required: true },
      address: { type: String, required: true },
      city: { type: String, required: true },
      zipCode: { type: String, required: true },
      phone: { type: String, required: true },
    },
    transactionId: { type: String, default: null },
    paymentMethod: {
      type: String,
      enum: ["COD", "easypaisa"],
      default: "COD",
    },
    status: {
      type: String,
      enum: [
        "Pending",
        "PaymentPending",
        "Processing",
        "Shipped",
        "Delivered",
        "Cancelled",
        "AwaitingPayment",
      ],
      default: "Pending",
    },
    transactionId: { type: String, default: null },
  },

  { timestamps: true },
);

export default mongoose.model("Order", orderSchema);
