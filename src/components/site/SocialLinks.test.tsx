import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { SocialLinks } from "./SocialLinks";

describe("SocialLinks", () => {
  it("renders non-clickable LinkedIn and WhatsApp icons when URLs are empty", () => {
    render(<SocialLinks linkedinUrl="" whatsappUrl="" />);

    expect(screen.queryByRole("link")).not.toBeInTheDocument();
    expect(screen.getByRole("img", { name: "LinkedIn" })).toBeInTheDocument();
    expect(screen.getByRole("img", { name: "WhatsApp" })).toBeInTheDocument();
  });

  it("renders external links with target=_blank and rel=noopener noreferrer when URLs are provided", () => {
    render(
      <SocialLinks
        linkedinUrl="https://www.linkedin.com/in/mouna-boussif"
        whatsappUrl="https://wa.me/1234567890"
      />,
    );

    const linkedin = screen.getByRole("link", { name: "LinkedIn" });
    expect(linkedin).toHaveAttribute(
      "href",
      "https://www.linkedin.com/in/mouna-boussif",
    );
    expect(linkedin).toHaveAttribute("target", "_blank");
    expect(linkedin).toHaveAttribute("rel", "noopener noreferrer");

    const whatsapp = screen.getByRole("link", { name: "WhatsApp" });
    expect(whatsapp).toHaveAttribute("href", "https://wa.me/1234567890");
    expect(whatsapp).toHaveAttribute("target", "_blank");
    expect(whatsapp).toHaveAttribute("rel", "noopener noreferrer");
  });

  it("handles mixed populated and empty/unsafe URLs independently", () => {
    render(
      <SocialLinks
        linkedinUrl="https://www.linkedin.com/in/mouna-boussif"
        whatsappUrl="javascript:alert(1)"
      />,
    );

    expect(screen.getByRole("link", { name: "LinkedIn" })).toBeInTheDocument();
    expect(
      screen.queryByRole("link", { name: "WhatsApp" }),
    ).not.toBeInTheDocument();
    expect(screen.getByRole("img", { name: "WhatsApp" })).toBeInTheDocument();
  });
});
