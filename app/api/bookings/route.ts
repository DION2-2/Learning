import { NextResponse, type NextRequest } from 'next/server';
import { ZodError, z } from 'zod';

import { getDb } from '../../../db';
import { bookings } from '../../../db/schema';

export const runtime = 'nodejs';

const fallbackBookingFunctionUrl = 'https://abomlwehhcbzmcfmbsme.supabase.co/functions/v1/create-booking';

const bookingRequestSchema = z.object({
  customer_name: z.string().trim().min(1, '请输入姓名。').max(80, '姓名长度不能超过 80 个字符。'),
  phone: z.string().trim().min(6, '请输入有效手机号。').max(32, '手机号长度不能超过 32 个字符。'),
  email: z.string().trim().email('请输入有效邮箱地址。').max(255, '邮箱长度不能超过 255 个字符。'),
  party_size: z.coerce.number().int().min(1, '预约人数至少为 1 位。').max(20, '预约人数不能超过 20 位。'),
  booking_date: z.string().trim(),
  booking_time: z
    .string()
    .trim()
    .regex(/^\d{2}:\d{2}$/, '请选择有效到店时间。'),
  special_request: z.string().trim().max(500, '备注不能超过 500 个字符。').optional(),
});

function isValidDate(value: string) {
  return /^\d{4}-\d{2}-\d{2}$/.test(value) && !Number.isNaN(Date.parse(`${value}T00:00:00`));
}

async function createBookingWithEdgeFunction(payload: z.infer<typeof bookingRequestSchema>) {
  const response = await fetch(fallbackBookingFunctionUrl, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(payload),
    cache: 'no-store',
  });

  const result = (await response.json().catch(() => null)) as
    | { ok?: boolean; bookingId?: string; message?: string }
    | null;

  if (!response.ok || !result?.ok || !result.bookingId) {
    throw new Error(result?.message ?? '预约提交失败，请稍后再试。');
  }

  return result.bookingId;
}

export async function GET(request: NextRequest) {
  const redirectUrl = new URL('/#booking', request.url);
  return NextResponse.redirect(redirectUrl);
}

export async function POST(request: Request) {
  try {
    const json = await request.json();
    const payload = bookingRequestSchema.parse(json);

    if (!isValidDate(payload.booking_date)) {
      return NextResponse.json({ ok: false, message: '请选择有效预约日期。' }, { status: 400 });
    }

    if (!process.env.DATABASE_URL) {
      const bookingId = await createBookingWithEdgeFunction(payload);

      return NextResponse.json({ ok: true, bookingId }, { status: 201 });
    }

    const [booking] = await getDb()
      .insert(bookings)
      .values({
        customerName: payload.customer_name,
        phone: payload.phone,
        email: payload.email,
        partySize: payload.party_size,
        bookingDate: payload.booking_date,
        bookingTime: payload.booking_time,
        specialRequest: payload.special_request ? payload.special_request : null,
        status: 'pending',
      })
      .returning({ id: bookings.id });

    return NextResponse.json({ ok: true, bookingId: booking.id }, { status: 201 });
  } catch (error) {
    if (error instanceof ZodError) {
      return NextResponse.json({ ok: false, message: error.issues[0]?.message ?? '提交信息有误。' }, { status: 400 });
    }

    console.error('Failed to create booking', error);

    return NextResponse.json({ ok: false, message: '预约提交失败，请稍后再试。' }, { status: 500 });
  }
}
