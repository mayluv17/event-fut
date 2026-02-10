export const messages = {
  validation: {
    required: (field: string) => `${field} is required`,
    invalid: (field: string) => `${field} is invalid`,
    min: (field: string, min: number) =>
      `${field} must be at least ${min} characters long`,
    max: (field: string, max: number) =>
      `${field} must be at most ${max} characters long`,
    arrayMin: (field: string, min: number) =>
      `${field} must contain at least ${min} items`,
    arrayMax: (field: string, max: number) =>
      `${field} must contain at most ${max} items`,
    arrayInvalid: (field: string) => `${field} is invalid`,
    dateInvalid: (field: string) => `${field} is invalid`,
  },
  event: {
    alreadyExists: "Event already exists",
    created: "Event created successfully",
    failedToCreate: "Failed to create event",

    cancelled: "Event cancelled successfully",
    failedToCancel: "Failed to cancel event",

    deleted: "Event deleted successfully",
    failedToDelete: "Failed to delete event",

    notFound: "Event not found",
    failedToGetAll: "Failed to get events",
    failedToGetEvent: "Failed to get event",
    invalidVoteDates: "Invalid vote dates",
    failedToVote: "Failed to vote",
  },
};
