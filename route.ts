import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    
    // 1. Validate data
    const { name, phone, email, type, service, description } = body;
    
    if (!name || !phone) {
      return NextResponse.json({ error: 'Name and phone are required' }, { status: 400 });
    }

    // 2. Simple Honeypot check (if passed in JSON)
    if (body.website) {
      return NextResponse.json({ success: true });
    }

    // 3. Send email notification (pseudo-code)
    console.log('New Lead Received:', body);
    // await sendEmail({
    //   to: 'business@dpowergurus.com',
    //   subject: `New Lead: ${type} - ${service}`,
    //   text: `Name: ${name}\nPhone: ${phone}\nDescription: ${description}`
    // });

    // 4. Store in "Lead Inbox" (pseudo-code)
    // await db.leads.create({ data: body });

    return NextResponse.json({ success: true, message: 'Lead captured successfully' });
  } catch (error) {
    console.error('Contact API Error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
