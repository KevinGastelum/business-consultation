/**
 * Seed script — creates 1 agency tenant, 5 demo client tenants (one per niche),
 * an admin user, demo client users, profiles, global plans, and sample tickets.
 *
 * Run: pnpm --filter @bookjobs/db db:seed
 */
import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Seeding database...\n");

  // 1. Agency Tenant
  const agency = await prisma.tenant.upsert({
    where: { slug: "bookjobs-agency" },
    update: {},
    create: {
      name: "BookedJobs Agency",
      slug: "bookjobs-agency",
      domain: "bookjobs.ai",
    },
  });
  console.log("✅ Agency tenant:", agency.name);

  // 2. Admin User
  const adminPassword = await bcrypt.hash("admin123!", 12);
  const adminUser = await prisma.user.upsert({
    where: { email: "admin@bookjobs.ai" },
    update: {},
    create: {
      firstName: "Agency",
      lastName: "Admin",
      email: "admin@bookjobs.ai",
      passwordHash: adminPassword,
    },
  });

  await prisma.membership.upsert({
    where: { userId_tenantId: { userId: adminUser.id, tenantId: agency.id } },
    update: {},
    create: {
      userId: adminUser.id,
      tenantId: agency.id,
      role: "ADMIN",
    },
  });
  console.log("✅ Admin user: admin@bookjobs.ai / admin123!");

  // 3. Global Plans (One-time setup)
  console.log("Creating global plans...");
  const plans = [
    { name: "Essential Care", slug: "essential-care", price: 99700 },
    { name: "Growth Ops", slug: "growth-ops", price: 249700 },
    { name: "Scale Ops", slug: "scale-ops", price: 499700 },
  ];

  for (const p of plans) {
    await prisma.plan.upsert({
      where: { slug: p.slug },
      update: {},
      create: {
        name: p.name,
        slug: p.slug,
        priceMonthly: p.price,
        isActive: true,
        features: JSON.stringify(["Feature 1", "Feature 2"]),
      },
    });
  }
  console.log("✅ Global plans created.");

  // 4. Demo Client Tenants (one per niche)
  const niches = [
    { name: "Cool Breeze HVAC", slug: "cool-breeze-hvac", niche: "HVAC", city: "Austin, TX", email: "demo@coolbreezehvac.com" },
    { name: "Rapid Drain Plumbing", slug: "rapid-drain-plumbing", niche: "PLUMBING", city: "Denver, CO", email: "demo@rapiddrain.com" },
    { name: "Summit Roofing", slug: "summit-roofing", niche: "ROOFING", city: "Dallas, TX", email: "demo@summitroofing.com" },
    { name: "Spark Electric Co", slug: "spark-electric", niche: "ELECTRICAL", city: "Phoenix, AZ", email: "demo@sparkelectric.com" },
    { name: "RestoReady Services", slug: "restoready", niche: "RESTORATION", city: "Tampa, FL", email: "demo@restoready.com" },
  ];

  const clientPassword = await bcrypt.hash("demo123!", 12);

  for (const nicheData of niches) {
    try {
      // Create tenant
      const tenant = await prisma.tenant.upsert({
        where: { slug: nicheData.slug },
        update: {},
        create: {
          name: nicheData.name,
          slug: nicheData.slug,
        },
      });

      // Create client profile
      await prisma.clientProfile.upsert({
        where: { tenantId: tenant.id },
        update: {},
        create: {
          tenantId: tenant.id,
          niche: nicheData.niche,
          serviceAreas: [nicheData.city],
          phoneNumber: "(555) 000-0000",
          websiteUrl: `https://${nicheData.slug}.com`,
          goals: `Rank #1 in ${nicheData.city} for ${nicheData.niche.toLowerCase()} searches. Double monthly leads within 90 days. Build 5-star Google review profile.`,
        },
      });

      // Create demo user for each client
      const user = await prisma.user.upsert({
        where: { email: nicheData.email },
        update: {},
        create: {
          firstName: nicheData.name.split(" ")[0],
          lastName: "Owner",
          email: nicheData.email,
          passwordHash: clientPassword,
        },
      });

      // Client owner membership
      await prisma.membership.upsert({
        where: { userId_tenantId: { userId: user.id, tenantId: tenant.id } },
        update: {},
        create: {
          userId: user.id,
          tenantId: tenant.id,
          role: "CLIENT_OWNER",
        },
      });

      // Admin as STAFF in each client tenant
      await prisma.membership.upsert({
        where: { userId_tenantId: { userId: adminUser.id, tenantId: tenant.id } },
        update: {},
        create: {
          userId: adminUser.id,
          tenantId: tenant.id,
          role: "STAFF",
        },
      });

      // Note: No tenant-plan relation in schema yet (Manual Billing phase).
      // We will handle invoicing manually via 'ManualInvoice' model later.

      // Create sample tickets
      const ticketData = [
        { title: `${nicheData.niche} Website Launch`, category: "WEBSITE", status: "IN_PROGRESS", priority: "HIGH" },
        { title: `SEO Foundation — ${nicheData.city}`, category: "SEO", status: "OPEN", priority: "HIGH" },
        { title: "Review Automation Setup", category: "AUTOMATION", status: "OPEN", priority: "MEDIUM" },
      ];

      for (const ticket of ticketData) {
        await prisma.ticket.createMany({
          data: [{
            tenantId: tenant.id,
            title: ticket.title,
            category: ticket.category,
            status: ticket.status,
            priority: ticket.priority,
          }],
          skipDuplicates: true, 
        });
      }
      
      console.log(`✅ Client: ${nicheData.name} (${nicheData.niche}) — ${nicheData.email} / demo123!`);
    } catch (e) {
      console.error(`❌ Error seeding ${nicheData.name}:`, e);
    }
  }

  console.log("\n🎉 Seeding complete!");
  console.log("\n📋 Login credentials:");
  console.log("  Admin:  admin@bookjobs.ai / admin123!");
  console.log("  Client: demo@coolbreezehvac.com / demo123!");
}

main()
  .catch((e) => {
    console.error("❌ Seed error:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
