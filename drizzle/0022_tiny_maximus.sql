DELETE FROM "audit_events" WHERE "entity_type" = 'referral';--> statement-breakpoint
DROP TABLE "referrals" CASCADE;--> statement-breakpoint
DROP TABLE "subscriptions" CASCADE;--> statement-breakpoint
ALTER TABLE "profiles" DROP CONSTRAINT "profiles_stripe_customer_id_unique";--> statement-breakpoint
ALTER TABLE "profiles" DROP CONSTRAINT "profiles_referral_code_unique";--> statement-breakpoint
ALTER TABLE "clinics" DROP COLUMN "stripe_price_id";--> statement-breakpoint
ALTER TABLE "clinics" DROP COLUMN "monthly_price_cents";--> statement-breakpoint
ALTER TABLE "profiles" DROP COLUMN "trial_ends_at";--> statement-breakpoint
ALTER TABLE "profiles" DROP COLUMN "lifetime_access";--> statement-breakpoint
ALTER TABLE "profiles" DROP COLUMN "stripe_customer_id";--> statement-breakpoint
ALTER TABLE "profiles" DROP COLUMN "referral_code";