import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import type { ScriptSummary } from "@/data/scripts";
import { ScriptCard } from "./ScriptCard";

const baseScript: ScriptSummary = {
  slug: "vsl-concept",
  title: "The First Script",
  category: "Ad Format: VSL (Video Sales Letter)",
  description:
    "A synopsis written in the studio voice will appear here, in two or three sentences.",
  tone: "burgundy",
};

describe("ScriptCard", () => {
  it("wraps the card in an external Google Drive link when driveUrl is provided", () => {
    render(
      <ScriptCard
        index={0}
        script={{
          ...baseScript,
          driveUrl: "https://drive.google.com/file/d/script-1/view",
        }}
      />,
    );

    const link = screen.getByRole("link");
    expect(link).toHaveAttribute(
      "href",
      "https://drive.google.com/file/d/script-1/view",
    );
    expect(link).toHaveAttribute("target", "_blank");
    expect(link).toHaveAttribute("rel", "noopener noreferrer");
    expect(link).toHaveTextContent("VIEW SCRIPT");
    expect(
      screen.getByRole("heading", { name: "The First Script" }),
    ).toBeInTheDocument();
    expect(link.querySelector("svg")).toBeInTheDocument();
  });

  it("uses each card’s own independent driveUrl", () => {
    render(
      <>
        <ScriptCard
          index={0}
          script={{
            ...baseScript,
            slug: "script-one",
            title: "Script One",
            driveUrl: "https://drive.google.com/file/d/one/view",
          }}
        />
        <ScriptCard
          index={1}
          script={{
            ...baseScript,
            slug: "script-two",
            title: "Script Two",
            driveUrl: "https://drive.google.com/file/d/two/view",
          }}
        />
      </>,
    );

    const links = screen.getAllByRole("link");
    expect(links).toHaveLength(2);
    expect(links[0]).toHaveAttribute(
      "href",
      "https://drive.google.com/file/d/one/view",
    );
    expect(links[1]).toHaveAttribute(
      "href",
      "https://drive.google.com/file/d/two/view",
    );
  });

  it("renders a non-clickable card without VIEW SCRIPT when driveUrl is missing, empty, or unsafe", () => {
    const { container, rerender } = render(
      <ScriptCard index={0} script={baseScript} />,
    );
    expect(screen.queryByRole("link")).not.toBeInTheDocument();
    expect(screen.queryByText(/VIEW SCRIPT/i)).not.toBeInTheDocument();
    expect(container.querySelector("svg")).toBeInTheDocument();

    rerender(
      <ScriptCard index={1} script={{ ...baseScript, driveUrl: "   " }} />,
    );
    expect(screen.queryByRole("link")).not.toBeInTheDocument();
    expect(screen.queryByText(/VIEW SCRIPT/i)).not.toBeInTheDocument();

    rerender(
      <ScriptCard
        index={2}
        script={{ ...baseScript, driveUrl: "javascript:alert(1)" }}
      />,
    );
    expect(screen.queryByRole("link")).not.toBeInTheDocument();
    expect(screen.queryByText(/VIEW SCRIPT/i)).not.toBeInTheDocument();
  });
});
