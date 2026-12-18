export const generateStudentId = () => {
  return `STU${Date.now().toString().slice(-8)}${Math.floor(Math.random() * 100)}`;
};

export const generateTeacherId = () => {
  return `TCH${Date.now().toString().slice(-8)}${Math.floor(Math.random() * 100)}`;
};

export const generateInvoiceNumber = () => {
  return `INV-${Date.now()}-${Math.floor(Math.random() * 1000)}`;
};

export const generateTicketNumber = () => {
  return `TKT-${Date.now().toString().slice(-8)}`;
};