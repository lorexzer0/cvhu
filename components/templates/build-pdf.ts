"use client";

import { createElement, type ReactElement } from "react";
import type { Cv } from "@/lib/cv-schema";
import type { Theme } from "./types";
import { getTemplate } from "./registry";

export async function buildPdfBlob(templateId: string, cv: Cv, theme: Theme): Promise<Blob> {
  const { pdf } = await import("@react-pdf/renderer");
  const PdfDoc = await getTemplate(templateId).loadPdf();
  const element = createElement(PdfDoc, { cv, theme }) as unknown as ReactElement;
  return await pdf(element as never).toBlob();
}
