export const sponsorApplication = "https://pupsnchill.com/partner/apply";
export const vendorApplication = "https://pupsnchill.com/pages/vendors";

export function brandApplicationFor(role: string): string | undefined {
  switch (role.trim().toLowerCase()) {
    case "sponsor / vendor":
    case "sponsor":
      return sponsorApplication;
    case "vendor":
      return vendorApplication;
  }
}
