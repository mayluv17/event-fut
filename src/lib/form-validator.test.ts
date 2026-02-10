import { z } from "zod";
import { mapZodIssues, validateForm } from "./form-validator.js";

describe("validateForm", () => {
  const schema = z.object({
    name: z.string().min(1, "Name is required"),
    attendees: z.array(z.string().min(1, "Attendee is required")).min(1, "At least one attendee is required"),
  });

  it("returns parsed data when validation succeeds", async () => {
    const result = await validateForm(
      {
        name: "Sprint planning",
        attendees: ["Ibrahim"],
      },
      schema,
    );

    expect(result).toEqual({
      success: true,
      data: {
        name: "Sprint planning",
        attendees: ["Ibrahim"],
      },
    });
  });

  it("returns mapped errors when validation fails", async () => {
    const result = await validateForm(
      {
        name: "",
        attendees: [""],
      },
      schema,
    );

    expect(result).toEqual({
      success: false,
      errors: {
        name: "Name is required",
        "attendees.0": "Attendee is required",
      },
    });
  });
});

describe("mapZodIssues", () => {
  it("maps root-level issues to _root key", () => {
    expect(
      mapZodIssues([
        {
          code: "custom",
          message: "Something went wrong",
          path: [],
        } as z.ZodError["issues"][number],
      ]),
    ).toEqual({ _root: "Something went wrong" });
  });
});
