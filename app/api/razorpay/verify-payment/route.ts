
import { NextResponse } from "next/server";
import Razorpay from "razorpay";
import crypto from "crypto";

export const runtime = "nodejs";

const PLAN_PRICES: Record<string, number> = {
  "Landing Page": 599900,
  "MVP Sprint": 4999900,
};

export async function POST(request: Request) {
  try {
    // 1. Check environment variables
    const key_id = process.env.RAZORPAY_KEY_ID;
    const key_secret = process.env.RAZORPAY_KEY_SECRET;

    if (!key_id || !key_secret) {
      console.error("Razorpay environment variables are missing");

      return NextResponse.json(
        {
          success: false,
          message: "Razorpay configuration missing",
        },
        { status: 500 },
      );
    }

    // 2. Initialize Razorpay inside POST
    const razorpay = new Razorpay({
      key_id,
      key_secret,
    });

    const {
      razorpay_order_id,
      razorpay_payment_id,
      razorpay_signature,
    } = await request.json();

    // 3. Validate request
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

    // 4. Verify payment signature
    const expectedSignature = crypto
      .createHmac("sha256", key_secret)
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

    // 5. Fetch actual order from Razorpay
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

    // 6. Validate server-created order amount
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

    // 7. Fetch actual payment from Razorpay
    const payment = await razorpay.payments.fetch(
      razorpay_payment_id,
    );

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

    // 8. Payment verified successfully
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
