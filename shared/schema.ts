import { sql } from "drizzle-orm";
import { pgTable, text, varchar, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// Internet complaints table
export const complaints = pgTable("complaints", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  title: text("title").notNull(),
  description: text("description").notNull(),
  attachmentUrl: text("attachment_url"),
  submittedAt: timestamp("submitted_at").defaultNow(),
});

// CCTV reports table
export const cctvReports = pgTable("cctv_reports", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  title: text("title").notNull(),
  description: text("description").notNull(),
  attachmentUrl: text("attachment_url"),
  submittedAt: timestamp("submitted_at").defaultNow(),
});

// New customer bookings table
export const bookings = pgTable("bookings", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  customerName: text("customer_name").notNull(),
  contactNumber: text("contact_number").notNull(),
  address: text("address").notNull(),
  preferredDate: text("preferred_date").notNull(),
  submittedAt: timestamp("submitted_at").defaultNow(),
});

// Schema definitions
export const insertComplaintSchema = createInsertSchema(complaints).omit({
  id: true,
  submittedAt: true,
});

export const insertCctvReportSchema = createInsertSchema(cctvReports).omit({
  id: true,
  submittedAt: true,
});

export const insertBookingSchema = createInsertSchema(bookings).omit({
  id: true,
  submittedAt: true,
}).extend({
  contactNumber: z.string().regex(/^[0-9+\-\s()]+$/, "Please enter a valid phone number"),
});

// Type exports
export type Complaint = typeof complaints.$inferSelect;
export type InsertComplaint = z.infer<typeof insertComplaintSchema>;

export type CctvReport = typeof cctvReports.$inferSelect;
export type InsertCctvReport = z.infer<typeof insertCctvReportSchema>;

export type Booking = typeof bookings.$inferSelect;
export type InsertBooking = z.infer<typeof insertBookingSchema>;
