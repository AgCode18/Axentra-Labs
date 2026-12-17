
import { NextResponse } from "next/server";
import crypto from "crypto";
import Razorpay from "razorpay";

export const runtime = "nodejs";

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

    // Initialize Razorpay only when API is called
    const razorpay = new Razorpay({
      key_id,
      key_secret,
    });

    const body = await request.json();
    const { plan } = body;

    // Validate selected plan
    if (
      !plan ||
      !Object.hasOwn(PLANS, plan)
    ) {
      return NextResponse.json(
        {
          success: false,
          message: "Invalid pricing plan",
        },
        { status: 400 },
      );
    }

    const selectedPlan = PLANS[plan as keyof typeof PLANS];

    // Create Razorpay order
    const order = await razorpay.orders.create({
      amount: selectedPlan.amount * 100,
      currency: "INR",
      receipt: `AXENTRA_${crypto
        .randomUUID()
        .replace(/-/g, "")
        .slice(0, 20)}`,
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
      key: key_id,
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
