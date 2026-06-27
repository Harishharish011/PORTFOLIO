export type ContactPayload = {
  name: string;
  email: string;
  company: string;
  projectType: string;
  message: string;
};

export async function sendContactMessage(_payload: ContactPayload): Promise<void> {
  // Future: call Contact API / EmailJS.
  return Promise.reject(new Error('Contact service not implemented yet.'));
}

