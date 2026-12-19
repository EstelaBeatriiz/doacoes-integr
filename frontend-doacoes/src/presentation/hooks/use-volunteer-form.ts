import { useState, type FormEvent } from 'react';
import type { Volunteer } from '@/domain/entities/volunteer';
import { useDependencies } from '@/presentation/providers/dependencies-provider';

const EMPTY_FORM: Volunteer = { name: '', phone: '', email: '', interest: '' };

export function useVolunteerForm() {
  const { registerVolunteer } = useDependencies();

  const [fields, setFields] = useState<Volunteer>(EMPTY_FORM);
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');

  const updateField = (field: keyof Volunteer, value: string) => {
    setFields((current) => ({ ...current, [field]: value }));
  };

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    if (isSubmitting) return;
    setIsSubmitting(true);
    setError('');
    try {
      const result = await registerVolunteer.execute(fields);
      if (!result.success) { setError('Informe nome e e-mail válidos.'); return; }
      setSubmitted(true);
      setFields(EMPTY_FORM);
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : 'Não foi possível enviar o cadastro.');
    } finally { setIsSubmitting(false); }
  };

  const startNewRegistration = () => setSubmitted(false);

  return { fields, submitted, isSubmitting, error, updateField, submit, startNewRegistration };
}
