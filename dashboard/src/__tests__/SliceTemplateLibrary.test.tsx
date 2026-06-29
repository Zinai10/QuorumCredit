import React from "react";
import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import SliceTemplateLibrary from "../SliceTemplateLibrary";
import { SLICE_TEMPLATES } from "../sliceTemplates";

function renderLib(onSelect = vi.fn()) {
  return { onSelect, ...render(<SliceTemplateLibrary onSelect={onSelect} />) };
}

describe("SliceTemplateLibrary", () => {
  it("renders the section heading", () => {
    renderLib();
    expect(screen.getByRole("heading", { name: /Slice Templates/i })).toBeInTheDocument();
  });

  it("renders all four templates", () => {
    renderLib();
    for (const t of SLICE_TEMPLATES) {
      expect(screen.getByText(t.name)).toBeInTheDocument();
    }
  });

  it("renders a Use Template button for each template", () => {
    renderLib();
    expect(screen.getAllByText("Use Template")).toHaveLength(SLICE_TEMPLATES.length);
  });

  it("calls onSelect with the correct template when Use Template is clicked", () => {
    const { onSelect } = renderLib();
    const target = SLICE_TEMPLATES[0];
    fireEvent.click(screen.getByLabelText(`Use template ${target.name}`));
    expect(onSelect).toHaveBeenCalledTimes(1);
    expect(onSelect).toHaveBeenCalledWith(target);
  });

  it("voucher detail is hidden by default", () => {
    renderLib();
    const target = SLICE_TEMPLATES[0];
    expect(screen.queryByText(`min ${target.vouchers[0].minStakeXlm} XLM`)).not.toBeInTheDocument();
  });

  it("Preview button expands voucher detail", () => {
    renderLib();
    const target = SLICE_TEMPLATES[0];
    const previewBtn = screen.getAllByText("Preview")[0];
    fireEvent.click(previewBtn);
    expect(screen.getByText(target.vouchers[0].label)).toBeInTheDocument();
    expect(screen.getAllByText(`min ${target.vouchers[0].minStakeXlm} XLM`).length).toBeGreaterThan(0);
  });

  it("Hide button collapses voucher detail", () => {
    renderLib();
    const target = SLICE_TEMPLATES[0];
    const previewBtn = screen.getAllByText("Preview")[0];
    fireEvent.click(previewBtn);
    fireEvent.click(screen.getByText("Hide"));
    expect(screen.queryByText(target.vouchers[0].label)).not.toBeInTheDocument();
  });

  it("only one template is expanded at a time", () => {
    renderLib();
    const [first, second] = screen.getAllByText("Preview");
    fireEvent.click(first);
    fireEvent.click(second);
    // Second is now expanded; first template's first voucher label should be gone
    expect(screen.queryByText(SLICE_TEMPLATES[0].vouchers[0].label)).not.toBeInTheDocument();
    expect(screen.getByText(SLICE_TEMPLATES[1].vouchers[0].label)).toBeInTheDocument();
  });

  it("expanded detail shows the threshold XLM", () => {
    renderLib();
    const target = SLICE_TEMPLATES[1];
    fireEvent.click(screen.getAllByText("Preview")[1]);
    expect(screen.getByText(`Voucher Roles · Threshold: ${target.thresholdXlm} XLM`)).toBeInTheDocument();
  });

  it("renders template tags", () => {
    renderLib();
    // Each template's first tag must appear somewhere
    for (const t of SLICE_TEMPLATES) {
      expect(screen.getByText(t.tags[0])).toBeInTheDocument();
    }
  });
});
