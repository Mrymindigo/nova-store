import * as Yup from 'yup';

interface NewsletterMessages {
    required: string;
    invalidEmail: string;
}

export const createNewsletterSchema = (messages: NewsletterMessages) =>
    Yup.object({
        email: Yup.string()
            .trim()
            .email(messages.invalidEmail)
            .required(messages.required),
    });