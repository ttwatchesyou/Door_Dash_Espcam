import { NextResponse } from 'next/server';

// อัปเดต URL เป็นตัวใหม่ล่าสุด
const GOOGLE_APP_URL = "https://script.google.com/macros/s/AKfycbz4bSgjxFH6nxiq4QTze80tYC2bT9owpOgSoAtcdRZB0Zcr08LEzwKS0DgbgepZEw6n/exec";

export async function GET() {
  try {
    const res = await fetch(GOOGLE_APP_URL, {
      cache: 'no-store',
      redirect: 'follow',
    });

    const data = await res.json();

    if (!Array.isArray(data)) {
      return NextResponse.json([]);
    }

    return NextResponse.json(data);
  } catch (error) {
    return NextResponse.json([]);
  }
}