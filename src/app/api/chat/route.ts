import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  try {
    const body = await req.json();

    const response = await fetch(
      'https://intazarali.app.n8n.cloud/webhook/863375a4-5fbd-46a7-a7c1-f8fa65b1c4cf/chat',
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(body),
      }
    );

    const text = await response.text();

    return new NextResponse(text, {
      status: 200,
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        error: 'Failed to connect to AI backend',
      },
      {
        status: 500,
      }
    );
  }
}