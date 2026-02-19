import { prisma } from "./client";
import type { Prisma } from "@prisma/client";

/**
 * Data Access Layer (DAL) — enforces tenant isolation on every query.
 *
 * Usage:
 *   const dal = createDAL(tenantId);
 *   const tickets = await dal.ticket.findMany({ where: { status: "OPEN" } });
 *   // ^^^ tenantId is automatically injected
 */

export function createDAL(tenantId: string) {
  return {
    tenant: {
      async findUnique() {
        return prisma.tenant.findUnique({ where: { id: tenantId } });
      },
      async update(data: Prisma.TenantUpdateInput) {
        return prisma.tenant.update({ where: { id: tenantId }, data });
      },
    },

    ticket: {
      async findMany(args?: { where?: Prisma.TicketWhereInput; orderBy?: Prisma.TicketOrderByWithRelationInput; take?: number; skip?: number }) {
        return prisma.ticket.findMany({
          ...args,
          where: { ...args?.where, tenantId },
        });
      },
      async findUnique(id: string) {
        return prisma.ticket.findFirst({ where: { id, tenantId } });
      },
      async create(data: Omit<Prisma.TicketCreateInput, "tenant">) {
        return prisma.ticket.create({ data: { ...data, tenant: { connect: { id: tenantId } } } });
      },
      async update(id: string, data: Prisma.TicketUpdateInput) {
        const ticket = await prisma.ticket.findFirst({ where: { id, tenantId } });
        if (!ticket) throw new Error("Ticket not found");
        return prisma.ticket.update({ where: { id }, data });
      },
      async count(where?: Prisma.TicketWhereInput) {
        return prisma.ticket.count({ where: { ...where, tenantId } });
      },
    },

    task: {
      async findMany(args?: { where?: Prisma.TaskWhereInput; orderBy?: Prisma.TaskOrderByWithRelationInput; take?: number }) {
        return prisma.task.findMany({
          ...args,
          where: { ...args?.where, tenantId },
        });
      },
      async create(data: Omit<Prisma.TaskCreateInput, "tenant">) {
        return prisma.task.create({ data: { ...data, tenant: { connect: { id: tenantId } } } });
      },
      async count(where?: Prisma.TaskWhereInput) {
        return prisma.task.count({ where: { ...where, tenantId } });
      },
    },

    invoice: {
      async findMany(args?: { where?: Prisma.ManualInvoiceWhereInput }) {
        return prisma.manualInvoice.findMany({
          ...args,
          where: { ...args?.where, tenantId },
          include: { payments: true },
        });
      },
      async create(data: Omit<Prisma.ManualInvoiceCreateInput, "tenant">) {
        return prisma.manualInvoice.create({ data: { ...data, tenant: { connect: { id: tenantId } } } });
      },
      async count(where?: Prisma.ManualInvoiceWhereInput) {
        return prisma.manualInvoice.count({ where: { ...where, tenantId } });
      },
    },

    workflow: {
      async findMany(args?: { where?: Prisma.WorkflowWhereInput }) {
        return prisma.workflow.findMany({
          ...args,
          where: { ...args?.where, tenantId },
          include: { triggers: true, actions: true },
        });
      },
      async count(where?: Prisma.WorkflowWhereInput) {
        return prisma.workflow.count({ where: { ...where, tenantId } });
      },
    },

    eventLog: {
      async create(data: { action: string; entity?: string; entityId?: string; userId?: string; metadata?: string; ip?: string }) {
        return prisma.eventLog.create({
          data: { ...data, tenantId },
        });
      },
      async findMany(args?: { take?: number; orderBy?: Prisma.EventLogOrderByWithRelationInput }) {
        return prisma.eventLog.findMany({
          ...args,
          where: { tenantId },
        });
      },
    },

    kpi: {
      async findMany(args?: { orderBy?: Prisma.KPISnapshotOrderByWithRelationInput }) {
        return prisma.kPISnapshot.findMany({
          ...args,
          where: { tenantId },
        });
      },
    },

    emailOutbox: {
      async create(data: { to: string; subject: string; body: string }) {
        return prisma.emailOutbox.create({
          data: { ...data, tenant: { connect: { id: tenantId } } },
        });
      },
      async findMany(args?: { where?: Prisma.EmailOutboxWhereInput }) {
        return prisma.emailOutbox.findMany({
          ...args,
          where: { ...args?.where, tenantId },
        });
      },
    },
  };
}

export type DAL = ReturnType<typeof createDAL>;
