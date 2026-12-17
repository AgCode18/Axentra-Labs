import { NextResponse } from "next/server";
import Razorpay from "razorpay";
import crypto from "crypto";

const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID!,
  key_secret: process.env.RAZORPAY_KEY_SECRET!,
});

// Server-side pricing (amount in INR)
const PLANS = {
  landing: {
    name: "Landing Page",
    amount: 5999,
  },
  mvp: {
    name: "MVP Sprint",
    amount: 49999,
  },
};

export async function POST(request: Request) {
  try {
    // Check Razorpay configuration
    if (!process.env.RAZORPAY_KEY_ID || !process.env.RAZORPAY_KEY_SECRET) {
      return NextResponse.json(
        { success: false, message: "Razorpay configuration missing" },
        { status: 500 },
      );
    }

    const body = await request.json();
    const { plan } = body;

    // Validate selected plan
    if (!plan || !Object.hasOwn(PLANS, plan)) {
      return NextResponse.json(
        { success: false, message: "Invalid pricing plan" },
        { status: 400 },
      );
    }

    const selectedPlan = PLANS[plan as keyof typeof PLANS];

    // Create Razorpay order
    const order = await razorpay.orders.create({
      amount: selectedPlan.amount * 100,
      currency: "INR",
      receipt: `AXENTRA_${crypto.randomUUID().replace(/-/g, "").slice(0, 20)}`,
      notes: {
        plan: selectedPlan.name,
        website: "Axentra Labs",
      },
    });

    return NextResponse.json({
      success: true,
      message: "Payment order created successfully",
      order: {
        id: order.id,
        amount: order.amount,
        currency: order.currency,
        plan: selectedPlan.name,
      },
      key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID,
    });
  } catch (error) {
    console.error("Razorpay order creation error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Unable to create payment order",
      },
      { status: 500 },
    );
  }
}
