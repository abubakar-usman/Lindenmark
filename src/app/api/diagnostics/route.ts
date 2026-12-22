import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";

const saveSchema = z.object({
  toolType: z.enum(["CASH_RUNWAY", "ESG_READINESS", "PPP_BANKABILITY"]),
  email: z.string().email().optional().or(z.literal("")),
  organization: z.string().max(160).optional().or(z.literal("")),
  score: z.number().optional().nullable(),
  riskBand: z.string().max(80).optional().nullable(),
  inputs: z.record(z.unknown()),
  outputs: z.record(z.unknown()),
});

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const parsed = saveSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid diagnostic payload" },
        { status: 400 }
      );
    }

    const record = await prisma.diagnosticSubmission.create({
      data: {
        toolType: parsed.data.toolType,
        email: parsed.data.email || null,
        organization: parsed.data.organization || null,
        score: parsed.data.score ?? null,
        riskBand: parsed.data.riskBand ?? null,
        inputsJson: JSON.stringify(parsed.data.inputs),
        outputsJson: JSON.stringify(parsed.data.outputs),
      },
    });

    return NextResponse.json({ ok: true, id: record.id }, { status: 201 });
  } catch (error) {
    console.error("POST /api/diagnostics error:", error);
    return NextResponse.json(
      { error: "Unable to save diagnostic snapshot." },
      { status: 500 }
    );
  }
}
