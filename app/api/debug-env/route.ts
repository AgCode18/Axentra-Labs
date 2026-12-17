
import { NextResponse } from "next/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
    return NextResponse.json({
        environment: process.env.VERCEL_ENV ?? "unknown",
        razorpayKeyId: !!process.env.RAZORPAY_KEY_ID,
        razorpayKeySecret: !!process.env.RAZORPAY_KEY_SECRET,
        publicKeyId: !!process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID,
    });
}
