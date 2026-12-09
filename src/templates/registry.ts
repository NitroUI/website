import type { ComponentType } from "react";

import { templates as templateMeta, type TemplateMeta } from "./catalog";
import { AnalyticsDashboardPreview } from "./previews/dashboard/analytics-dashboard";
import { CustomersTablePreview } from "./previews/dashboard/customers-table";
import { SignInPreview } from "./previews/forms/sign-in";
import { ContactFormPreview } from "./previews/forms/contact-form";
import { SignUpPreview } from "./previews/forms/sign-up";
import { ResetPasswordPreview } from "./previews/forms/reset-password";
import { MessagesPreview } from "./previews/application/messages";
import { NotificationsPreview } from "./previews/application/notifications";
import { OnboardingPreview } from "./previews/application/onboarding";
import { SettingsPreview } from "./previews/application/settings";
import { TeamMembersPreview } from "./previews/application/team-members";
import { UserProfilePreview } from "./previews/application/user-profile";
import { BlogSitePreview } from "./previews/marketing/blog-site";
import { HelpCenterPreview } from "./previews/marketing/help-center";
import { PricingPreview } from "./previews/marketing/pricing";
import { CheckoutPreview } from "./previews/commerce/checkout";
import { InvoicePreview } from "./previews/commerce/invoice";
import type { TemplatePreviewProps } from "./shared";

export interface TemplateDefinition extends TemplateMeta {
  preview: ComponentType<TemplatePreviewProps>;
}

const previews: Record<string, ComponentType<TemplatePreviewProps>> = {
  "analytics-dashboard": AnalyticsDashboardPreview,
  "customers-table": CustomersTablePreview,
  "sign-in": SignInPreview,
  "contact-form": ContactFormPreview,
  settings: SettingsPreview,
  "user-profile": UserProfilePreview,
  onboarding: OnboardingPreview,
  notifications: NotificationsPreview,
  pricing: PricingPreview,
  invoice: InvoicePreview,
  "sign-up": SignUpPreview,
  "reset-password": ResetPasswordPreview,
  "blog-site": BlogSitePreview,
  "team-members": TeamMembersPreview,
  messages: MessagesPreview,
  checkout: CheckoutPreview,
  "help-center": HelpCenterPreview,
};

export const templates: TemplateDefinition[] = templateMeta.map((meta) => {
  const preview = previews[meta.id];
  if (!preview) {
    throw new Error(`Missing preview component for template "${meta.id}".`);
  }
  return { ...meta, preview };
});
