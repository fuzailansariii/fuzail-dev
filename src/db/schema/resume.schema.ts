import { customType, integer, pgTable, text, timestamp } from "drizzle-orm/pg-core";

const bytea = customType<{ data: Buffer; driverData: Buffer }>({
  dataType: () => "bytea",
});

// One row only (id "current"): uploading a new resume replaces the old one.
export const resume = pgTable("resume", {
  id: text("id").primaryKey(),
  fileName: text("file_name").notNull(),
  size: integer("size").notNull(),
  data: bytea("data").notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});
