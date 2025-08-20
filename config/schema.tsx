import { uuid, text, timestamp } from "drizzle-orm/pg-core";
import { integer, pgTable, varchar } from "drizzle-orm/pg-core";

export const usersTable = pgTable("users", {
  id: integer().primaryKey().generatedAlwaysAsIdentity(),
  name: varchar({ length: 255 }).notNull(),
  email: varchar({ length: 255 }).notNull().unique(),
  credits: integer(),
});

export const SessionChatTable = pgTable("session_chats", {
  sessionId: uuid("session_id").primaryKey(),
  createdBy: text("created_by").notNull(),
  notes: text("notes"),
  doctor: text("doctor"),
  createdOn: timestamp("created_on").defaultNow(),
});
