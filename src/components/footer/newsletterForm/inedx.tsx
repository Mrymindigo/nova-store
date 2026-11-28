'use client';

import { useId, useMemo, useState } from 'react';
import { useFormik } from 'formik';
import { useTranslations } from 'next-intl';
import { subscribeToNewsletter } from '../../../requests/newsletterRequests';
import { createNewsletterSchema } from '../../../validation/newsletterSchema';
import { Form, Row, HiddenLabel, Input, SubmitButton, FieldError, StatusMessage } from './style';

type SubmitStatus = 'idle' | 'success' | 'error';

export default function NewsletterForm() {
    const t = useTranslations('footer.newsletter');
    const tValidation = useTranslations('validation');
    const inputId = useId();
    const [status, setStatus] = useState<SubmitStatus>('idle');

    const requiredMessage = tValidation('required');
    const invalidEmailMessage = tValidation('invalidEmail');

    const validationSchema = useMemo(
        () => createNewsletterSchema({ required: requiredMessage, invalidEmail: invalidEmailMessage }),
        [requiredMessage, invalidEmailMessage],
    );

    const formik = useFormik({
        initialValues: { email: '' },
        validationSchema,
        onSubmit: async (values, helpers) => {
            setStatus('idle');
            try {
                await subscribeToNewsletter(values.email);
                helpers.resetForm();
                setStatus('success');
            } catch {
                setStatus('error');
            }
        },
    });

    // خطا فقط وقتی نشان داده می‌شود که کاربر فیلد را لمس کرده باشد
    const emailError = formik.touched.email ? formik.errors.email : undefined;
    const errorId = `${inputId}-error`;

    return (
        <Form onSubmit={formik.handleSubmit} noValidate>
            <HiddenLabel htmlFor={inputId}>{t('label')}</HiddenLabel>

            <Row>
                <Input
                    id={inputId}
                    name="email"
                    type="email"
                    dir="ltr"
                    autoComplete="email"
                    placeholder={t('placeholder')}
                    value={formik.values.email}
                    onChange={(event) => {
                        setStatus('idle');
                        formik.handleChange(event);
                    }}
                    onBlur={formik.handleBlur}
                    $invalid={Boolean(emailError)}
                    aria-invalid={Boolean(emailError)}
                    aria-describedby={emailError ? errorId : undefined}
                />
                <SubmitButton type="submit" disabled={formik.isSubmitting}>
                    {formik.isSubmitting ? t('submitting') : t('submit')}
                </SubmitButton>
            </Row>

            {emailError && (
                <FieldError id={errorId} role="alert">
                    {emailError}
                </FieldError>
            )}
            {status === 'success' && <StatusMessage role="status">{t('success')}</StatusMessage>}
            {status === 'error' && (
                <StatusMessage role="alert" $error>
                    {t('error')}
                </StatusMessage>
            )}
        </Form>
    );
}