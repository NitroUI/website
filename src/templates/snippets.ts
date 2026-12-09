import analyticsDashboardSource from "./previews/dashboard/analytics-dashboard.tsx?raw";
import customersTableSource from "./previews/dashboard/customers-table.tsx?raw";
import signInSource from "./previews/forms/sign-in.tsx?raw";
import contactFormSource from "./previews/forms/contact-form.tsx?raw";
import settingsSource from "./previews/application/settings.tsx?raw";
import userProfileSource from "./previews/application/user-profile.tsx?raw";
import onboardingSource from "./previews/application/onboarding.tsx?raw";
import notificationsSource from "./previews/application/notifications.tsx?raw";
import pricingSource from "./previews/marketing/pricing.tsx?raw";
import invoiceSource from "./previews/commerce/invoice.tsx?raw";
import signUpSource from "./previews/forms/sign-up.tsx?raw";
import resetPasswordSource from "./previews/forms/reset-password.tsx?raw";
import blogSiteSource from "./previews/marketing/blog-site.tsx?raw";
import teamMembersSource from "./previews/application/team-members.tsx?raw";
import messagesSource from "./previews/application/messages.tsx?raw";
import checkoutSource from "./previews/commerce/checkout.tsx?raw";
import helpCenterSource from "./previews/marketing/help-center.tsx?raw";

export const templateSnippets: Record<string, string> = {
  "analytics-dashboard": analyticsDashboardSource,
  "customers-table": customersTableSource,
  "sign-in": signInSource,
  "contact-form": contactFormSource,
  settings: settingsSource,
  "user-profile": userProfileSource,
  onboarding: onboardingSource,
  notifications: notificationsSource,
  pricing: pricingSource,
  invoice: invoiceSource,
  "sign-up": signUpSource,
  "reset-password": resetPasswordSource,
  "blog-site": blogSiteSource,
  "team-members": teamMembersSource,
  messages: messagesSource,
  checkout: checkoutSource,
  "help-center": helpCenterSource,
};
