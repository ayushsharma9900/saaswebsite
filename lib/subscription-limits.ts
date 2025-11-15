export const SUBSCRIPTION_LIMITS = {
  FREE: {
    workflowExecutions: 100,
    workflowSteps: 5,
    workflows: 3,
    integrations: 2,
    teamMembers: 1,
    emailsPerMonth: 500,
    smsPerMonth: 0,
    whatsappPerMonth: 0,
  },
  STARTER: {
    workflowExecutions: 1000,
    workflowSteps: 15,
    workflows: 10,
    integrations: 5,
    teamMembers: 3,
    emailsPerMonth: 5000,
    smsPerMonth: 100,
    whatsappPerMonth: 100,
  },
  PROFESSIONAL: {
    workflowExecutions: 10000,
    workflowSteps: 50,
    workflows: 50,
    integrations: 15,
    teamMembers: 10,
    emailsPerMonth: 50000,
    smsPerMonth: 1000,
    whatsappPerMonth: 1000,
  },
  ENTERPRISE: {
    workflowExecutions: -1,
    workflowSteps: -1,
    workflows: -1,
    integrations: -1,
    teamMembers: -1,
    emailsPerMonth: -1,
    smsPerMonth: -1,
    whatsappPerMonth: -1,
  },
}

export const SUBSCRIPTION_PRICES = {
  STARTER: {
    monthly: 29,
    yearly: 290,
    stripePriceId: 'price_starter_monthly',
  },
  PROFESSIONAL: {
    monthly: 99,
    yearly: 990,
    stripePriceId: 'price_pro_monthly',
  },
  ENTERPRISE: {
    monthly: 299,
    yearly: 2990,
    stripePriceId: 'price_enterprise_monthly',
  },
}
