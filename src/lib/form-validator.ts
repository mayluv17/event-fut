import z from "zod";

type ValidationResponse<T> =
  | {
      success: true;
      data: T;
    }
  | {
      success: false;
      errors: Partial<Record<keyof T, string>>;
    };

export async function validateForm<Schema extends z.ZodObject>(
  formData: Record<string, unknown>,
  validationSchema: Schema,
): Promise<ValidationResponse<z.infer<Schema>>> {
  try {
    const result = await validationSchema.safeParseAsync(formData);

    if (result.success) {
      return {
        success: true,
        data: result.data,
      };
    }

    const errors = mapZodIssues(result.error.issues) as Partial<
      Record<keyof z.core.output<Schema>, string>
    >;

    return {
      success: false,
      errors,
    };
  } catch (error: any) {
    throw new Error(
      `Validation failed due to an unexpected error: ${error.message}`,
    );
  }
}

export function mapZodIssues(
  issues: z.ZodError["issues"],
): Record<string, string> {
  const result: Record<string, string> = {};

  for (const issue of issues) {
    const path = issue.path
      .map((p) => (typeof p === "number" ? p : p.toString()))
      .join(".");
    result[path || "_root"] = issue.message;
  }

  return result;
}
