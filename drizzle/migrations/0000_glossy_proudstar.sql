CREATE TABLE "auth_rate_limits" (
	"key" text PRIMARY KEY NOT NULL,
	"attempts" integer DEFAULT 1 NOT NULL,
	"reset_at" timestamp with time zone NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "project_curations" (
	"repo_id" integer PRIMARY KEY NOT NULL,
	"repo_name" text NOT NULL,
	"featured" boolean DEFAULT false NOT NULL,
	"featured_order" integer,
	"hidden" boolean DEFAULT false NOT NULL,
	"summary_override" text,
	"image_override" text,
	"category" text,
	"demo_url" text,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_by" text NOT NULL
);
--> statement-breakpoint
CREATE INDEX "auth_rate_limits_reset_at_idx" ON "auth_rate_limits" USING btree ("reset_at");