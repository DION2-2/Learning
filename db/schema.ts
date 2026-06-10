import { sql } from 'drizzle-orm';
import { check, index, integer, pgTable, text, time, timestamp, uuid, date } from 'drizzle-orm/pg-core';

export const bookingStatuses = ['pending', 'confirmed', 'cancelled', 'completed'] as const;

export type BookingStatus = (typeof bookingStatuses)[number];

export const bookings = pgTable(
  'bookings',
  {
    id: uuid('id').defaultRandom().primaryKey(),
    customerName: text('customer_name').notNull(),
    phone: text('phone').notNull(),
    email: text('email').notNull(),
    partySize: integer('party_size').notNull(),
    bookingDate: date('booking_date').notNull(),
    bookingTime: time('booking_time').notNull(),
    specialRequest: text('special_request'),
    status: text('status').$type<BookingStatus>().notNull().default('pending'),
    createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
    updatedAt: timestamp('updated_at', { withTimezone: true }).notNull().defaultNow(),
    cancelledAt: timestamp('cancelled_at', { withTimezone: true }),
  },
  (table) => [
    check('bookings_party_size_check', sql`${table.partySize} > 0`),
    check(
      'bookings_status_check',
      sql`${table.status} in ('pending', 'confirmed', 'cancelled', 'completed')`,
    ),
    index('bookings_date_time_idx').on(table.bookingDate, table.bookingTime),
    index('bookings_status_idx').on(table.status),
  ],
);

export type NewBooking = typeof bookings.$inferInsert;
