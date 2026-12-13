export const PERMISSIONS = Object.freeze({
  // Platform
  PLATFORM_MANAGE: "platform.manage",

  // Restaurant
  RESTAURANT_READ: "restaurant.read",
  RESTAURANT_MANAGE: "restaurant.manage",

  // Branch
  BRANCH_READ: "branch.read",
  BRANCH_MANAGE: "branch.manage",

  // Staff
  STAFF_READ: "staff.read",
  STAFF_MANAGE: "staff.manage",
  STAFF_ASSIGN: "staff.assign",

  // Operations
  OPERATIONS_MONITOR: "operations.monitor",
  OPERATIONS_MANAGE: "operations.manage",

  // Table
  TABLE_READ: "table.read",
  TABLE_MANAGE: "table.manage",
  TABLE_ASSIGN: "table.assign",

  // Menu
  MENU_READ: "menu.read",
  MENU_MANAGE: "menu.manage",
  MENU_AVAILABILITY_UPDATE: "menu.availability.update",

  // Session
  SESSION_READ: "session.read",
  SESSION_MANAGE: "session.manage",

  // Orders
  ORDER_READ: "order.read",
  ORDER_CREATE: "order.create",
  ORDER_ACCEPT: "order.accept",
  ORDER_REJECT: "order.reject",
  ORDER_CANCEL: "order.cancel",
  ORDER_ASSIGN: "order.assign",

  // Kitchen
  KITCHEN_READ: "kitchen.read",
  KITCHEN_ACCEPT: "kitchen.accept",
  KITCHEN_PREPARE: "kitchen.prepare",
  KITCHEN_MARK_READY: "kitchen.mark_ready",
  KITCHEN_MANAGE: "kitchen.manage",

  // Service
  SERVICE_READ: "service.read",
  SERVICE_MANAGE: "service.manage",
  FOOD_COLLECT: "food.collect",
  FOOD_SERVE: "food.serve",

  // Billing
  BILL_READ: "bill.read",
  BILL_GENERATE: "bill.generate",

  // Payments
  PAYMENT_READ: "payment.read",
  PAYMENT_COLLECT: "payment.collect",
  PAYMENT_REFUND: "payment.refund",

  // Reports
  REPORT_READ: "report.read",

  // Feedback
  FEEDBACK_CREATE: "feedback.create",
  FEEDBACK_READ: "feedback.read",
});
