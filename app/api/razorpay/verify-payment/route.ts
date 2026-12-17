import { NextResponse } from "next/server";
import Razorpay from "razorpay";
import crypto from "crypto";

const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID!,
  key_secret: process.env.RAZORPAY_KEY_SECRET!,
});

const PLAN_PRICES: Record<string, number> = {
  "Landing Page": 599900,
  "MVP Sprint": 4999900,
};

export async function POST(request: Request) {
  try {
    const { razorpay_order_id, razorpay_payment_id, razorpay_signature } =
      await request.json();

    // Validate request
    if (
      typeof razorpay_order_id !== "string" ||
      typeof razorpay_payment_id !== "string" ||
      typeof razorpay_signature !== "string" ||
      !razorpay_order_id ||
      !razorpay_payment_id ||
      !/^[a-f0-9]{64}$/i.test(razorpay_signature)
    ) {
      return NextResponse.json(
        {
          success: false,
          message: "Invalid payment verification details",
        },
        { status: 400 },
      );
    }

    const secret = process.env.RAZORPAY_KEY_SECRET;

    if (!secret) {
      return NextResponse.json(
        {
          success: false,
          message: "Razorpay configuration missing",
        },
        { status: 500 },
      );
    }

    // 1. Verify payment signature
    const expectedSignature = crypto
      .createHmac("sha256", secret)
      .update(`${razorpay_order_id}|${razorpay_payment_id}`)
      .digest("hex");

    const expectedBuffer = Buffer.from(expectedSignature, "hex");
    const receivedBuffer = Buffer.from(razorpay_signature, "hex");

    const signatureValid =
      expectedBuffer.length === receivedBuffer.length &&
      crypto.timingSafeEqual(expectedBuffer, receivedBuffer);

    if (!signatureValid) {
      return NextResponse.json(
        {
          success: false,
          message: "Invalid payment signature",
        },
        { status: 400 },
      );
    }

    // 2. Fetch actual order from Razorpay
    const order = await razorpay.orders.fetch(razorpay_order_id);

    if (order.status !== "paid") {
      return NextResponse.json(
        {
          success: false,
          message: "Order has not been paid",
        },
        { status: 400 },
      );
    }

    // 3. Validate server-created order amount
    const planName = order.notes?.plan as string;
    const expectedAmount = PLAN_PRICES[planName];

    if (
      !expectedAmount ||
      order.amount !== expectedAmount ||
      order.currency !== "INR"
    ) {
      return NextResponse.json(
        {
          success: false,
          message: "Order amount or plan validation failed",
        },
        { status: 400 },
      );
    }

    // 4. Fetch actual payment from Razorpay
    const payment = await razorpay.payments.fetch(razorpay_payment_id);

    if (
      payment.order_id !== razorpay_order_id ||
      payment.status !== "captured" ||
      payment.amount !== expectedAmount ||
      payment.currency !== "INR"
    ) {
      return NextResponse.json(
        {
          success: false,
          message: "Payment details could not be verified",
        },
        { status: 400 },
      );
    }

    // 5. Verified payment
    return NextResponse.json({
      success: true,
      message: "Payment verified successfully",
      payment: {
        orderId: order.id,
        paymentId: payment.id,
        plan: planName,
        amount: payment.amount,
        currency: payment.currency,
        status: payment.status,
      },
    });
  } catch (error) {
    console.error("Razorpay verification error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Unable to verify payment. Please contact support.",
      },
      { status: 500 },
    );
  }
}
